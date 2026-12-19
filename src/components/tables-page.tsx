"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Table,
  Table2,
  Search,
  Plus,
  MoreVertical,
  Check,
  X,
  RefreshCw,
  Terminal,
  ArrowLeft,
  Database,
  Layers,
} from "lucide-react";
import { dbmux, DbTableInfo } from "@/lib/dbmux";
import { useDatabaseFullSchemaQuery, useInvalidateArcOps } from "@/hooks/use-arcops-queries";

interface NewColumnInput {
  id: string;
  name: string;
  type: string;
  isPk: boolean;
  isNullable: boolean;
}

export function TablesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  // Tier 2: Inherit schema data directly from TanStack Query (auto-cached from Tier 1)
  const { data: fullSchema, isLoading: loading } = useDatabaseFullSchemaQuery();
  const tables = fullSchema?.summaryTables || [];
  const { invalidateSchema } = useInvalidateArcOps();

  const [selectedTableColumns, setSelectedTableColumns] = useState<string | null>(null);
  const [columnsData, setColumnsData] = useState<{ name: string; type: string; isNullable: boolean }[]>([]);
  const [loadingCols, setLoadingCols] = useState(false);

  // New Table Modal State
  const [isCreateTableOpen, setIsCreateTableOpen] = useState(false);
  const [newTableName, setNewTableName] = useState("");
  const [newColumns, setNewColumns] = useState<NewColumnInput[]>([
    { id: "1", name: "id", type: "uuid", isPk: true, isNullable: false },
    { id: "2", name: "created_at", type: "timestamptz", isPk: false, isNullable: false },
  ]);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  // Tier 2 Direct Cache: Inherit columns directly from already cached full schema! Zero duplicate SQL calls!
  useEffect(() => {
    if (!selectedTableColumns || !fullSchema?.tables) {
      setColumnsData([]);
      return;
    }
    const found = fullSchema.tables.find((t) => t.name === selectedTableColumns);
    if (found) {
      setColumnsData(
        found.columns.map((c) => ({
          name: c.name,
          type: c.type,
          isNullable: c.isNullable,
        }))
      );
    } else {
      setColumnsData([]);
    }
  }, [selectedTableColumns, fullSchema]);

  const filteredTables = tables.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddColumn = () => {
    setNewColumns((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: "",
        type: "varchar",
        isPk: false,
        isNullable: true,
      },
    ]);
  };

  const handleRemoveColumn = (id: string) => {
    if (newColumns.length <= 1) return;
    setNewColumns((prev) => prev.filter((c) => c.id !== id));
  };

  const handleColumnChange = (id: string, key: keyof NewColumnInput, val: any) => {
    setNewColumns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [key]: val } : c))
    );
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableName.trim()) return;
    if (newColumns.some((c) => !c.name.trim())) {
      setCreateError("All columns must have a valid name.");
      return;
    }

    setCreating(true);
    setCreateError(null);

    const colSqls = newColumns.map((c) => {
      const typeSql =
        c.type === "varchar"
          ? "VARCHAR(255)"
          : c.type === "int4"
          ? "INTEGER"
          : c.type === "int8"
          ? "BIGINT"
          : c.type === "float8"
          ? "DOUBLE PRECISION"
          : c.type === "timestamptz"
          ? "TIMESTAMP WITH TIME ZONE"
          : c.type === "timestamp"
          ? "TIMESTAMP"
          : c.type.toUpperCase();

      const pkSql = c.isPk ? " PRIMARY KEY" : "";
      const nullSql = !c.isNullable && !c.isPk ? " NOT NULL" : "";
      const defaultSql =
        c.type === "uuid" && c.isPk
          ? " DEFAULT gen_random_uuid()"
          : c.type.includes("timestamp")
          ? " DEFAULT NOW()"
          : "";

      return `  "${c.name.trim()}" ${typeSql}${pkSql}${nullSql}${defaultSql}`;
    });

    const createSql = `CREATE TABLE IF NOT EXISTS "${newTableName.trim().toLowerCase()}" (\n${colSqls.join(",\n")}\n);`;

    try {
      await dbmux.executeSQL(createSql);
      setIsCreateTableOpen(false);
      setNewTableName("");
      setNewColumns([
        { id: "1", name: "id", type: "uuid", isPk: true, isNullable: false },
        { id: "2", name: "created_at", type: "timestamptz", isPk: false, isNullable: false },
      ]);
      invalidateSchema();
    } catch (err: any) {
      setCreateError(err?.message || "Failed to create table. Please check table/column names.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="w-full max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-300 font-mono mb-1">
            <Link href="/dashboard" className="hover:underline flex items-center gap-1">
              <ArrowLeft className="size-3" /> Dashboard
            </Link>
            <span>/</span>
            <span>Relational Schema</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <span>DB Tables Browser</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-zinc-900 text-zinc-200 border border-zinc-700">
              {filteredTables.length} tables
            </span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Browse schema definitions, inspect table constraints, and execute DDL operations.
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.dispatchEvent(new Event("open_sql_drawer"))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            <Terminal className="size-3.5 text-zinc-300" />
            <span>SQL Editor</span>
          </button>

          <button
            onClick={() => setIsCreateTableOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#7950ee] hover:bg-[#6940de] text-white shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="size-3.5" />
            <span>New Table</span>
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center justify-between gap-4 p-3 rounded-xl border border-zinc-800 bg-black">
        <div className="relative flex-1 max-w-sm">
          <Search className="size-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search tables by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-8 pl-9 pr-3 rounded-lg bg-zinc-900/80 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/60 font-mono transition-all"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <Link
            href="/schema-visualizer"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-300 hover:text-zinc-200 transition-colors font-medium"
          >
            <Layers className="size-3.5" />
            <span>Open Schema Visualizer &rarr;</span>
          </Link>
        </div>
      </div>

      {/* Tables Data Grid */}
      <div className="rounded-xl border border-zinc-800 bg-black overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="table-auto w-full text-left text-xs">
            <thead className="bg-zinc-900/60 text-zinc-400 border-b border-zinc-800 font-mono uppercase text-[11px]">
              <tr>
                <th className="py-3 px-4 font-semibold">Table Name</th>
                <th className="py-3 px-4 font-semibold">Columns</th>
                <th className="py-3 px-4 font-semibold">Rows (Est.)</th>
                <th className="py-3 px-4 font-semibold">Size</th>
                <th className="py-3 px-4 font-semibold">Realtime</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-mono text-zinc-300">
              {filteredTables.map((t) => (
                <tr
                  key={t.name}
                  className="hover:bg-zinc-900/40 transition-colors group"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="size-7 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-200 shrink-0">
                        <Table className="size-3.5" />
                      </div>
                      <span className="font-semibold text-white group-hover:text-zinc-200 transition-colors font-sans text-sm">
                        {t.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-zinc-400">{t.columns}</td>
                  <td className="py-3 px-4 text-zinc-400">{t.rows}</td>
                  <td className="py-3 px-4 text-zinc-400">{t.size}</td>
                  <td className="py-3 px-4">
                    {t.realtime ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px] bg-zinc-900 px-2 py-0.5 rounded-full border border-zinc-700 font-sans">
                        <Check className="size-3" /> Enabled
                      </span>
                    ) : (
                      <span className="text-zinc-500 text-[11px] font-sans">
                        Disabled
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedTableColumns(t.name)}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      View Columns
                    </button>
                  </td>
                </tr>
              ))}
              {filteredTables.length === 0 && !loading && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-zinc-500 text-xs">
                    No tables found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Columns Modal (Centered Overlay) */}
      {selectedTableColumns && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-lg p-6 rounded-lg bg-[#0A0A0A] border border-[#262626] flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1C1C1C]">
              <div className="flex items-center gap-2">
                <Table className="size-4 text-[#A3A3A3]" />
                <span className="text-sm font-semibold text-[#F5F5F5]">
                  Columns for <code className="text-[#F5F5F5] font-mono">{selectedTableColumns}</code>
                </span>
              </div>
              <button
                onClick={() => setSelectedTableColumns(null)}
                className="p-1 rounded-lg text-[#737373] hover:text-[#F5F5F5] hover:bg-[#141414] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2 font-mono text-xs max-h-60 overflow-y-auto">
              {loadingCols ? (
                <div className="py-6 text-center text-[#737373] font-mono text-xs">
                  Loading columns...
                </div>
              ) : columnsData.length > 0 ? (
                columnsData.map((c) => (
                  <div
                    key={c.name}
                    className="flex justify-between p-2.5 rounded-lg bg-black border border-[#1C1C1C] text-[#D4D4D4]"
                  >
                    <span className="font-semibold text-[#F5F5F5]">{c.name}</span>
                    <span className="text-[#737373]">
                      {c.type} {c.isNullable ? "· nullable" : "· not null"}
                    </span>
                  </div>
                ))
              ) : (
                <div className="py-4 text-center text-[#737373] font-mono text-xs">
                  No columns metadata found
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedTableColumns(null)}
                className="px-4 py-2 rounded-lg text-xs font-medium bg-[#141414] hover:bg-[#1C1C1C] border border-[#262626] text-[#F5F5F5] cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Table Modal (Clean Centered Slide-In) */}
      {isCreateTableOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-2xl bg-[#0A0A0A] border border-[#262626] rounded-lg flex flex-col max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-[#1C1C1C] shrink-0">
              <div>
                <h2 className="text-base font-semibold text-[#F5F5F5]">Create a New Table</h2>
                <p className="text-xs text-[#A3A3A3] mt-0.5">
                  Define columns and constraints for the <code className="text-[#F5F5F5] font-mono">public</code> schema.
                </p>
              </div>
              <button
                onClick={() => setIsCreateTableOpen(false)}
                className="p-1.5 rounded-lg text-[#737373] hover:text-[#F5F5F5] hover:bg-[#141414] transition-colors cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Form Scrollable Body */}
            <form id="create-table-form" onSubmit={handleCreateSubmit} className="flex-1 overflow-y-auto p-5 space-y-5">
              {createError && (
                <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
                  {createError}
                </div>
              )}

              {/* Table Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#D4D4D4]">
                  Table Name <span className="text-[#A3A3A3]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. orders, user_profiles"
                  value={newTableName}
                  onChange={(e) => setNewTableName(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-black border border-[#262626] text-xs text-[#F5F5F5] placeholder-[#525252] outline-none focus:border-[#525252] font-mono transition-all"
                />
              </div>

              {/* Columns Builder */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#D4D4D4]">
                    Columns ({newColumns.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddColumn}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-black border border-[#262626] text-[#F5F5F5] hover:bg-[#141414] transition-all cursor-pointer"
                  >
                    <Plus className="size-3" />
                    <span>Add Column</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {newColumns.map((col) => (
                    <div
                      key={col.id}
                      className="flex items-center gap-2 p-2 rounded-lg bg-black border border-[#1C1C1C]"
                    >
                      <input
                        type="text"
                        placeholder="Column name"
                        value={col.name}
                        onChange={(e) => handleColumnChange(col.id, "name", e.target.value)}
                        className="flex-1 h-8 px-2.5 rounded bg-[#0A0A0A] border border-[#262626] text-xs text-[#F5F5F5] placeholder-[#525252] outline-none focus:border-[#525252] font-mono"
                      />

                      <select
                        value={col.type}
                        onChange={(e) => handleColumnChange(col.id, "type", e.target.value)}
                        className="h-8 px-2 rounded bg-[#0A0A0A] border border-[#262626] text-xs text-[#D4D4D4] font-mono outline-none focus:border-[#525252] cursor-pointer"
                      >
                        <option value="uuid">uuid</option>
                        <option value="int4">int4 (integer)</option>
                        <option value="int8">int8 (bigint)</option>
                        <option value="varchar">varchar(255)</option>
                        <option value="text">text</option>
                        <option value="bool">bool</option>
                        <option value="timestamptz">timestamptz</option>
                        <option value="timestamp">timestamp</option>
                        <option value="float8">float8</option>
                        <option value="jsonb">jsonb</option>
                      </select>

                      <div className="flex items-center gap-2 px-1">
                        <label className="inline-flex items-center gap-1 text-[11px] text-[#A3A3A3] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={col.isPk}
                            onChange={(e) => handleColumnChange(col.id, "isPk", e.target.checked)}
                            className="rounded border-[#262626] bg-[#0A0A0A] accent-[#F5F5F5] cursor-pointer"
                          />
                          <span>PK</span>
                        </label>

                        <label className="inline-flex items-center gap-1 text-[11px] text-[#A3A3A3] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={col.isNullable}
                            disabled={col.isPk}
                            onChange={(e) => handleColumnChange(col.id, "isNullable", e.target.checked)}
                            className="rounded border-[#262626] bg-[#0A0A0A] accent-[#F5F5F5] cursor-pointer disabled:opacity-40"
                          />
                          <span>Null</span>
                        </label>
                      </div>

                      <button
                        type="button"
                        disabled={newColumns.length <= 1}
                        onClick={() => handleRemoveColumn(col.id)}
                        className="p-1 rounded text-[#737373] hover:text-red-400 hover:bg-[#141414] transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </form>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-4 border-t border-[#1C1C1C] shrink-0">
              <button
                type="button"
                onClick={() => setIsCreateTableOpen(false)}
                className="h-9 px-4 rounded-lg text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] bg-[#141414] hover:bg-[#1C1C1C] border border-[#262626] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="create-table-form"
                disabled={creating || !newTableName.trim()}
                className="h-9 px-5 rounded-lg text-xs font-semibold bg-[#F5F5F5] hover:bg-[#E5E5E5] text-[#000000] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
              >
                {creating ? (
                  <>
                    <RefreshCw className="size-3.5 animate-spin text-[#000000]" />
                    <span>Executing DDL...</span>
                  </>
                ) : (
                  <span>Create Table</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
