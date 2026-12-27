"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { KeyRound, Play, ShieldCheck } from "lucide-react";

type WorkbenchTab = "tables" | "query";
type DbScope = "sandbox" | "prod";
type TableId = "users" | "projects" | "orders";

interface TableData {
  id: TableId;
  label: string;
  columns: string[];
  rows: Record<DbScope, string[][]>;
}

const TABLES: TableData[] = [
  {
    id: "users",
    label: "users",
    columns: ["id", "name", "email", "plan"],
    rows: {
      sandbox: [
        ["usr_sbx_01", "Alex Rivera", "alex@test.dev", "Pro"],
        ["usr_sbx_02", "Sam Chen", "sam@test.dev", "Hobby"],
        ["usr_sbx_03", "Maya Patel", "maya@test.dev", "Pro"],
      ],
      prod: [
        ["usr_94a2", "Jordan Blake", "jordan@acme.io", "Premium"],
        ["usr_81c4", "Priya Nair", "priya@northstar.co", "Pro"],
        ["usr_73e9", "Liam Ortiz", "liam@fieldwork.app", "Pro"],
      ],
    },
  },
  {
    id: "projects",
    label: "projects",
    columns: ["id", "name", "engine", "status"],
    rows: {
      sandbox: [
        ["prj_sbx_11", "demo-store", "postgres", "active"],
        ["prj_sbx_12", "agent-chat", "vector", "active"],
        ["prj_sbx_13", "cache-test", "redis", "active"],
      ],
      prod: [
        ["prj_401a", "billing-core", "postgres", "live"],
        ["prj_389b", "help-search", "vector", "live"],
        ["prj_274c", "session-edge", "redis", "live"],
      ],
    },
  },
  {
    id: "orders",
    label: "orders",
    columns: ["order_id", "customer", "total", "status"],
    rows: {
      sandbox: [
        ["ord_test_91", "Alex Rivera", "$19.00", "paid"],
        ["ord_test_92", "Sam Chen", "$49.00", "pending"],
        ["ord_test_93", "Maya Patel", "$19.00", "paid"],
      ],
      prod: [
        ["ord_8821", "Jordan Blake", "$49.00", "paid"],
        ["ord_8820", "Priya Nair", "$19.00", "paid"],
        ["ord_8819", "Liam Ortiz", "$19.00", "paid"],
      ],
    },
  },
];

interface QueryPreset {
  id: string;
  label: string;
  sql: string;
  columns: string[];
  rows: Record<DbScope, string[][]>;
  baseLatencyMs: number;
}

const QUERY_PRESETS: QueryPreset[] = [
  {
    id: "active-users",
    label: "Active users",
    sql: `SELECT id, name, plan\nFROM users\nORDER BY id DESC\nLIMIT 3;`,
    columns: ["id", "name", "plan"],
    baseLatencyMs: 1.8,
    rows: {
      sandbox: [
        ["usr_sbx_01", "Alex Rivera", "Pro"],
        ["usr_sbx_02", "Sam Chen", "Hobby"],
        ["usr_sbx_03", "Maya Patel", "Pro"],
      ],
      prod: [
        ["usr_94a2", "Jordan Blake", "Premium"],
        ["usr_81c4", "Priya Nair", "Pro"],
        ["usr_73e9", "Liam Ortiz", "Pro"],
      ],
    },
  },
  {
    id: "live-projects",
    label: "Projects by engine",
    sql: `SELECT name, engine, status\nFROM projects\nORDER BY name ASC;`,
    columns: ["name", "engine", "status"],
    baseLatencyMs: 2.1,
    rows: {
      sandbox: [
        ["agent-chat", "vector", "active"],
        ["cache-test", "redis", "active"],
        ["demo-store", "postgres", "active"],
      ],
      prod: [
        ["billing-core", "postgres", "live"],
        ["help-search", "vector", "live"],
        ["session-edge", "redis", "live"],
      ],
    },
  },
  {
    id: "recent-orders",
    label: "Paid orders",
    sql: `SELECT order_id, customer, total\nFROM orders\nWHERE status = 'paid';`,
    columns: ["order_id", "customer", "total"],
    baseLatencyMs: 1.4,
    rows: {
      sandbox: [
        ["ord_test_91", "Alex Rivera", "$19.00"],
        ["ord_test_93", "Maya Patel", "$19.00"],
      ],
      prod: [
        ["ord_8821", "Jordan Blake", "$49.00"],
        ["ord_8820", "Priya Nair", "$19.00"],
        ["ord_8819", "Liam Ortiz", "$19.00"],
      ],
    },
  },
];

