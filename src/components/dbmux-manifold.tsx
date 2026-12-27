"use client";

import React, { useMemo, useState } from "react";
import { Database, KeyRound, Plug, ShieldCheck } from "lucide-react";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiMongodb,
  SiMysql,
  SiRedis,
  SiSqlite,
} from "react-icons/si";
import { VectorGlyph } from "@/components/landing/hero-gateway-circuit-svg";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

export type DBEngineId =
  | "postgres"
  | "mysql"
  | "sqlite"
  | "mongodb"
  | "redis"
  | "vector";

export type DBWaferId = "l01" | "l02" | "l03";

function FlatNodeBadge({
  at,
  size = 44,
  iconSize = 19,
  active = false,
  label,
  onClick,
  onMouseEnter,
  ariaLabel,
  children,
}: {
  at: [number, number];
  size?: number;
  iconSize?: number;
  active?: boolean;
  label?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [cx, cy] = at;
  const half = size / 2;
  const rx = Math.round(size * 0.24);
  return (
    <g
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel ?? label}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={onClick || onMouseEnter ? "cursor-pointer" : undefined}
    >
      <rect
        x={cx - half - 4}
        y={cy - half - 4}
        width={size + 8}
        height={size + 8}
        rx={rx + 3}
        fill="none"
        stroke={active ? "#7950EE" : "transparent"}
        strokeOpacity={active ? 0.35 : 0}
        strokeWidth={1}
        className="transition-colors duration-200"
      />
      <rect
        x={cx - half}
        y={cy - half}
        width={size}
        height={size}
        rx={rx}
        fill={active ? "#141418" : "#111111"}
        stroke={active ? "#7950EE" : "#262626"}
        strokeWidth={active ? 1.5 : 1}
        className="transition-colors duration-200"
      />
      <g
        transform={`translate(${cx - iconSize / 2}, ${cy - iconSize / 2})`}
        style={{ color: active ? "#F5F5F5" : "#A3A3A3" }}
        className="transition-colors duration-200"
      >
        {children}
      </g>
      {label ? (
        <text
          x={cx}
          y={cy + half + 16}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill={active ? "#F5F5F5" : "#A3A3A3"}
          className="transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

interface EngineSpec {
  id: DBEngineId;
  name: string;
  shortName: string;
  summary: string;
  pos: [number, number];
  renderIcon: () => React.ReactNode;
}

// All 6 node centers sit on the exact r = 238 circle around hub (320, 184):
// 210^2 + 112^2 = 56644 = 238^2
const HUB_CX = 320;
const HUB_CY = 184;
const ORBIT_R = 238;

const ENGINE_SPECS: EngineSpec[] = [
  {
    id: "postgres",
    name: "PostgreSQL",
    shortName: "Postgres",
    summary: "Managed relational database included with your plan, or connect external Postgres",
    pos: [110, 72],
    renderIcon: () => <BiLogoPostgresql size={19} />,
  },
  {
    id: "mysql",
    name: "MySQL",
    shortName: "MySQL",
    summary: "Bring your own MySQL cluster through the same pooled API",
    pos: [82, 184],
    renderIcon: () => <SiMysql size={19} />,
  },
  {
    id: "sqlite",
    name: "SQLite",
    shortName: "SQLite",
    summary: "Attach lightweight SQLite databases for sub-millisecond reads",
    pos: [110, 296],
    renderIcon: () => <SiSqlite size={19} />,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    shortName: "MongoDB",
    summary: "Connect your MongoDB collections with zero connection setup",
    pos: [530, 72],
    renderIcon: () => <SiMongodb size={19} />,
  },
  {
    id: "redis",
    name: "Redis",
    shortName: "Redis",
    summary: "Instant key-value cache, sessions, and rate limits — included with your plan",
    pos: [558, 184],
    renderIcon: () => <SiRedis size={19} />,
  },
  {
    id: "vector",
    name: "Vector",
    shortName: "Vector",
    summary: "Attach semantic search and embeddings alongside your app data",
    pos: [530, 296],
    renderIcon: () => (
      <svg width={19} height={19} viewBox="0 0 24 24" aria-hidden="true">
        <VectorGlyph className="w-full h-full" />
      </svg>
    ),
  },
];

/* ============================================================================
 * 1. HERO ART: PURE FLAT 2D MULTI-ENGINE DATABASE HUB (6 UPRIGHT LOGOS)
 * ============================================================================ */
export function DBMuxManifoldHeroDiagram() {
  const [selectedId, setSelectedId] = useState<DBEngineId>("postgres");

  const active =
    ENGINE_SPECS.find((item) => item.id === selectedId) ?? ENGINE_SPECS[0];

  const spokes = useMemo(() => {
    return ENGINE_SPECS.map((eng) => {
      const [ex, ey] = eng.pos;
      const dx = ex - HUB_CX;
      const dy = ey - HUB_CY;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;

      const start: [number, number] = [HUB_CX + ux * 50, HUB_CY + uy * 50];
      const end: [number, number] = [ex - ux * 26, ey - uy * 26];
      const mid: [number, number] = [
        (start[0] + end[0]) * 0.5,
        HUB_CY + (ey - HUB_CY) * 0.28,
      ];

      return {
        eng,
        ribbon: inkDoubleRibbon([start, mid, end], 5.8, 1.2, [0.3, 0.8], 18),
      };
    });
  }, []);

  return (
    <div className="w-full select-none">
      <svg
        viewBox="0 0 640 370"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D DBMux hub connecting Postgres, MySQL, SQLite, MongoDB, Redis, and Vector through one API"
      >
        {/* Concentric 2D Orbit Ring intersecting all 6 engine node centers (r = 238) */}
        <circle
          cx={HUB_CX}
          cy={HUB_CY}
          r={ORBIT_R}
          fill="none"
          stroke="#1C1C1C"
          strokeWidth={1}
        />

        {/* 6 Smooth 2D Ink Ribbons */}
        {spokes.map(({ eng, ribbon }) => {
          const isSel = eng.id === selectedId;
          return (
            <g
              key={`rib-${eng.id}`}
              onClick={() => setSelectedId(eng.id)}
              onMouseEnter={() => setSelectedId(eng.id)}
              className="cursor-pointer"
            >
              <path
                d={ribbon.body}
                fill={isSel ? "#141418" : "#111111"}
                className="transition-colors duration-200"
              />
              <path
                d={ribbon.leftStroke}
                fill="none"
                stroke={isSel ? "#7950EE" : "#262626"}
                strokeWidth={isSel ? 1.25 : 0.9}
                strokeLinecap="round"
                className="transition-colors duration-200"
              />
              <path
                d={ribbon.rightStroke}
                fill="none"
                stroke={isSel ? "#7950EE" : "#222222"}
                strokeWidth={isSel ? 1.25 : 0.9}
                strokeLinecap="round"
                className="transition-colors duration-200"
              />
              <path
                d={ribbon.centerLine}
                fill="none"
                stroke={isSel ? "#7950EE" : "transparent"}
                strokeOpacity={isSel ? 0.75 : 0}
                strokeWidth={1.25}
                strokeLinecap="round"
                className="transition-colors duration-200"
              />
            </g>
          );
        })}

        {/* Central Flat 2D Database Hub with crisp #7950EE active ring */}
        <circle
          cx={HUB_CX}
          cy={HUB_CY}
          r={55}
          fill="none"
          stroke="#7950EE"
          strokeOpacity={0.3}
          strokeWidth={1}
        />
        <circle
          cx={HUB_CX}
          cy={HUB_CY}
          r={50}
          fill="#0A0A0A"
          stroke="#7950EE"
          strokeWidth={1.35}
        />
        <circle
          cx={HUB_CX}
          cy={HUB_CY}
          r={36}
          fill="#111111"
          stroke="#262626"
          strokeWidth={1}
        />
        <g transform="translate(309, 164)" style={{ color: "#F5F5F5" }}>
          <Database size={22} strokeWidth={1.8} />
        </g>
        <text
          x={HUB_CX}
          y={204}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill="#A3A3A3"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          One API
        </text>

        {/* 6 Crisp Upright Engine Medallions */}
        {ENGINE_SPECS.map((eng) => {
          const isSel = eng.id === selectedId;
          return (
            <FlatNodeBadge
              key={eng.id}
              at={eng.pos}
              size={44}
              iconSize={19}
              active={isSel}
              label={eng.shortName}
              onClick={() => setSelectedId(eng.id)}
              onMouseEnter={() => setSelectedId(eng.id)}
              ariaLabel={`Select ${eng.name}`}
            >
              {eng.renderIcon()}
            </FlatNodeBadge>
          );
        })}
      </svg>

      {/* Clean Minimal Engine Switcher + 1-line Subtitle */}
      <div className="mt-4 space-y-3">
        <div
          role="tablist"
          aria-label="Select database engine"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#1C1C1C]"
        >
          {ENGINE_SPECS.map((eng) => {
            const isSel = eng.id === selectedId;
            return (
              <button
                key={eng.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => setSelectedId(eng.id)}
                onMouseEnter={() => setSelectedId(eng.id)}
                className={`pb-3 text-xs font-medium transition-colors duration-200 cursor-pointer border-b-2 ${
                  isSel
                    ? "border-[#7950EE] text-[#F5F5F5]"
                    : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
                }`}
              >
                {eng.shortName}
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-medium text-[#F5F5F5]">{active.name}</span>
          <span className="text-[#404040]">&middot;</span>
          <span className="text-[#A3A3A3]">{active.summary}</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. KEY ISOLATION ARCHITECTURE SCHEMATIC
 * ============================================================================ */
type SchematicNodeId =
  | "sbx-key"
  | "prod-key"
  | "dbmux"
  | "sandbox-ws"
  | "prod-ws"
  | "backing";

const SCHEMATIC_PATHS = {
  inSandbox: "M 156 68 C 185 68, 185 102, 214 102",
  inProd: "M 156 172 C 185 172, 185 138, 214 138",
  outSandbox: "M 334 102 C 366 102, 366 64, 398 64",
  outProd: "M 334 138 C 366 138, 366 174, 398 174",
  toBacking: "M 494 216 L 494 252",
} as const;

export function ExplodedDBMuxStack({
  activeLayer,
  onSelectLayer,
}: {
  activeLayer: DBWaferId;
  onSelectLayer: (id: DBWaferId) => void;
}) {
  const [hoveredNode, setHoveredNode] = useState<SchematicNodeId | null>(null);

  const isL01 = activeLayer === "l01";
  const isL02 = activeLayer === "l02";
  const isL03 = activeLayer === "l03";

  const activeInSandbox =
    hoveredNode !== null
      ? hoveredNode === "sbx-key" || hoveredNode === "dbmux"
      : isL01;
  const activeInProd =
    hoveredNode !== null
      ? hoveredNode === "prod-key" || hoveredNode === "dbmux"
      : isL01;
  const activeOutSandbox =
    hoveredNode !== null
      ? hoveredNode === "dbmux" || hoveredNode === "sandbox-ws"
      : isL02;
  const activeOutProd =
    hoveredNode !== null
      ? hoveredNode === "dbmux" || hoveredNode === "prod-ws"
      : isL02;
  const activeToBacking =
    hoveredNode !== null
      ? hoveredNode === "sandbox-ws" ||
        hoveredNode === "prod-ws" ||
        hoveredNode === "backing"
      : isL03;

  const isSbxKeyActive =
    hoveredNode !== null ? hoveredNode === "sbx-key" : isL01;
  const isProdKeyActive =
    hoveredNode !== null ? hoveredNode === "prod-key" : isL01;
  const isDbmuxActive = hoveredNode !== null ? hoveredNode === "dbmux" : isL01;
  const isSandboxWsActive =
    hoveredNode !== null ? hoveredNode === "sandbox-ws" : isL02;
  const isProdWsActive =
    hoveredNode !== null ? hoveredNode === "prod-ws" : isL02;
  const isWorkspacesGroupActive =
    hoveredNode !== null
      ? hoveredNode === "sandbox-ws" || hoveredNode === "prod-ws"
      : isL02;
  const isBackingActive =
    hoveredNode !== null ? hoveredNode === "backing" : isL03;

  return (
    <div className="w-full select-none">
      <svg
        viewBox="0 0 620 336"
        className="w-full h-auto block"
        onMouseLeave={() => setHoveredNode(null)}
        role="img"
        aria-label="DBMux Architecture: Sandbox and Production API keys enter DBMux single pooled API, route into key-isolated Sandbox and Production workspaces, and both workspaces are backed by Managed Postgres and Redis or BYODB"
      >
        {/* Traces: Keys -> DBMux (Layer 01) */}
        <path
          d={SCHEMATIC_PATHS.inSandbox}
          fill="none"
          stroke={activeInSandbox ? "#7950EE" : "#262626"}
          strokeWidth={activeInSandbox ? 1.5 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={SCHEMATIC_PATHS.inProd}
          fill="none"
          stroke={activeInProd ? "#7950EE" : "#262626"}
          strokeWidth={activeInProd ? 1.5 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Traces: DBMux -> Isolated Workspaces (Layer 02) */}
        <path
          d={SCHEMATIC_PATHS.outSandbox}
          fill="none"
          stroke={activeOutSandbox ? "#7950EE" : "#262626"}
          strokeWidth={activeOutSandbox ? 1.5 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={SCHEMATIC_PATHS.outProd}
          fill="none"
          stroke={activeOutProd ? "#7950EE" : "#262626"}
          strokeWidth={activeOutProd ? 1.5 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Trace: Workspaces -> Unified Backing Layer (Layer 03) */}
        <path
          d={SCHEMATIC_PATHS.toBacking}
          fill="none"
          stroke={activeToBacking ? "#7950EE" : "#262626"}
          strokeWidth={activeToBacking ? 1.5 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* LAYER 01: API Key Entry + DBMux Pooled API */}
        {/* sbx_... key */}
        <g
          onClick={() => onSelectLayer("l01")}
          onMouseEnter={() => {
            setHoveredNode("sbx-key");
            onSelectLayer("l01");
          }}
          role="button"
          tabIndex={0}
          aria-label="Inspect sandbox key routing"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l01");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x={20}
            y={42}
            width={136}
            height={52}
            rx={8}
            fill={isSbxKeyActive ? "#141418" : "#111111"}
            stroke={isSbxKeyActive ? "#7950EE" : "#262626"}
            strokeWidth={isSbxKeyActive ? 1.35 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(32, 61)"
            style={{ color: isSbxKeyActive ? "#F5F5F5" : "#737373" }}
            className="transition-colors duration-200"
          >
            <KeyRound size={14} strokeWidth={1.8} />
          </g>
          <text
            x={54}
            y={64}
            fontSize={10.5}
            fontWeight={500}
            fill={isSbxKeyActive ? "#F5F5F5" : "#D4D4D4"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            sbx_...
          </text>
          <text
            x={54}
            y={80}
            fontSize={9.5}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Sandbox key
          </text>
        </g>

        {/* anon_ / admin_ keys */}
        <g
          onClick={() => onSelectLayer("l01")}
          onMouseEnter={() => {
            setHoveredNode("prod-key");
            onSelectLayer("l01");
          }}
          role="button"
          tabIndex={0}
          aria-label="Inspect production key routing"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l01");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x={20}
            y={146}
            width={136}
            height={52}
            rx={8}
            fill={isProdKeyActive ? "#141418" : "#111111"}
            stroke={isProdKeyActive ? "#7950EE" : "#262626"}
            strokeWidth={isProdKeyActive ? 1.35 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(32, 165)"
            style={{ color: isProdKeyActive ? "#F5F5F5" : "#737373" }}
            className="transition-colors duration-200"
          >
            <ShieldCheck size={14} strokeWidth={1.8} />
          </g>
          <text
            x={54}
            y={168}
            fontSize={9.5}
            fontWeight={500}
            fill={isProdKeyActive ? "#F5F5F5" : "#D4D4D4"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            anon_ / admin_
          </text>
          <text
            x={54}
            y={184}
            fontSize={9.5}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Prod keys
          </text>
        </g>

        {/* DBMux Center Node */}
        <g
          onClick={() => onSelectLayer("l01")}
          onMouseEnter={() => {
            setHoveredNode("dbmux");
            onSelectLayer("l01");
          }}
          role="button"
          tabIndex={0}
          aria-label="Inspect layer 01: One API"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l01");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x={214}
            y={72}
            width={120}
            height={96}
            rx={8}
            fill={isDbmuxActive ? "#141418" : "#111111"}
            stroke={isDbmuxActive ? "#7950EE" : "#262626"}
            strokeWidth={isDbmuxActive ? 1.5 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(265, 86)"
            style={{ color: isDbmuxActive ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <Plug size={18} strokeWidth={1.8} />
          </g>
          <text
            x={274}
            y={122}
            textAnchor="middle"
            fontSize={12}
            fontWeight={600}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            DBMux
          </text>
          <text
            x={274}
            y={139}
            textAnchor="middle"
            fontSize={9.5}
            fill="#A3A3A3"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Single pooled API
          </text>
          <text
            x={274}
            y={154}
            textAnchor="middle"
            fontSize={8.5}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            Routes by API key
          </text>
        </g>

        {/* LAYER 02: Key-Isolated Workspaces */}
        {/* Subtle container grouping both isolated workspaces */}
        <rect
          x={388}
          y={22}
          width={212}
          height={194}
          rx={10}
          fill="none"
          stroke={isWorkspacesGroupActive ? "#7950EE" : "#1C1C1C"}
          strokeOpacity={isWorkspacesGroupActive ? 0.45 : 1}
          strokeWidth={1}
          className="transition-colors duration-200"
        />

        {/* Sandbox Workspace */}
        <g
          onClick={() => onSelectLayer("l02")}
          onMouseEnter={() => {
            setHoveredNode("sandbox-ws");
            onSelectLayer("l02");
          }}
          role="button"
          tabIndex={0}
          aria-label="Inspect Sandbox Workspace"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l02");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x={398}
            y={32}
            width={192}
            height={64}
            rx={7}
            fill={isSandboxWsActive ? "#141418" : "#111111"}
            stroke={isSandboxWsActive ? "#7950EE" : "#262626"}
            strokeWidth={isSandboxWsActive ? 1.5 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(412, 56)"
            style={{ color: isSandboxWsActive ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <Database size={15} strokeWidth={1.8} />
          </g>
          <text
            x={436}
            y={61}
            fontSize={11.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Sandbox Workspace
          </text>
          <text
            x={436}
            y={77}
            fontSize={9.5}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            sbx_* key scope
          </text>
        </g>

        {/* Subtle hairline isolation boundary */}
        <line
          x1={398}
          y1={119}
          x2={590}
          y2={119}
          stroke={isWorkspacesGroupActive ? "#7950EE" : "#262626"}
          strokeOpacity={isWorkspacesGroupActive ? 0.65 : 1}
          strokeWidth={1}
          className="transition-colors duration-200"
        />
        <rect x={452} y={111} width={84} height={16} fill="#000000" />
        <text
          x={494}
          y={122}
          textAnchor="middle"
          fontSize={9}
          fill={isWorkspacesGroupActive ? "#D4D4D4" : "#737373"}
          className="transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Isolated by key
        </text>

        {/* Production Workspace */}
        <g
          onClick={() => onSelectLayer("l02")}
          onMouseEnter={() => {
            setHoveredNode("prod-ws");
            onSelectLayer("l02");
          }}
          role="button"
          tabIndex={0}
          aria-label="Inspect Production Workspace"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l02");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x={398}
            y={142}
            width={192}
            height={64}
            rx={7}
            fill={isProdWsActive ? "#141418" : "#111111"}
            stroke={isProdWsActive ? "#7950EE" : "#262626"}
            strokeWidth={isProdWsActive ? 1.5 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(412, 166)"
            style={{ color: isProdWsActive ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <ShieldCheck size={15} strokeWidth={1.8} />
          </g>
          <text
            x={436}
            y={171}
            fontSize={11.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Production Workspace
          </text>
          <text
            x={436}
            y={187}
            fontSize={9.5}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            live key scope
          </text>
        </g>

        {/* LAYER 03: Unified Backing Layer spanning BOTH workspaces */}
        <g
          onClick={() => onSelectLayer("l03")}
          onMouseEnter={() => {
            setHoveredNode("backing");
            onSelectLayer("l03");
          }}
          role="button"
          tabIndex={0}
          aria-label="Inspect layer 03: Managed Postgres and Redis or bring your own DB"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l03");
            }
          }}
          className="cursor-pointer"
        >
          <text
            x={482}
            y={238}
            textAnchor="end"
            fontSize={9.5}
            fill={isBackingActive ? "#D4D4D4" : "#737373"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Either workspace runs on
          </text>

          <rect
            x={20}
            y={252}
            width={580}
            height={66}
            rx={8}
            fill={isBackingActive ? "#141418" : "#111111"}
            stroke={isBackingActive ? "#7950EE" : "#262626"}
            strokeWidth={isBackingActive ? 1.5 : 1}
            className="transition-colors duration-200"
          />

          {/* Left: Managed Postgres & Redis */}
          <text
            x={40}
            y={280}
            fontSize={11.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Managed Postgres &amp; Redis
          </text>
          <text
            x={40}
            y={297}
            fontSize={9.5}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Included with your plan
          </text>

          {/* Subtle center divider ("or") */}
          <line
            x1={256}
            y1={264}
            x2={256}
            y2={275}
            stroke="#262626"
            strokeWidth={1}
          />
          <text
            x={256}
            y={288}
            textAnchor="middle"
            fontSize={9.5}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            or
          </text>
          <line
            x1={256}
            y1={295}
            x2={256}
            y2={306}
            stroke="#262626"
            strokeWidth={1}
          />

          {/* Right: BYODB */}
          <text
            x={282}
            y={280}
            fontSize={11.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            BYODB
          </text>
          <text
            x={282}
            y={297}
            fontSize={9.5}
            fill={isBackingActive ? "#D4D4D4" : "#A3A3A3"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            MongoDB · MySQL · SQLite · Vector
          </text>
        </g>
      </svg>
    </div>
  );
}
