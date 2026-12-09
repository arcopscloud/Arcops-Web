"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { dbmux, DbTableInfo } from "@/lib/dbmux";
import { arcauth } from "@/lib/arcauth";
import { getBuckStreamClient } from "@/lib/buckstream";
import { GATEWAY_URL } from "@/config";

const STALE_TIME_MEDIUM = 5 * 60 * 1000; // 5 minutes
const STALE_TIME_METRICS = 30 * 1000;     // 30 seconds

export interface TelemetryData {
  throughput: { time: string; reqs: number }[];
  latency: { time: string; ms: number }[];
  leases: { db: string; active: number }[];
}

export interface ProjectItem {
  id: string;
  repo: string;
  root_directory?: string;
  created_at: string;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  role: string;
  key_prefix?: string;
  key_display?: string;
  created_at?: string;
}

export interface PlanQuotaLimits {
  tier: number;
  name: string;
  postgresMaxMb: number;
  redisMaxMb: number;
  s3MaxGb: number;
  rateLimitRps: number;
}

export interface DatabaseQuotaData {
  pgUsedMb: number;
  pgMaxMb: number;
  pgPct: number;
  redisUsedMb: number;
  redisMaxMb: number;
  redisPct: number;
  activeLeases: number;
  planName: string;
  planTier: number;
  availablePoolMb: number;
  availablePoolPct: number;
  quotas: {
    name: string;
    used: string;
    total: string;
    pct: number;
    dotColor: string;
  }[];
}

export interface ColumnMeta {
  name: string;
  type: string;
  isNullable: boolean;
  isIdentity: boolean;
  isPk: boolean;
  isUnique: boolean;
}

export interface TableMeta {
  id: string;
  name: string;
  columns: ColumnMeta[];
}

export interface FKRelation {
  fromTable: string;
  fromColumn: string;
  toTable: string;
  toColumn: string;
}

export interface FullSchemaData {
  tables: TableMeta[];
  foreignKeys: FKRelation[];
  summaryTables: DbTableInfo[];
}

// Quota lookup mapped directly from web-mt/src/components/pricing.tsx
export function getPlanQuotaLimits(planTier?: number): PlanQuotaLimits {
  switch (planTier) {
    case 1:
      return {
        tier: 1,
        name: "Pro",
        postgresMaxMb: 4000, // 4 GB PostgreSQL
        redisMaxMb: 500,     // 500 MB Redis/Valkey
        s3MaxGb: 15,         // 15 GB AS3
        rateLimitRps: 50,
      };
    case 2:
      return {
        tier: 2,
        name: "Premium",
        postgresMaxMb: 20000, // 20 GB Database
        redisMaxMb: 2500,    // 2.5 GB Redis
        s3MaxGb: 100,        // 100 GB AS3
        rateLimitRps: 250,
      };
    case 3:
      return {
        tier: 3,
        name: "Enterprise",
        postgresMaxMb: 100000,
        redisMaxMb: 10000,
        s3MaxGb: 1000,
        rateLimitRps: 1000,
      };
    case 0:
    default:
      return {
        tier: 0,
        name: "Hobby",
        postgresMaxMb: 600,  // 600 MB Postgres ($0 hard cap)
        redisMaxMb: 100,     // 100 MB Redis
        s3MaxGb: 1,          // 1 GB AS3
        rateLimitRps: 10,
      };
  }
}

export function getCurrentUserPlan(): PlanQuotaLimits {
  if (typeof window === "undefined") return getPlanQuotaLimits(0);
  try {
    const raw = localStorage.getItem("arcauth_user") || localStorage.getItem("authx_user");
    if (raw) {
      const u = JSON.parse(raw);
      return getPlanQuotaLimits(u.plan_tier ?? 0);
    }
  } catch {}
  return getPlanQuotaLimits(0);
}

function formatPgDataType(rawType: string): string {
  const t = rawType.toLowerCase().trim();
  if (t === "character varying" || t.startsWith("varchar")) return "varchar";
  if (t === "double precision") return "float8";
  if (t === "timestamp without time zone") return "timestamp";
  if (t === "timestamp with time zone") return "timestamptz";
  if (t === "integer") return "int4";
  if (t === "bigint") return "int8";
  if (t === "smallint") return "int2";
  if (t === "boolean") return "bool";
  if (t === "user-defined") return "enum";
  return t;
}

const getAuthHeaders = (): Record<string, string> => {
  if (typeof window === "undefined") return { "Content-Type": "application/json" };
  const token = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token") || "";
  const clean = token.replace(/^Bearer\s+/i, "").trim();
  return {
    "Content-Type": "application/json",
    ...(clean ? { Authorization: `Bearer ${clean}` } : {}),
  };
};

/**
 * 1. Telemetry Metrics Query (Used by DashboardCard05)
 * Queries real metrics from telemetry_metrics table without synthetic client generation.
 */
