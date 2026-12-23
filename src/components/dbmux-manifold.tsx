"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, Copy, Database, Plug, ShieldCheck } from "lucide-react";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiMongodb,
  SiMysql,
  SiRedis,
  SiSqlite,
} from "react-icons/si";
import { VectorGlyph } from "@/components/landing/hero-gateway-circuit-svg";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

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
  ariaLabel,
  children,
}: {
  at: [number, number];
  size?: number;
  iconSize?: number;
  active?: boolean;
  label?: string;
  onClick?: () => void;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [cx, cy] = at;
  const half = size / 2;
  const rx = Math.round(size * 0.24);
  return (
    <g
      onClick={onClick}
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
      style={onClick ? { cursor: "pointer" } : undefined}
    >
      <rect
        x={cx - half}
        y={cy - half}
        width={size}
        height={size}
        rx={rx}
        fill={active ? "#161616" : "#111111"}
        stroke={active ? "#525252" : "#2E2E2E"}
        strokeWidth={active ? 1.25 : 1}
      />
      <g
        transform={`translate(${cx - iconSize / 2}, ${cy - iconSize / 2})`}
        style={{ color: active ? "#F5F5F5" : "#A3A3A3" }}
      >
        {children}
      </g>
      {label ? (
        <text
          x={cx}
          y={cy + half + 14}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill={active ? "#F5F5F5" : "#A3A3A3"}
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
  sdkMethod: string;
  pos: [number, number];
  sdkSnippet: string;
  renderIcon: () => React.ReactNode;
}

const ENGINE_SPECS: EngineSpec[] = [
  {
    id: "postgres",
    name: "PostgreSQL",
    shortName: "Postgres",
    summary: "Default 1-click relational database with built-in isolation",
    sdkMethod: "dbmux.postgres.query()",
    pos: [108, 72],
    renderIcon: () => <BiLogoPostgresql size={19} />,
    sdkSnippet: `await dbmux.postgres.query("app_db", "SELECT id, email FROM users LIMIT 25");`,
  },
  {
    id: "mysql",
    name: "MySQL",
    shortName: "MySQL",
    summary: "Fast relational tables, managed or connected to your cluster",
    sdkMethod: "dbmux.mysql.query()",
    pos: [74, 184],
    renderIcon: () => <SiMysql size={19} />,
    sdkSnippet: `await dbmux.mysql.query("orders_db", "SELECT id, total FROM orders LIMIT 50");`,
  },
  {
    id: "sqlite",
    name: "SQLite",
    shortName: "SQLite",
    summary: "Lightweight, sub-millisecond reads for fast edge apps",
    sdkMethod: "dbmux.sqlite.query()",
    pos: [108, 296],
    renderIcon: () => <SiSqlite size={19} />,
    sdkSnippet: `await dbmux.sqlite.query("edge_db", "SELECT key, value FROM settings");`,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    shortName: "MongoDB",
    summary: "Flexible JSON collections with zero connection setup",
    sdkMethod: "dbmux.mongo.find()",
    pos: [532, 72],
    renderIcon: () => <SiMongodb size={19} />,
    sdkSnippet: `await dbmux.mongo.find("app_docs", "events", { status: "active" });`,
  },
  {
    id: "redis",
    name: "Redis",
    shortName: "Redis",
    summary: "Instant key-value cache, sessions, and rate limits",
    sdkMethod: "dbmux.redis.get()",
    pos: [566, 184],
    renderIcon: () => <SiRedis size={19} />,
    sdkSnippet: `await dbmux.redis.get("session:usr_84a2");`,
  },
  {
    id: "vector",
    name: "Vector",
    shortName: "Vector",
    summary: "Semantic search and embeddings alongside your app data",
    sdkMethod: "dbmux.vector.search()",
    pos: [532, 296],
    renderIcon: () => (
      <svg width={19} height={19} viewBox="0 0 24 24" aria-hidden="true">
        <VectorGlyph className="w-full h-full" />
      </svg>
    ),
    sdkSnippet: `await dbmux.vector.search("docs_index", embedding, 10);`,
  },
];

/* ============================================================================
 * 1. HERO ART: PURE FLAT 2D MULTI-ENGINE DATABASE HUB (6 UPRIGHT LOGOS)
 * ============================================================================ */
export function DBMuxManifoldHeroDiagram() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState<DBEngineId>("postgres");
  const [copied, setCopied] = useState(false);

  const active =
    ENGINE_SPECS.find((item) => item.id === selectedId) ?? ENGINE_SPECS[0];

  const spokes = useMemo(() => {
    const cx = 320;
    const cy = 184;
    return ENGINE_SPECS.map((eng) => {
      const [ex, ey] = eng.pos;
      const dx = ex - cx;
      const dy = ey - cy;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;

      const start: [number, number] = [cx + ux * 50, cy + uy * 50];
      const end: [number, number] = [ex - ux * 26, ey - uy * 26];
      const mid: [number, number] = [
        (start[0] + end[0]) * 0.5,
        cy + (ey - cy) * 0.28,
      ];

      return {
        eng,
        ribbon: inkDoubleRibbon([start, mid, end], 5.8, 1.2, [0.3, 0.8], 18),
      };
    });
  }, []);

  const handleCopySnippet = () => {
    navigator.clipboard?.writeText(active.sdkSnippet).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="w-full select-none bg-[#000000]">
      <svg
        viewBox="0 0 640 370"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D DBMux hub connecting Postgres, MySQL, SQLite, MongoDB, Redis, and Vector through one API"
      >
        {/* Subtle 2D Orbit Hairline */}
        <circle
          cx={320}
          cy={184}
          r={136}
          fill="none"
          stroke="#1C1C1C"
          strokeWidth={1}
        />

        {/* 6 Smooth 2D Ink Ribbons */}
        {spokes.map(({ eng, ribbon }) => {
          const isSel = eng.id === selectedId;
          return (
            <g key={`rib-${eng.id}`}>
              <path
                d={ribbon.body}
                fill={isSel ? "#13101B" : "#0A090E"}
                className="arc-node-interactive"
              />
              <path
                d={ribbon.leftStroke}
                fill="none"
                stroke={isSel ? "#8B67F2" : "#241F30"}
                strokeWidth={isSel ? 1.25 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              <path
                d={ribbon.rightStroke}
                fill="none"
                stroke={isSel ? "#7950EE" : "#1E1928"}
                strokeWidth={isSel ? 1.25 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              {isSel && (
                <>
                  {shouldReduceMotion ? (
                    <path
                      d={ribbon.centerLine}
                      fill="none"
                      stroke="#DCD0FC"
                      strokeWidth={1.2}
                      strokeLinecap="round"
                    />
                  ) : (
                    <motion.path
                      key={`beam-${eng.id}`}
                      d={ribbon.centerLine}
                      fill="none"
                      stroke="#DCD0FC"
                      strokeOpacity={0.35}
                      strokeWidth={1.2}
                      strokeLinecap="round"
                      initial={{ pathLength: 0.08 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                    />
                  )}
                  <path
                    d={ribbon.centerLine}
                    className="arc-flow-pulse"
                    stroke="#DCD0FC"
                    strokeWidth={1.85}
                  />
                </>
              )}
              {!isSel && (
                <path
                  d={ribbon.centerLine}
                  className="arc-flow-pulse-soft"
                  stroke="#B99DF7"
                  strokeWidth={1.1}
                />
              )}
            </g>
          );
        })}

        {/* Central Flat 2D Database Hub */}
        <circle
          cx={320}
          cy={184}
          r={50}
          fill="#0A0A0A"
          stroke="#3F3F3F"
          strokeWidth={1.2}
        />
        <circle
          cx={320}
          cy={184}
          r={36}
          fill="#161616"
          stroke="#2E2E2E"
          strokeWidth={1}
        />
        <g transform="translate(309, 164)" style={{ color: "#D4D4D4" }}>
          <Database size={22} strokeWidth={1.8} />
        </g>
        <text
          x={320}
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
              ariaLabel={`Select ${eng.name}`}
            >
              {eng.renderIcon()}
            </FlatNodeBadge>
          );
        })}
      </svg>

      {/* Clean Unboxed Engine Switcher + Single Summary Row */}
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
                className={`pb-3 text-xs font-medium transition-colors cursor-pointer border-b-2 ${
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

        <div
          aria-live="polite"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[#F5F5F5]">{active.name}</span>
            <span className="text-[#404040]">&middot;</span>
            <span className="text-[#A3A3A3]">{active.summary}</span>
          </div>

          <button
            type="button"
            onClick={handleCopySnippet}
            aria-label={`Copy ${active.name} example`}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-[#F5F5F5]" />
                <span className="text-[#F5F5F5]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>{active.sdkMethod}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. PURE FLAT 2D 3-LAYER ISOLATION STACK
 * ============================================================================ */
export function ExplodedDBMuxStack({
  activeLayer,
  onSelectLayer,
  scrollProgress,
}: {
  activeLayer: DBWaferId;
  onSelectLayer: (id: DBWaferId) => void;
  scrollProgress?: MotionValue<number>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const localSmooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const progress = scrollProgress ?? localSmooth;

  const yTop = useTransform(progress, [0, 1], [6, shouldReduceMotion ? 6 : -8]);
  const yBottom = useTransform(progress, [0, 1], [-6, shouldReduceMotion ? -6 : 8]);

  const connectors = useMemo(() => {
    const upper = inkDoubleRibbon(
      [
        [310, 108],
        [310, 128],
        [310, 148],
      ],
      6,
      1.2,
      [0.25, 0.75],
      12,
    );
    const lower = inkDoubleRibbon(
      [
        [310, 212],
        [310, 232],
        [310, 252],
      ],
      6,
      1.2,
      [0.25, 0.75],
      12,
    );
    return { upper, lower };
  }, []);

  const upperActive = activeLayer === "l01" || activeLayer === "l02";
  const lowerActive = activeLayer === "l02" || activeLayer === "l03";

  return (
    <div ref={containerRef} className="w-full select-none bg-[#000000]">
      <svg
        viewBox="0 0 620 356"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D three-layer DBMux stack: One API, Key-separated Sandbox and Prod, and Managed or bring your own DB"
      >
        {/* Vertical Flow Ribbons */}
        <path
          d={connectors.upper.body}
          fill={upperActive ? "#161616" : "#111111"}
        />
        <path
          d={connectors.upper.leftStroke}
          fill="none"
          stroke={upperActive ? "#7950EE" : "#2E2E2E"}
          strokeWidth={upperActive ? 1.2 : 0.9}
          strokeLinecap="round"
        />
        <path
          d={connectors.upper.rightStroke}
          fill="none"
          stroke={upperActive ? "#7950EE" : "#262626"}
          strokeWidth={upperActive ? 1.2 : 0.9}
          strokeLinecap="round"
        />

        <path
          d={connectors.lower.body}
          fill={lowerActive ? "#161616" : "#111111"}
        />
        <path
          d={connectors.lower.leftStroke}
          fill="none"
          stroke={lowerActive ? "#7950EE" : "#2E2E2E"}
          strokeWidth={lowerActive ? 1.2 : 0.9}
          strokeLinecap="round"
        />
        <path
          d={connectors.lower.rightStroke}
          fill="none"
          stroke={lowerActive ? "#7950EE" : "#262626"}
          strokeWidth={lowerActive ? 1.2 : 0.9}
          strokeLinecap="round"
        />

        {/* Layer 01: One API */}
        <motion.g
          style={{ y: yTop, cursor: "pointer" }}
          onClick={() => onSelectLayer("l01")}
          role="button"
          tabIndex={0}
          aria-label="Inspect layer 01: One API"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l01");
            }
          }}
        >
          <rect
            x={44}
            y={30}
            width={532}
            height={78}
            rx={12}
            fill={activeLayer === "l01" ? "#161616" : "#111111"}
            stroke={activeLayer === "l01" ? "#525252" : "#2E2E2E"}
            strokeWidth={activeLayer === "l01" ? 1.25 : 1}
          />
          <FlatNodeBadge
            at={[88, 69]}
            size={38}
            iconSize={18}
            active={activeLayer === "l01"}
          >
            <Plug size={18} strokeWidth={1.8} />
          </FlatNodeBadge>
          <text
            x={124}
            y={64}
            fontSize={14}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            01 · One API
          </text>
          <text
            x={124}
            y={84}
            fontSize={11.5}
            fill="#A3A3A3"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            One pooled connection for browsers, servers, and coding agents
          </text>
        </motion.g>

        {/* Layer 02: Key-separated Sandbox & Prod */}
        <g
          onClick={() => onSelectLayer("l02")}
          role="button"
          tabIndex={0}
          aria-label="Inspect layer 02: Key-separated Sandbox and Prod"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l02");
            }
          }}
          style={{ cursor: "pointer" }}
        >
          <rect
            x={44}
            y={140}
            width={532}
            height={78}
            rx={12}
            fill={activeLayer === "l02" ? "#161616" : "#111111"}
            stroke={activeLayer === "l02" ? "#525252" : "#2E2E2E"}
            strokeWidth={activeLayer === "l02" ? 1.25 : 1}
          />
          <FlatNodeBadge
            at={[88, 179]}
            size={38}
            iconSize={18}
            active={activeLayer === "l02"}
          >
            <ShieldCheck size={18} strokeWidth={1.8} />
          </FlatNodeBadge>
          <text
            x={124}
            y={174}
            fontSize={14}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            02 · Key-separated Sandbox &amp; Prod
          </text>
          <text
            x={124}
            y={194}
            fontSize={11.5}
            fill="#A3A3A3"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Sandbox keys stay in Sandbox DB while Production remains sealed
          </text>
        </g>

        {/* Layer 03: Managed or bring your own DB */}
        <motion.g
          style={{ y: yBottom, cursor: "pointer" }}
          onClick={() => onSelectLayer("l03")}
          role="button"
          tabIndex={0}
          aria-label="Inspect layer 03: Managed or bring your own DB"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelectLayer("l03");
            }
          }}
        >
          <rect
            x={44}
            y={250}
            width={532}
            height={78}
            rx={12}
            fill={activeLayer === "l03" ? "#161616" : "#111111"}
            stroke={activeLayer === "l03" ? "#525252" : "#2E2E2E"}
            strokeWidth={activeLayer === "l03" ? 1.25 : 1}
          />
          <FlatNodeBadge
            at={[88, 289]}
            size={38}
            iconSize={18}
            active={activeLayer === "l03"}
          >
            <Database size={18} strokeWidth={1.8} />
          </FlatNodeBadge>
          <text
            x={124}
            y={284}
            fontSize={14}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            03 · Managed or bring your own DB
          </text>
          <text
            x={124}
            y={304}
            fontSize={11.5}
            fill="#A3A3A3"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            1-click managed Postgres, or connect any external database
          </text>
        </motion.g>
      </svg>
    </div>
  );
}