function renderCellContent(column: string, value: string, isFirst: boolean) {
  if (column === "engine") {
    return <span className="text-[#D4D4D4]">{value}</span>;
  }

  if (column === "status") {
    const isPositive =
      value === "active" || value === "live" || value === "paid";
    return (
      <span className={isPositive ? "text-[#E5E5E5]" : "text-[#737373]"}>
        {value}
      </span>
    );
  }

  return (
    <span className={isFirst ? "text-[#F5F5F5] font-medium" : ""}>{value}</span>
  );
}

export function DBMuxWorkbench() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("tables");
  const [scope, setScope] = useState<DbScope>("sandbox");
  const [tableId, setTableId] = useState<TableId>("users");
  const [presetId, setPresetId] = useState<string>(QUERY_PRESETS[0].id);
  const [ranPresetId, setRanPresetId] = useState<string>(QUERY_PRESETS[0].id);
  const [runCount, setRunCount] = useState<number>(0);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [justRan, setJustRan] = useState<boolean>(false);
  const [lastLatency, setLastLatency] = useState<string>(
    `${QUERY_PRESETS[0].baseLatencyMs.toFixed(1)} ms`,
  );

  const execTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (execTimerRef.current) clearTimeout(execTimerRef.current);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, []);

  const currentTable = TABLES.find((t) => t.id === tableId) ?? TABLES[0];
  const currentPreset =
    QUERY_PRESETS.find((p) => p.id === presetId) ?? QUERY_PRESETS[0];
  const resultPreset =
    QUERY_PRESETS.find((p) => p.id === ranPresetId) ?? QUERY_PRESETS[0];
  const hasPendingPreset = presetId !== ranPresetId;

  const handleRunQuery = () => {
    if (execTimerRef.current) clearTimeout(execTimerRef.current);
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);

    const targetPreset =
      QUERY_PRESETS.find((p) => p.id === presetId) ?? QUERY_PRESETS[0];
    const nextCount = runCount + 1;
    const jitterOffsets = [0, -0.1, 0.1, 0.2, -0.1];
    const jitter = jitterOffsets[nextCount % jitterOffsets.length];
    const computedMs = Math.max(0.8, targetPreset.baseLatencyMs + jitter);

    if (shouldReduceMotion) {
      setRanPresetId(targetPreset.id);
      setRunCount(nextCount);
      setLastLatency(`${computedMs.toFixed(1)} ms`);
      setJustRan(true);
      flashTimerRef.current = setTimeout(() => setJustRan(false), 350);
      return;
    }

    setIsExecuting(true);
    execTimerRef.current = setTimeout(() => {
      setIsExecuting(false);
      setRanPresetId(targetPreset.id);
      setRunCount(nextCount);
      setLastLatency(`${computedMs.toFixed(1)} ms`);
      setJustRan(true);
      flashTimerRef.current = setTimeout(() => setJustRan(false), 450);
    }, 140);
  };

  return (
    <div className="rounded-lg border border-[#1C1C1C] bg-[#09090B] overflow-hidden">
      {/* Console Top Bar: Tabs + Active Key + Sandbox / Production Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-5 pt-3.5 bg-[#0A0A0A] border-b border-[#1C1C1C]">
        <div
          role="tablist"
          aria-label="Database preview mode"
          className="flex items-center gap-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "tables"}
            onClick={() => setActiveTab("tables")}
            className={`pb-3 text-sm font-medium transition-colors cursor-pointer border-b-2 ${
              activeTab === "tables"
                ? "border-[#7950EE] text-[#F5F5F5]"
                : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
            }`}
          >
            Tables
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "query"}
            onClick={() => setActiveTab("query")}
            className={`pb-3 text-sm font-medium transition-colors cursor-pointer border-b-2 ${
              activeTab === "query"
                ? "border-[#7950EE] text-[#F5F5F5]"
                : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
            }`}
          >
            Quick query
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 pb-3">
          {/* Active API Key */}
          <span className="text-[11.5px] font-mono text-[#737373]">
            x-api-key:{" "}
            <span className="text-[#E5E5E5]">
              {scope === "sandbox" ? "sbx_..." : "prod_..."}
            </span>
          </span>

          {/* Sandbox DB / Production DB Toggle */}
          <div
            role="tablist"
            aria-label="Database environment"
            className="inline-flex items-center rounded-md border border-[#1C1C1C] bg-[#09090B] p-0.5 text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scope === "sandbox"}
              onClick={() => setScope("sandbox")}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono transition-colors cursor-pointer ${
                scope === "sandbox"
                  ? "bg-[#18181B] text-[#F5F5F5]"
                  : "text-[#737373] hover:text-[#F5F5F5]"
              }`}
            >
              <KeyRound className="size-3" />
              <span>Sandbox DB</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === "prod"}
              onClick={() => setScope("prod")}
              className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono transition-colors cursor-pointer ${
                scope === "prod"
                  ? "bg-[#18181B] text-[#F5F5F5]"
                  : "text-[#737373] hover:text-[#F5F5F5]"
              }`}
            >
              <ShieldCheck className="size-3" />
              <span>Production DB</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Tables */}
      {activeTab === "tables" ? (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 border-b border-[#1C1C1C]">
            <div className="flex items-center gap-1">
              {TABLES.map((tbl) => {
                const isSel = tbl.id === tableId;
                return (
                  <button
                    key={tbl.id}
                    type="button"
                    onClick={() => setTableId(tbl.id)}
                    className={`rounded px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer ${
                      isSel
                        ? "bg-[#18181B] text-[#F5F5F5]"
                        : "text-[#737373] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {tbl.label}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#737373]">
              {scope === "sandbox"
                ? "Isolated Sandbox data · Safe for agents"
                : "Live Production data · Sealed from Sandbox keys"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="border-b border-[#1C1C1C] bg-[#0A0A0A] text-[#737373]">
                  {currentTable.columns.map((col) => (
                    <th key={col} className="py-3 px-5 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1C1C]">
                {currentTable.rows[scope].map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="text-[#A3A3A3] hover:bg-[#111111]/80 transition-colors"
                  >
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-3 px-5">
                        {renderCellContent(
                          currentTable.columns[cIdx],
                          cell,
                          cIdx === 0,
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Tab 2: Quick query */
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#1C1C1C]">
          <div className="lg:col-span-5 p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-1 border-b border-[#1C1C1C] pb-3">
              {QUERY_PRESETS.map((preset) => {
                const isSel = preset.id === presetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPresetId(preset.id)}
                    className={`rounded px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                      isSel
                        ? "bg-[#18181B] text-[#F5F5F5] font-medium"
                        : "text-[#737373] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <pre className="rounded-md bg-[#0A0A0A] border border-[#1C1C1C] p-3.5 text-xs font-mono text-[#F5F5F5] leading-relaxed overflow-x-auto">
              <code>{currentPreset.sql}</code>
            </pre>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-xs text-[#737373]">
                {hasPendingPreset
                  ? "Preset selected · Ready to run"
                  : `Target: ${
                      scope === "sandbox" ? "Sandbox DB" : "Production DB"
                    }`}
              </span>
              <button
                type="button"
                onClick={handleRunQuery}
                disabled={isExecuting}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#7950EE] hover:bg-[#6940DE] disabled:opacity-70 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Play className="size-3.5" />
                <span>{isExecuting ? "Running..." : "Run query"}</span>
              </button>
            </div>
          </div>

          <div
            aria-live="polite"
            className={`lg:col-span-7 p-5 space-y-4 transition-colors duration-200 ${
              justRan ? "bg-[#12101A]" : "bg-transparent"
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1C1C1C] text-xs font-mono">
              <span className="text-[#A3A3A3]">
                {scope === "sandbox" ? "Sandbox DB" : "Production DB"} ·{" "}
                {resultPreset.rows[scope].length} rows
              </span>
              <span
                className={`text-[11.5px] font-mono transition-colors ${
                  justRan ? "text-[#F5F5F5]" : "text-[#737373]"
                }`}
              >
                {isExecuting ? "..." : lastLatency}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-[#1C1C1C] text-[#737373]">
                    {resultPreset.columns.map((col) => (
                      <th key={col} className="py-2 pr-4 font-medium">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody
                  className={`divide-y divide-[#1C1C1C] transition-opacity duration-150 ${
                    isExecuting ? "opacity-45" : "opacity-100"
                  }`}
                >
                  {resultPreset.rows[scope].map((row, idx) => (
                    <tr
                      key={`${resultPreset.id}-${scope}-${idx}`}
                      className="text-[#A3A3A3] hover:bg-[#111111]/80 transition-colors"
                    >
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="py-2.5 pr-4">
                          {renderCellContent(
                            resultPreset.columns[cIdx],
                            cell,
                            cIdx === 0,
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