export function useTelemetryMetricsQuery() {
  return useQuery<TelemetryData>({
    queryKey: ["telemetry", "metrics"],
    queryFn: async () => {
      const res = await dbmux.getTelemetryMetrics();
      return res || { throughput: [], latency: [], leases: [] };
    },
    staleTime: STALE_TIME_METRICS,
    refetchInterval: 15000, // Refresh real telemetry metrics every 15s
    refetchOnWindowFocus: false,
  });
}

/**
 * 2. Database Quotas & Pool Query (Tier 1 on Dashboard Card 11, Tier 2 on /database-config)
 * Fetches real pg_database_size and calculates exact plan limits from pricing.tsx.
 */
export function useDatabaseQuotaQuery() {
  return useQuery<DatabaseQuotaData>({
    queryKey: ["dbmux", "quotas"],
    queryFn: async (): Promise<DatabaseQuotaData> => {
      const plan = getCurrentUserPlan();
      let pgUsedMb = 0;
      try {
        const res = await dbmux.executeSQL("SELECT pg_database_size(current_database());");
        if (res && res.rows && res.rows.length > 0) {
          const val = Number(res.rows[0][0]);
          if (!isNaN(val) && val > 0) {
            pgUsedMb = +(val / (1024 * 1024)).toFixed(2);
          }
        }
      } catch {}

      let activeLeases = 0;
      try {
        const tel = await dbmux.getTelemetryMetrics();
        if (tel?.leases) {
          activeLeases = tel.leases.reduce((s: number, l: any) => s + (l.active ?? 0), 0);
        }
      } catch {}

      const redisUsedMb = 0; // Managed Redis baseline
      const pgMaxMb = plan.postgresMaxMb;
      const redisMaxMb = plan.redisMaxMb;
      const totalPoolMb = pgMaxMb + redisMaxMb;
      const totalUsedMb = pgUsedMb + redisUsedMb;
      const availablePoolMb = Math.max(0, +(totalPoolMb - totalUsedMb).toFixed(2));

      const pgPct = Math.min(100, Math.max(1, Math.round((pgUsedMb / pgMaxMb) * 100)));
      const redisPct = Math.min(100, Math.max(0, Math.round((redisUsedMb / redisMaxMb) * 100)));
      const availablePoolPct = Math.max(0, 100 - pgPct - redisPct);

      const formatMb = (mb: number) => {
        if (mb >= 1000) return `${(mb / 1000).toFixed(0)} GB`;
        return `${mb} MB`;
      };

      const quotas = [
        {
          name: "PostgreSQL (Relational + PgVector)",
          used: `${pgUsedMb} MB`,
          total: formatMb(pgMaxMb),
          pct: pgPct,
          dotColor: "bg-violet-500",
        },
        {
          name: "Redis (In-Memory Cache)",
          used: `${redisUsedMb} MB`,
          total: formatMb(redisMaxMb),
          pct: redisPct,
          dotColor: "bg-sky-500",
        },
        {
          name: "Available Quota Pool",
          used: "Free",
          total: formatMb(availablePoolMb),
          pct: availablePoolPct,
          dotColor: "bg-gray-300 dark:bg-gray-600",
        },
      ];

      return {
        pgUsedMb,
        pgMaxMb,
        pgPct,
        redisUsedMb,
        redisMaxMb,
        redisPct,
        activeLeases,
        planName: plan.name,
        planTier: plan.tier,
        availablePoolMb,
        availablePoolPct,
        quotas,
      };
    },
    staleTime: STALE_TIME_MEDIUM,
    refetchOnWindowFocus: false,
  });
}

/**
 * 3. Frontedge Projects Query (Shared between Card 12 & Frontedge Console)
 */
export function useFrontedgeProjectsQuery() {
  return useQuery<ProjectItem[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await fetch(`${GATEWAY_URL}/api/projects`, {
        headers: getAuthHeaders(),
      });
      if (!res.ok) return [];
      const data = await res.json();
      return data.projects || [];
    },
    staleTime: STALE_TIME_MEDIUM,
    refetchOnWindowFocus: false,
  });
}

/**
 * 4. BuckStream S3 Objects Query (Shared between Card 07 & BuckStream Console)
 */
export function useBuckStreamObjectsQuery() {
  return useQuery<string[]>({
    queryKey: ["buckstream", "objects"],
    queryFn: async () => {
      const client = getBuckStreamClient();
      const res = await client.List();
      return res.objects || [];
    },
    staleTime: STALE_TIME_MEDIUM,
    refetchOnWindowFocus: false,
  });
}

/**
 * 5. API Keys Query (Shared between Card 13 & Settings api-key-bento)
 */
export function useApiKeysQuery() {
  return useQuery<ApiKeyItem[]>({
    queryKey: ["arcauth", "keys"],
    queryFn: async () => {
      const liveKeys = await arcauth.listAPIKeys();
      if (!Array.isArray(liveKeys)) return [];
      return liveKeys.map((k: any) => ({
        id: k.id,
        name: k.name || "API Key",
        role: k.role || "anon",
        key_prefix: k.key_prefix,
        key_display: k.key_display,
        created_at: k.created_at,
      }));
    },
    staleTime: STALE_TIME_MEDIUM,
    refetchOnWindowFocus: false,
  });
}

