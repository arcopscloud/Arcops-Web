"use client";
// @ts-nocheck
import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Panel,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  MarkerType,
  NodeProps,
  Edge,
  Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Table2,
  Key,
  Search,
  Copy,
  Check,
  MoreVertical,
  ChevronDown,
  Sparkles,
  Layers,
  Fingerprint,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { dbmux } from "@/lib/dbmux";
import { useDatabaseFullSchemaQuery, TableMeta, ColumnMeta, FKRelation } from "@/hooks/use-arcops-queries";

import PopButton from "@/components/ui/pop-button";

export type SupabaseNode = Node<{ label: string; columns: ColumnMeta[] }, "supabaseTable">;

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

// ArcOps themed Table Node Component
function SupabaseTableNode({ data }: NodeProps<SupabaseNode>) {
  return (
    <div className="w-96 rounded-lg bg-black border border-zinc-700 shadow-[0_12px_40px_rgba(0,0,0,0.9)] overflow-hidden font-sans select-none hover:border-zinc-600 hover: transition-all ">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-black border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 ">
            <Table2 className="size-4" />
          </div>
          <span className="font-bold text-white text-base font-['Outfit'] tracking-tight truncate max-w-[230px]">{data.label}</span>
        </div>
        <button type="button" className="text-zinc-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10 cursor-pointer">
          <MoreVertical className="size-4" />
        </button>
      </div>

      {/* Columns */}
      <div className="flex flex-col divide-y divide-white/5 bg-zinc-950/70 font-sans">
        {data.columns.map((col) => (
          <div
            key={col.name}
            className="relative flex items-center justify-between px-5 py-3 hover:bg-zinc-900 transition-colors group"
          >
            {/* Left Connect Handle */}
            <Handle
              type="target"
              position={Position.Left}
              id={`${col.name}-left`}
              className="!w-3 !h-3 !bg-purple-500 !border-none !-left-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
            />

            {/* Icon + Column Name */}
            <div className="flex items-center gap-2.5 min-w-0 pr-2">
              {col.isPk ? (
                <span title="Primary Key" className="flex items-center justify-center shrink-0">
                  <Key className="size-4 text-amber-400" />
                </span>
              ) : col.isUnique ? (
                <span title="Unique" className="flex items-center justify-center shrink-0">
                  <Fingerprint className="size-4 text-emerald-400" />
                </span>
              ) : col.isNullable ? (
                <span className="inline-block size-2 rounded-full border border-zinc-500 shrink-0 ml-0.5" title="Nullable" />
              ) : (
                <span className="inline-block size-2 rounded-full bg-zinc-300 shrink-0 ml-0.5" title="Non-Nullable" />
              )}
              <span className="font-semibold text-zinc-100 group-hover:text-white transition-colors truncate font-sans text-xs sm:text-sm">{col.name}</span>
            </div>

            {/* Data Type Pill */}
            <span className="text-[11px] text-zinc-200 font-mono font-bold shrink-0 bg-zinc-900 border border-zinc-700 px-2 py-0.5 rounded-md">{col.type}</span>

            {/* Right Connect Handle */}
            <Handle
              type="source"
              position={Position.Right}
              id={`${col.name}-right`}
              className="!w-3 !h-3 !bg-purple-500 !border-none !-right-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SchemaVisualizerPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState<SupabaseNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedSql, setCopiedSql] = useState(false);

  // Tier 1 Query: Loads full schema (tables, columns, foreign keys)
  const { data: schemaData, isLoading: loading, refetch } = useDatabaseFullSchemaQuery();
  const rawTables = useMemo(() => schemaData?.tables || [], [schemaData]);

  const nodeTypes = useMemo(() => ({ supabaseTable: SupabaseTableNode }), []);

  useEffect(() => {
    if (!schemaData) return;

    const tablesList = schemaData.tables || [];
    const fks = schemaData.foreignKeys || [];

    const flowNodes: SupabaseNode[] = tablesList.map((t, idx) => ({
      id: t.id,
      type: "supabaseTable",
      position: {
        x: 100 + (idx % 3) * 400,
        y: 80 + Math.floor(idx / 3) * 440,
      },
      data: {
        label: t.name,
        columns: t.columns,
      },
    }));

    const flowEdges: Edge[] = fks.map((fk, idx) => ({
      id: `fk-${idx}`,
      source: fk.fromTable,
      target: fk.toTable,
      sourceHandle: `${fk.fromColumn}-right`,
      targetHandle: `${fk.toColumn}-left`,
      type: "smoothstep",
      animated: true,
      style: { stroke: "#8b5cf6", strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "#8b5cf6" },
    }));

    setNodes(flowNodes);
    setEdges(flowEdges);
  }, [schemaData, setNodes, setEdges]);

  const filteredNodes = useMemo(() => {
    if (!searchQuery.trim()) return nodes;
    return nodes.filter((n) =>
      String(n.data.label || "").toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [nodes, searchQuery]);

  const handleAutoLayout = () => {
    setNodes((prev) =>
      prev.map((node, idx) => ({
        ...node,
        position: {
          x: 100 + (idx % 3) * 400,
          y: 80 + Math.floor(idx / 3) * 440,
        },
      }))
    );
  };

  const handleCopySql = () => {
    if (rawTables.length === 0) return;
    const ddl = rawTables
      .map((tbl) => {
        const cols = tbl.columns
          .map(
            (c) =>
              `  ${c.name} ${c.type.toUpperCase()}${c.isPk ? " PRIMARY KEY" : ""}${!c.isNullable ? " NOT NULL" : ""}`
          )
          .join(",\n");
        return `CREATE TABLE ${tbl.name} (\n${cols}\n);`;
      })
      .join("\n\n");

    navigator.clipboard.writeText(ddl);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="w-full h-[calc(100vh-3rem)] max-w-9xl mx-auto flex flex-col p-4 sm:p-6 lg:p-8 space-y-4 overflow-hidden font-sans">
      {/* ReactFlow Controls Dark Theme Override Styles */}
      <style>{`
        .react-flow__controls {
          background-color: rgba(18, 18, 22, 0.9) !important;
          border: 1px solid rgba(139, 92, 246, 0.3) !important;
          border-radius: 12px !important;
          box-shadow: 0 20px 30px -10px rgba(0, 0, 0, 0.6) !important;
          backdrop-filter: blur(16px) !important;
          overflow: hidden !important;
        }
        .react-flow__controls-button {
          background-color: transparent !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
          fill: #a1a1aa !important;
          color: #a1a1aa !important;
          width: 32px !important;
          height: 32px !important;
        }
        .react-flow__controls-button:last-child {
          border-bottom: none !important;
        }
        .react-flow__controls-button:hover {
          background-color: rgba(168, 85, 247, 0.15) !important;
          fill: #ffffff !important;
          color: #ffffff !important;
        }
        .react-flow__controls-button svg {
          max-width: 14px !important;
          max-height: 14px !important;
          fill: currentColor !important;
        }
      `}</style>

      {/* Clean Professional Action Toolbar */}
      <div className="flex items-center justify-between p-4 rounded-lg border border-zinc-800 bg-black  shadow-xl shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-300">
            <Workflow className="size-5" />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">
            Schema Visualizer
          </h1>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find table..."
              className="w-full h-9 bg-zinc-900 border border-zinc-800 focus:border-purple-500/60 rounded-xl pl-9 pr-4 text-xs text-white placeholder-zinc-500 outline-none transition-all font-sans"
            />
          </div>

          <PopButton
            variant="dark"
            onClick={handleCopySql}
            disabled={rawTables.length === 0}
            className="h-9 py-0 px-3.5 text-xs font-mono gap-1.5"
          >
            {copiedSql ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5 text-zinc-400" />}
            <span>{copiedSql ? "Copied" : "Copy DDL"}</span>
          </PopButton>

          <PopButton
            variant="purple"
            onClick={handleAutoLayout}
            className="h-9 py-0 px-4 text-xs font-bold gap-1.5"
          >
            <Sparkles className="size-3.5 text-purple-200" />
            <span>Auto layout</span>
          </PopButton>
        </div>
      </div>

      {/* Main Large Interactive ReactFlow Canvas */}
      <div className="w-full flex-1 min-h-0 rounded-lg border border-zinc-800 bg-black relative overflow-hidden shadow-2xl ">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-zinc-400 font-mono text-xs z-30 bg-black">
            <Layers className="size-8 text-zinc-300 animate-pulse" />
            <span>Connecting to PostgreSQL schema via DBMux ConnectRPC...</span>
          </div>
        ) : (
          <ReactFlow
            nodes={filteredNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ maxZoom: 0.85, padding: 0.5 }}
            minZoom={0.2}
            maxZoom={1.5}
            proOptions={{ hideAttribution: true }}
            className="bg-zinc-950"
          >
            {/* Fine Dot Matrix Pattern */}
            <Background color="#3f3f46" gap={24} size={1} />
            <Controls className="!bg-black !border-zinc-800 !text-zinc-200 !rounded-lg overflow-hidden shadow-2xl" />

            {/* Dark MiniMap */}
            <MiniMap
              nodeColor="#3f3f46"
              maskColor="rgba(9, 9, 11, 0.85)"
              className="!bg-black !border-zinc-800 !rounded-lg !shadow-2xl overflow-hidden"
              zoomable
              pannable
            />

            {/* Dark Legend Panel */}
            <Panel position="bottom-center" className="!mb-4">
              <div className="flex items-center gap-6 px-5 py-2.5 rounded-lg bg-black  border border-zinc-800 text-xs font-mono text-zinc-300 shadow-2xl">
                <div className="flex items-center gap-1.5">
                  <Key className="size-3.5 text-amber-400" />
                  <span className="text-zinc-200 font-medium">Primary key</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Fingerprint className="size-3.5 text-emerald-400" />
                  <span className="text-zinc-200 font-medium">Unique</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block size-2 rounded-full border border-zinc-400" />
                  <span className="text-zinc-200 font-medium">Nullable</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block size-2 rounded-full bg-zinc-300" />
                  <span className="text-zinc-200 font-medium">Non-Nullable</span>
                </div>
              </div>
            </Panel>
          </ReactFlow>
        )}
      </div>
    </div>
  );
}
