"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Database,
  KeyRound,
  Play,
  ShieldCheck,
  Table2,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

type WorkbenchTab = "tables" | "query";
type DbScope = "sandbox" | "prod";
type TableId = "users" | "projects" | "orders";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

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
  duration: string;
}

const QUERY_PRESETS: QueryPreset[] = [
  {
    id: "active-users",
    label: "Active users",
    sql: `SELECT id, name, plan\nFROM users\nORDER BY id DESC\nLIMIT 3;`,
    columns: ["id", "name", "plan"],
    duration: "1.8 ms",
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
    duration: "2.1 ms",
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
    duration: "1.4 ms",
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

const BADGE_COLUMNS = new Set(["plan", "status", "engine"]);

function renderCellBadge(col: string, val: string) {
  if (!BADGE_COLUMNS.has(col)) return val;

  const lower = val.toLowerCase();
  if (lower === "pro" || lower === "postgres") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#181228] text-[#DCD0FC] border border-[#3B2E5E]">
        {val}
      </span>
    );
  }
  if (lower === "premium" || lower === "vector") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#1F1222] text-[#F0B4D6] border border-[#D884B8]/35">
        {val}
      </span>
    );
  }
  if (lower === "active" || lower === "live" || lower === "paid") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
        <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
        {val}
      </span>
    );
  }
  if (lower === "pending") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/25">
        <span className="size-1.5 rounded-full bg-amber-400" aria-hidden="true" />
        {val}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#110E18] text-[#9B93AD] border border-[#241F30]">
      {val}
    </span>
  );
}

const SQL_KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "ORDER",
  "BY",
  "ASC",
  "DESC",
  "LIMIT",
]);