/**
 * 6. Full Database Schema Query (Tier 1: Schema Visualizer; Tier 2: Tables Page)
 * Fetches all tables, columns, constraints, and foreign keys in a single query.
 */
export function useDatabaseFullSchemaQuery() {
  return useQuery<FullSchemaData>({
    queryKey: ["dbmux", "full-schema"],
    queryFn: async (): Promise<FullSchemaData> => {
      const colSql = `
        SELECT
          t.table_name,
          c.column_name,
          c.data_type,
          c.is_nullable,
          c.column_default,
          tc.constraint_type
        FROM information_schema.tables t
        JOIN information_schema.columns c ON t.table_name = c.table_name AND t.table_schema = c.table_schema
        LEFT JOIN information_schema.key_column_usage kcu ON t.table_name = kcu.table_name AND c.column_name = kcu.column_name AND t.table_schema = kcu.table_schema
        LEFT JOIN information_schema.table_constraints tc ON kcu.constraint_name = tc.constraint_name AND t.table_schema = tc.table_schema
        WHERE t.table_schema = 'public' AND t.table_type = 'BASE TABLE'
        ORDER BY t.table_name, c.ordinal_position;
      `;

      const fkSql = `
        SELECT
          kcu.table_name AS from_table,
          kcu.column_name AS from_column,
          ccu.table_name AS to_table,
          ccu.column_name AS to_column
        FROM information_schema.table_constraints tc
        JOIN information_schema.key_column_usage kcu ON tc.constraint_name = kcu.constraint_name AND tc.table_schema = kcu.table_schema
        JOIN information_schema.constraint_column_usage ccu ON ccu.constraint_name = tc.constraint_name AND ccu.table_schema = tc.table_schema
        WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_schema = 'public';
      `;

      const [colRes, fkRes] = await Promise.all([
        dbmux.executeSQL(colSql),
        dbmux.executeSQL(fkSql).catch(() => ({ rows: [] })),
      ]);

      const tableMap: Record<string, TableMeta> = {};
      if (colRes && colRes.rows) {
        colRes.rows.forEach((row) => {
          const tableName = String(row[0]);
          const colName = String(row[1]);
          const dataType = formatPgDataType(String(row[2]));
          const isNullable = String(row[3]) === "YES";
          const colDefault = String(row[4] || "");
          const constraintType = String(row[5] || "");

          if (!tableMap[tableName]) {
            tableMap[tableName] = { id: tableName, name: tableName, columns: [] };
          }

          const existingCol = tableMap[tableName].columns.find((c) => c.name === colName);
          if (!existingCol) {
            tableMap[tableName].columns.push({
              name: colName,
              type: dataType,
              isNullable,
              isIdentity: colDefault.includes("nextval") || colDefault.includes("identity"),
              isPk: constraintType === "PRIMARY KEY",
              isUnique: constraintType === "UNIQUE",
            });
          } else {
            if (constraintType === "PRIMARY KEY") existingCol.isPk = true;
            if (constraintType === "UNIQUE") existingCol.isUnique = true;
          }
        });
      }

      const tablesList = Object.values(tableMap);
      const foreignKeys: FKRelation[] = (fkRes?.rows || []).map((r) => ({
        fromTable: String(r[0]),
        fromColumn: String(r[1]),
        toTable: String(r[2]),
        toColumn: String(r[3]),
      }));

      const summaryTables: DbTableInfo[] = tablesList.map((t) => ({
        name: t.name,
        columns: t.columns.length,
        rows: 0,
        size: "16 kB",
        realtime: true,
      }));

      return {
        tables: tablesList,
        foreignKeys,
        summaryTables,
      };
    },
    staleTime: STALE_TIME_MEDIUM,
    refetchOnWindowFocus: false,
  });
}

/**
 * Backward compatibility hook for schema tables summary
 */
export function useDatabaseSchemaQuery() {
  const fullSchema = useDatabaseFullSchemaQuery();
  return {
    ...fullSchema,
    data: fullSchema.data?.summaryTables || [],
  };
}

/**
 * Hook to easily invalidate queries after mutations (Tier 3)
 */
export function useInvalidateArcOps() {
  const queryClient = useQueryClient();
  return {
    invalidateTelemetry: () => queryClient.invalidateQueries({ queryKey: ["telemetry", "metrics"] }),
    invalidateDatabaseQuota: () => queryClient.invalidateQueries({ queryKey: ["dbmux", "quotas"] }),
    invalidateProjects: () => queryClient.invalidateQueries({ queryKey: ["projects"] }),
    invalidateObjects: () => queryClient.invalidateQueries({ queryKey: ["buckstream", "objects"] }),
    invalidateKeys: () => queryClient.invalidateQueries({ queryKey: ["arcauth", "keys"] }),
    invalidateSchema: () => queryClient.invalidateQueries({ queryKey: ["dbmux", "full-schema"] }),
  };
}