function renderSqlLine(line: string) {
  const parts = line.split(/(\s+|'[^']*'|[,;])/);
  return parts.map((part, i) => {
    if (SQL_KEYWORDS.has(part)) {
      return (
        <span key={i} className="text-[#B99DF7] font-medium">
          {part}
        </span>
      );
    }
    if (part.startsWith("'") && part.endsWith("'")) {
      return (
        <span key={i} className="text-[#F0B4D6]">
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={i} className="text-[#DCD0FC]">
          {part}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function DBMuxWorkbench() {
  const reduceMotion = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("tables");
  const [scope, setScope] = useState<DbScope>("sandbox");
  const [tableId, setTableId] = useState<TableId>("users");
  const [presetId, setPresetId] = useState<string>(QUERY_PRESETS[0].id);
  const [ranPresetId, setRanPresetId] = useState<string>(QUERY_PRESETS[0].id);
  const [pulseKey, setPulseKey] = useState(0);

  const currentTable = TABLES.find((t) => t.id === tableId) ?? TABLES[0];
  const currentPreset =
    QUERY_PRESETS.find((p) => p.id === presetId) ?? QUERY_PRESETS[0];
  const resultPreset =
    QUERY_PRESETS.find((p) => p.id === ranPresetId) ?? QUERY_PRESETS[0];

  const isSandbox = scope === "sandbox";

  return (
    <div className="rounded-2xl border border-[#221D2D] bg-[#060509] overflow-hidden transition-colors duration-300 hover:border-[#342B47]">
      {/* Top Toolbar: Animated Tabs + Segmented Scope Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 pt-3 pb-0 sm:pb-0 border-b border-[#181421] bg-[#09080E]">
        <div
          role="tablist"
          aria-label="Database preview mode"
          className="flex items-center gap-1"
        >
          {(
            [
              { id: "tables", label: "Tables", Icon: Table2 },
              { id: "query", label: "Quick query", Icon: Terminal },
            ] as const
          ).map(({ id, label, Icon }) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "relative inline-flex items-center gap-2 px-3 pb-3 pt-1.5 text-sm font-medium transition-colors duration-200 cursor-pointer",
                  selected
                    ? "text-[#F4F2F8]"
                    : "text-[#7A728B] hover:text-[#DCD0FC]",
                )}
              >
                <Icon
                  className={cn(
                    "size-3.5 transition-colors duration-200",
                    selected ? "text-[#B99DF7]" : "text-[#6D6580]",
                  )}
                  aria-hidden="true"
                />
                <span>{label}</span>
                {selected && (
                  <motion.span
                    layoutId="dbmux-workbench-tab"
                    transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                    className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#7950EE] to-[#D884B8]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Segmented Sandbox / Production Switch */}
        <div className="pb-3 sm:pb-2.5 flex items-center">
          <div
            role="tablist"
            aria-label="Database environment"
            className="inline-flex items-center p-0.5 rounded-lg border border-[#221D2D] bg-[#040307] text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isSandbox}
              onClick={() => setScope("sandbox")}
              className={cn(
                "relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-mono transition-colors duration-200 cursor-pointer",
                isSandbox
                  ? "text-[#DCD0FC] font-medium"
                  : "text-[#7A728B] hover:text-[#D1CBE0]",
              )}
            >
              {isSandbox && (
                <motion.span
                  layoutId="dbmux-workbench-scope"
                  transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                  className="absolute inset-0 rounded-md bg-[#181228] border border-[#3B2E5E]"
                />
              )}
              <KeyRound className="relative size-3.5" aria-hidden="true" />
              <span className="relative">Sandbox DB</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isSandbox}
              onClick={() => setScope("prod")}
              className={cn(
                "relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-mono transition-colors duration-200 cursor-pointer",
                !isSandbox
                  ? "text-[#F0B4D6] font-medium"
                  : "text-[#7A728B] hover:text-[#D1CBE0]",
              )}
            >
              {!isSandbox && (
                <motion.span
                  layoutId="dbmux-workbench-scope"
                  transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                  className="absolute inset-0 rounded-md bg-[#1E1120] border border-[#D884B8]/40"
                />
              )}
              <ShieldCheck className="relative size-3.5" aria-hidden="true" />
              <span className="relative">Production DB</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Panel */}
      <AnimatePresence mode="wait" initial={false}>
        {activeTab === "tables" ? (
          <motion.div
            key="tab-tables"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
          >
            {/* Sub-bar: Table Pills + Scope Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#181421] bg-[#07060B]">
              <div className="flex flex-wrap items-center gap-1.5">
                {TABLES.map((tbl) => {
                  const isSel = tbl.id === tableId;
                  return (
                    <button
                      key={tbl.id}
                      type="button"
                      onClick={() => setTableId(tbl.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border transition-all duration-200 cursor-pointer",
                        isSel
                          ? "bg-[#151122] border-[#3B3152] text-[#F4F2F8] font-medium"
                          : "bg-transparent border-transparent text-[#7A728B] hover:text-[#D1CBE0] hover:bg-[#100D18]",
                      )}
                    >
                      <Database
                        className={cn(
                          "size-3 transition-colors duration-200",
                          isSel ? "text-[#B99DF7]" : "text-[#584F6B]",
                        )}
                        aria-hidden="true"
                      />
                      <span>{tbl.label}</span>
                      <span
                        className={cn(
                          "text-[10px] px-1 rounded tabular-nums",
                          isSel
                            ? "bg-[#221A36] text-[#B99DF7]"
                            : "text-[#584F6B]",
                        )}
                      >
                        {tbl.rows[scope].length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border transition-colors duration-200",
                  isSandbox
                    ? "border-[#2D2442] bg-[#100C1A] text-[#B99DF7]"
                    : "border-[#D884B8]/30 bg-[#180E1A] text-[#F0B4D6]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    isSandbox ? "bg-[#8B67F2]" : "bg-[#D884B8]",
                  )}
                />
                {isSandbox
                  ? "Isolated Sandbox data · Safe for agents"
                  : "Live Production data · Sealed from Sandbox keys"}
              </span>
            </div>

            {/* Data Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-[#181421] bg-[#09080E] text-[11px] text-[#7A728B] uppercase tracking-[0.04em]">
                    {currentTable.columns.map((col) => (
                      <th key={col} className="py-2.5 px-4 sm:px-5 font-medium">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#15121E]">
                  {currentTable.rows[scope].map((row, rIdx) => (
                    <tr
                      key={`${tableId}-${scope}-${rIdx}`}
                      className="text-[#9B93AD] hover:bg-[#100D18] transition-colors duration-150"
                    >
                      {row.map((cell, cIdx) => {
                        const col = currentTable.columns[cIdx];
                        return (
                          <td
                            key={cIdx}
                            className={cn(
                              "py-3.5 px-4 sm:px-5 whitespace-nowrap",
                              cIdx === 0 && "text-[#F4F2F8] font-medium",
                              cIdx === 1 && "text-[#D1CBE0]",
                            )}
                          >
                            {renderCellBadge(col, cell)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="tab-query"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#181421]"
          >
            {/* SQL Editor Column */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#07060B]">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 px-4 sm:px-5 py-3 border-b border-[#181421]">
                  {QUERY_PRESETS.map((preset) => {
                    const isSel = preset.id === presetId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setPresetId(preset.id);
                          setRanPresetId(preset.id);
                          setPulseKey((k) => k + 1);
                        }}
                        className={cn(
                          "px-2.5 py-1 rounded-md text-xs border transition-all duration-200 cursor-pointer",
                          isSel
                            ? "bg-[#151122] border-[#3B3152] text-[#DCD0FC] font-medium"
                            : "bg-transparent border-transparent text-[#7A728B] hover:text-[#D1CBE0] hover:bg-[#100D18]",
                        )}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <div className="px-4 sm:px-5 py-5 overflow-x-auto">
                  <pre className="text-xs font-mono text-[#E6E2F0] leading-6">
                    <code>
                      {currentPreset.sql.split("\n").map((line, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="select-none text-[#4A4160] w-3 text-right tabular-nums">
                            {i + 1}
                          </span>
                          <span>{renderSqlLine(line)}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-t border-[#181421] bg-[#09080E]">
                <span className="text-[11px] font-mono text-[#7A728B]">
                  target:{" "}
                  <span className={isSandbox ? "text-[#B99DF7]" : "text-[#F0B4D6]"}>
                    {isSandbox ? "sandbox" : "production"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setRanPresetId(presetId);
                    setPulseKey((k) => k + 1);
                  }}
                  className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#7950EE] hover:bg-[#8B67F2] text-white text-xs font-semibold transition-all duration-200 cursor-pointer active:translate-y-px"
                >
                  <Play className="size-3.5 fill-current" aria-hidden="true" />
                  <span>Run query</span>
                </button>
              </div>
            </div>

            {/* Results Column */}
            <div
              aria-live="polite"
              className="lg:col-span-7 flex flex-col bg-[#050408]"
            >
              <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-[#181421] bg-[#09080E] text-xs font-mono">
                <span className="text-[#9B93AD]">
                  {isSandbox ? "Sandbox DB" : "Production DB"} ·{" "}
                  <span className="text-[#F4F2F8]">
                    {resultPreset.rows[scope].length} rows
                  </span>
                </span>
                <span
                  key={pulseKey}
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px] tabular-nums"
                >
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  {resultPreset.duration}
                </span>
              </div>

              <div className="overflow-x-auto grow">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-[#181421] bg-[#07060B] text-[11px] text-[#7A728B] uppercase tracking-[0.04em]">
                      {resultPreset.columns.map((col) => (
                        <th key={col} className="py-2.5 px-4 sm:px-5 font-medium">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#15121E]">
                    {resultPreset.rows[scope].map((row, idx) => (
                      <tr
                        key={`${ranPresetId}-${scope}-${idx}`}
                        className="text-[#9B93AD] hover:bg-[#100D18] transition-colors duration-150"
                      >
                        {row.map((cell, cIdx) => {
                          const col = resultPreset.columns[cIdx];
                          return (
                            <td
                              key={cIdx}
                              className={cn(
                                "py-3.5 px-4 sm:px-5 whitespace-nowrap",
                                cIdx === 0 && "text-[#F4F2F8] font-medium",
                                cIdx === 1 && "text-[#D1CBE0]",
                              )}
                            >
                              {renderCellBadge(col, cell)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
