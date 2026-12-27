"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  FileArchive,
  FileText,
  FolderLock,
  Image as ImageIcon,
  KeyRound,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Upload,
  Video,
} from "lucide-react";
import {
  f,
  inkDoubleRibbon,
  pt,
  type DoubleStrokeRibbon,
  type Pt,
  type Vec,
} from "@/lib/art/line-art/paths";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export type UploadRouteMode = "direct" | "stream";
export type MediaPadId = "images" | "videos" | "documents" | "private";
export type GuardStateId = "normal" | "oversize" | "quota";

/**
 * Generates a smooth horizontal-tangent cubic S-curve double-stroke ribbon.
 * Avoids degenerate straight diagonals when routing between horizontal ports.
 */
function cubicDoubleRibbon(
  start: Pt,
  end: Pt,
  width = 5.5,
  penWidth = 1.15,
  endGap: readonly [number, number] = [0.3, 0.8],
  steps = 26,
): DoubleStrokeRibbon {
  const dx = end[0] - start[0];
  const c1: Vec = [start[0] + dx * 0.48, start[1]];
  const c2: Vec = [end[0] - dx * 0.48, end[1]];

  const pts: Vec[] = [];
  const tangents: Vec[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    const uu = u * u;
    const tt = t * t;

    pts.push([
      uu * u * start[0] +
        3 * uu * t * c1[0] +
        3 * u * tt * c2[0] +
        tt * t * end[0],
      uu * u * start[1] +
        3 * uu * t * c1[1] +
        3 * u * tt * c2[1] +
        tt * t * end[1],
    ]);

    const tx =
      3 * uu * (c1[0] - start[0]) +
      6 * u * t * (c2[0] - c1[0]) +
      3 * tt * (end[0] - c2[0]);
    const ty =
      3 * uu * (c1[1] - start[1]) +
      6 * u * t * (c2[1] - c1[1]) +
      3 * tt * (end[1] - c2[1]);
    const len = Math.hypot(tx, ty) || 1;
    tangents.push([tx / len, ty / len]);
  }

  const half = (width - penWidth) / 2;
  const side = (sgn: number): Vec[] =>
    pts.map((p, i) => {
      const [nx, ny] = tangents[i];
      return [p[0] - ny * half * sgn, p[1] + nx * half * sgn];
    });

  const left = side(1);
  const right = side(-1);
  const cut = (arr: Vec[], gap: number) =>
    arr.slice(0, Math.max(2, arr.length - Math.round(gap * 2)));

  return {
    body: `M${left.map(pt).join("L")}L${right.slice().reverse().map(pt).join("L")}Z`,
    leftStroke: `M${cut(left, endGap[0]).map(pt).join("L")}`,
    rightStroke: `M${cut(right, endGap[1]).map(pt).join("L")}`,
    centerLine: `M${f(start[0])} ${f(start[1])}C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(end[0])} ${f(end[1])}`,
  };
}

function FlatNodeBadge({
  at,
  size = 48,
  iconSize = 20,
  label,
  hovered = false,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ariaLabel,
  children,
}: {
  at: [number, number];
  size?: number;
  iconSize?: number;
  label?: string;
  hovered?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [cx, cy] = at;
  const half = size / 2;
  const rx = Math.round(size * 0.24);
  const interactive = Boolean(onMouseEnter || onMouseLeave);
  return (
    <g
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      tabIndex={interactive ? 0 : undefined}
      aria-label={ariaLabel ?? label}
      className={interactive ? "cursor-pointer outline-none" : undefined}
    >
      <rect
        x={cx - half}
        y={cy - half}
        width={size}
        height={size}
        rx={rx}
        fill={hovered ? "#1A1A1A" : "#161616"}
        stroke={hovered ? "#7950EE" : "#3F3F3F"}
        strokeWidth={hovered ? 1.35 : 1.2}
        className="transition-colors duration-200"
      />
      <g
        transform={`translate(${cx - iconSize / 2}, ${cy - iconSize / 2})`}
        style={{ color: hovered ? "#7950EE" : "#F5F5F5" }}
        className="transition-colors duration-200"
      >
        {children}
      </g>
      {label ? (
        <text
          x={cx}
          y={cy + half + 15}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill={hovered ? "#F5F5F5" : "#A3A3A3"}
          className="transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

interface MediaPadSpec {
  id: MediaPadId;
  label: string;
  sample: string;
  directNote: string;
  streamNote: string;
  y: number;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}

const MEDIA_PADS: MediaPadSpec[] = [
  {
    id: "images",
    label: "Images",
    sample: "hero-banner.png · 1.8 MB",
    directNote: "Uploads in one fast request with a private URL ready immediately",
    streamNote: "Large RAW and high-res assets stream straight to your vault",
    y: 66,
    Icon: ImageIcon,
  },
  {
    id: "videos",
    label: "Videos",
    sample: "demo-walkthrough.mp4 · 148 MB",
    directNote: "Short clips upload directly with zero extra setup",
    streamNote: "HD videos stream straight in with a short-lived signed upload",
    y: 136,
    Icon: Video,
  },
  {
    id: "documents",
    label: "Documents",
    sample: "invoice-2026.pdf · 420 KB",
    directNote: "PDFs, receipts, and exports save directly into private folders",
    streamNote: "Large document archives stream cleanly without timeouts",
    y: 206,
    Icon: FileText,
  },
  {
    id: "private",
    label: "Private files",
    sample: "user-export.zip · 24 MB",
    directNote: "Zero public links; only signed workspace requests can read files",
    streamNote: "Encrypted streaming upload separated by Sandbox or Prod key",
    y: 276,
    Icon: Lock,
  },
];

/* ============================================================================
 * 1. HERO ART: PURE FLAT 2D MEDIA VAULT & 4 CLICKABLE MEDIA NODES
 * ============================================================================ */
export function BuckStreamDiverterDiagram() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [selectedPad, setSelectedPad] = useState<MediaPadId>("images");
  const [hoveredTarget, setHoveredTarget] = useState<
    "api" | "valve" | "direct" | "stream" | MediaPadId | null
  >(null);
  const [routeMode, setRouteMode] = useState<UploadRouteMode>("direct");

  const activePad =
    MEDIA_PADS.find((pad) => pad.id === selectedPad) ?? MEDIA_PADS[0];
  const isDirect = routeMode === "direct";
  const isIntakeLit =
    hoveredTarget === "api" ||
    hoveredTarget === "valve" ||
    hoveredTarget === "direct" ||
    hoveredTarget === "stream";
  const isValveLit =
    hoveredTarget === "valve" ||
    hoveredTarget === "direct" ||
    hoveredTarget === "stream";

  const ribbons = useMemo(() => {
    // Flush connection from One API badge right edge (x=92) to valve circle left edge (x=176)
    const intake = inkDoubleRibbon(
      [
        [92, 170],
        [134, 170],
        [176, 170],
      ],
      6,
      1.2,
      [0.3, 0.75],
      16,
    );

    const directBranch = cubicDoubleRibbon(
      [258, 152],
      [338, 118],
      6,
      1.25,
      [0.3, 0.75],
      22,
    );

    const streamBranch = cubicDoubleRibbon(
      [258, 188],
      [338, 222],
      6,
      1.25,
      [0.3, 0.75],
      22,
    );

    const padRibbons = MEDIA_PADS.map((pad) => ({
      id: pad.id,
      direct: cubicDoubleRibbon(
        [350, 118],
        [448, pad.y],
        5.5,
        1.15,
        [0.3, 0.8],
        28,
      ),
      stream: cubicDoubleRibbon(
        [350, 222],
        [448, pad.y],
        5.5,
        1.15,
        [0.3, 0.8],
        28,
      ),
    }));

    return { intake, directBranch, streamBranch, padRibbons };
  }, []);

  return (
    <div className="w-full select-none bg-[#000000] space-y-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#1C1C1C]">
        <div
          role="tablist"
          aria-label="Upload mode"
          className="flex items-center gap-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isDirect}
            onClick={() => setRouteMode("direct")}
            onMouseEnter={() => setHoveredTarget("direct")}
            onMouseLeave={() =>
              setHoveredTarget((curr) => (curr === "direct" ? null : curr))
            }
            className={`pb-3 text-xs font-medium transition-colors duration-200 cursor-pointer border-b-2 ${
              isDirect
                ? "border-[#7950EE] text-[#F5F5F5]"
                : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
            }`}
          >
            Small file (direct)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isDirect}
            onClick={() => setRouteMode("stream")}
            onMouseEnter={() => setHoveredTarget("stream")}
            onMouseLeave={() =>
              setHoveredTarget((curr) => (curr === "stream" ? null : curr))
            }
            className={`pb-3 text-xs font-medium transition-colors duration-200 cursor-pointer border-b-2 ${
              !isDirect
                ? "border-[#7950EE] text-[#F5F5F5]"
                : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
            }`}
          >
            Large video (stream)
          </button>
        </div>

        <span className="pb-3 text-xs font-mono text-[#737373]">
          {isDirect ? "<= 5 MB · Direct" : "> 5 MB · Signed stream"}
        </span>
      </div>

      {/* Crisp Flat 2D Vector Diagram */}
      <svg
        viewBox="0 0 640 344"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D storage diagram routing small direct uploads and large streaming videos through a private key boundary into Images, Videos, Documents, and Private files"
      >
        {/* Intake Ribbon */}
        <path d={ribbons.intake.body} fill="#161616" />
        <path
          d={ribbons.intake.leftStroke}
          fill="none"
          stroke={isIntakeLit ? "#7950EE" : "#3F3F3F"}
          strokeWidth={isIntakeLit ? 1.35 : 1.15}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.intake.rightStroke}
          fill="none"
          stroke={isIntakeLit ? "#7950EE" : "#333333"}
          strokeWidth={isIntakeLit ? 1.35 : 1.15}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Direct vs Stream Branch Ribbons */}
        {(
          [
            { id: "direct", active: isDirect, rib: ribbons.directBranch },
            { id: "stream", active: !isDirect, rib: ribbons.streamBranch },
          ] as const
        ).map((branch) => {
          const isBranchHovered =
            hoveredTarget === branch.id ||
            (hoveredTarget === "valve" && branch.active);
          const isLit = branch.active || isBranchHovered;
          return (
            <motion.g
              key={branch.id}
              initial={false}
              animate={{ opacity: isLit ? 1 : 0.35 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.25, ease: SMOOTH_EASE }
              }
              onClick={() => setRouteMode(branch.id)}
              onMouseEnter={() => setHoveredTarget(branch.id)}
              onMouseLeave={() =>
                setHoveredTarget((curr) => (curr === branch.id ? null : curr))
              }
              className="cursor-pointer"
            >
              <path
                d={branch.rib.body}
                fill={isLit ? "#161616" : "#111111"}
                className="transition-colors duration-200"
              />
              <path
                d={branch.rib.leftStroke}
                fill="none"
                stroke={isLit ? "#7950EE" : "#2E2E2E"}
                strokeWidth={isBranchHovered ? 1.4 : isLit ? 1.25 : 0.9}
                strokeLinecap="round"
                className="transition-colors duration-200"
              />
              <path
                d={branch.rib.rightStroke}
                fill="none"
                stroke={isLit ? "#7950EE" : "#262626"}
                strokeWidth={isBranchHovered ? 1.4 : isLit ? 1.25 : 0.9}
                strokeLinecap="round"
                className="transition-colors duration-200"
              />
            </motion.g>
          );
        })}

        {/* Both Direct (<= 5 MB) and Stream (> 5 MB) Fan-Out Rails for smooth cross-fade */}
        {(["direct", "stream"] as const).map((mode) => {
          const isModeActive = mode === routeMode;
          return (
            <motion.g
              key={`fanout-${mode}`}
              initial={false}
              animate={{ opacity: isModeActive ? 1 : 0.2 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.35, ease: SMOOTH_EASE }
              }
            >
              {ribbons.padRibbons.map((item) => {
                const isSel = isModeActive && item.id === selectedPad;
                const isHov = isModeActive && item.id === hoveredTarget;
                const isLit = isSel || isHov;
                const rib = mode === "direct" ? item.direct : item.stream;
                return (
                  <g key={`out-${mode}-${item.id}`}>
                    <path
                      d={rib.body}
                      fill={isLit ? "#161616" : "#111111"}
                      className="transition-colors duration-200"
                    />
                    <path
                      d={rib.leftStroke}
                      fill="none"
                      stroke={isLit ? "#7950EE" : "#262626"}
                      strokeWidth={isLit ? 1.25 : 0.9}
                      strokeLinecap="round"
                      className="transition-colors duration-200"
                    />
                    <path
                      d={rib.rightStroke}
                      fill="none"
                      stroke={isLit ? "#7950EE" : "#1F1F1F"}
                      strokeWidth={isLit ? 1.25 : 0.9}
                      strokeLinecap="round"
                      className="transition-colors duration-200"
                    />
                    {isSel &&
                      (shouldReduceMotion ? (
                        <path
                          d={rib.centerLine}
                          fill="none"
                          stroke="#F5F5F5"
                          strokeWidth={1.2}
                          strokeLinecap="round"
                        />
                      ) : (
                        <motion.path
                          key={`trace-${item.id}-${routeMode}`}
                          d={rib.centerLine}
                          fill="none"
                          stroke="#A3A3A3"
                          strokeOpacity={0.55}
                          strokeWidth={1.15}
                          strokeLinecap="round"
                          initial={{ pathLength: 0.08 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                        />
                      ))}
                  </g>
                );
              })}
            </motion.g>
          );
        })}

        {/* Left Node: Upload API */}
        <FlatNodeBadge
          at={[68, 170]}
          size={48}
          iconSize={20}
          label="One API"
          hovered={hoveredTarget === "api"}
          onMouseEnter={() => setHoveredTarget("api")}
          onMouseLeave={() =>
            setHoveredTarget((curr) => (curr === "api" ? null : curr))
          }
          onFocus={() => setHoveredTarget("api")}
          onBlur={() =>
            setHoveredTarget((curr) => (curr === "api" ? null : curr))
          }
        >
          <Upload size={20} strokeWidth={1.8} />
        </FlatNodeBadge>

        {/* Center-Left: 2D Route Valve Circle with True (0, 0) Pivot */}
        <g
          onClick={() => setRouteMode(isDirect ? "stream" : "direct")}
          onMouseEnter={() => setHoveredTarget("valve")}
          onMouseLeave={() =>
            setHoveredTarget((curr) => (curr === "valve" ? null : curr))
          }
          onFocus={() => setHoveredTarget("valve")}
          onBlur={() =>
            setHoveredTarget((curr) => (curr === "valve" ? null : curr))
          }
          role="button"
          tabIndex={0}
          aria-label={`Switch upload mode from ${isDirect ? "Direct" : "Stream"}`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setRouteMode(isDirect ? "stream" : "direct");
            }
          }}
          className="cursor-pointer outline-none"
        >
          <circle
            cx={218}
            cy={170}
            r={42}
            fill="#080808"
            stroke={isValveLit ? "#7950EE" : "#262626"}
            strokeWidth={isValveLit ? 1.4 : 1.2}
            className="transition-colors duration-200"
          />
          <circle
            cx={218}
            cy={170}
            r={18}
            fill="#111111"
            stroke={isValveLit ? "#7950EE" : "#262626"}
            strokeWidth={1}
            className="transition-colors duration-200"
          />
          <g transform="translate(218 170)">
            <motion.g
              initial={false}
              animate={{ rotate: isDirect ? -26 : 26 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 220, damping: 24 }
              }
            >
              <line
                x1={0}
                y1={0}
                x2={34}
                y2={0}
                stroke="#F5F5F5"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </motion.g>
          </g>
          <circle
            cx={218}
            cy={170}
            r={3.5}
            fill="#080808"
            stroke="#F5F5F5"
            strokeWidth={1.5}
          />
          <text
            x={218}
            y={230}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={500}
            fill={isValveLit ? "#F5F5F5" : "#A3A3A3"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            {isDirect ? "Direct" : "Stream"}
          </text>
        </g>

        {/* Center-Right: Private Key Wall */}
        <rect
          x={338}
          y={44}
          width={12}
          height={252}
          rx={6}
          fill="#111111"
          stroke="#262626"
          strokeWidth={1.1}
        />
        <rect
          x={342.5}
          y={110}
          width={3}
          height={16}
          rx={1}
          fill={isDirect || hoveredTarget === "direct" ? "#7950EE" : "#2E2E2E"}
          className="transition-colors duration-200"
        />
        <rect
          x={342.5}
          y={214}
          width={3}
          height={16}
          rx={1}
          fill={!isDirect || hoveredTarget === "stream" ? "#7950EE" : "#2E2E2E"}
          className="transition-colors duration-200"
        />
        <text
          x={344}
          y={316}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill="#A3A3A3"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Key wall
        </text>

        {/* Right Column: 4 Clickable Flat 2D Media Nodes with Hover & #7950EE Active State */}
        {MEDIA_PADS.map((pad) => {
          const isSel = pad.id === selectedPad;
          const isHov = pad.id === hoveredTarget;
          const isLit = isSel || isHov;
          const Icon = pad.Icon;
          return (
            <g
              key={pad.id}
              onClick={() => setSelectedPad(pad.id)}
              onMouseEnter={() => setHoveredTarget(pad.id)}
              onMouseLeave={() =>
                setHoveredTarget((curr) => (curr === pad.id ? null : curr))
              }
              onFocus={() => setHoveredTarget(pad.id)}
              onBlur={() =>
                setHoveredTarget((curr) => (curr === pad.id ? null : curr))
              }
              role="button"
              tabIndex={0}
              aria-pressed={isSel}
              aria-label={`Inspect ${pad.label}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedPad(pad.id);
                }
              }}
              className="outline-none cursor-pointer"
            >
              <rect
                x={448}
                y={pad.y - 24}
                width={176}
                height={48}
                rx={10}
                fill={isLit ? "#141414" : "#0A0A0A"}
                stroke={isLit ? "#7950EE" : "#262626"}
                strokeWidth={isLit ? 1.35 : 1}
                className="transition-colors duration-200"
              />
              {isSel && (
                <rect
                  x={448}
                  y={pad.y - 11}
                  width={3}
                  height={22}
                  rx={1.5}
                  fill="#7950EE"
                />
              )}
              <g
                transform={`translate(466, ${pad.y - 9})`}
                style={{
                  color: isLit ? "#7950EE" : "#A3A3A3",
                }}
                className="transition-colors duration-200"
              >
                <Icon size={18} strokeWidth={1.8} />
              </g>
              <text
                x={496}
                y={pad.y + 4}
                fontSize={12.5}
                fontWeight={500}
                fill={isLit ? "#F5F5F5" : "#A3A3A3"}
                className="transition-colors duration-200"
                style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
              >
                {pad.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Single Clean Readout Line */}
      <div
        aria-live="polite"
        className="pt-3 border-t border-[#1C1C1C] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-[#F5F5F5]">{activePad.label}</span>
          <span className="text-[#404040]">&middot;</span>
          <span className="text-[#A3A3A3]">
            {isDirect ? activePad.directNote : activePad.streamNote}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#737373] shrink-0">
          {activePad.sample}
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. PURE FLAT 2D KEY-SEPARATED CHAMBERS & SIZE GUARD
 * ============================================================================ */
export function BuckStreamQuotaCutawayDiagram({
  scenario,
}: {
  scenario: GuardStateId;
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [hoveredNode, setHoveredNode] = useState<
    "chip" | "guard" | "sandbox" | "prod" | null
  >(null);
  const isNormal = scenario === "normal";
  const isOversize = scenario === "oversize";
  const isQuota = scenario === "quota";
  const isIncomingLit = hoveredNode === "chip" || hoveredNode === "guard";
  const isSandboxLit = hoveredNode === "sandbox" || hoveredNode === "guard";
  const isProdLit = hoveredNode === "prod" || hoveredNode === "guard";

  const ribbons = useMemo(() => {
    const incoming = inkDoubleRibbon(
      [
        [162, 160],
        [177, 160],
        [192, 160],
      ],
      6,
      1.2,
      [0.3, 0.75],
      14,
    );
    // Midpoints at t=0.5 cross the Key Separation Divider at x=348, y=119 and y=201
    const toSandbox = cubicDoubleRibbon(
      [304, 142],
      [392, 96],
      5.8,
      1.15,
      [0.3, 0.8],
      24,
    );
    const toProd = cubicDoubleRibbon(
      [304, 178],
      [392, 224],
      5.8,
      1.15,
      [0.3, 0.8],
      24,
    );
    return { incoming, toSandbox, toProd };
  }, []);

  const gateStroke = isNormal ? "#3F3F3F" : "#E57373";
  const gateTitle = isNormal
    ? "Allowed"
    : isOversize
      ? "Blocked"
      : "Quota cap";

  const requestChipText = isNormal
    ? "POST /upload · 4.2 MB"
    : isOversize
      ? "413 Blocked · 68 MB"
      : "402 Quota full";

  const requestChipSub = isNormal
    ? "prod_key · verified"
    : isOversize
      ? "exceeds 50 MB limit"
      : "10.0 / 10 GB reached";

  const prodUsageLabel = isQuota ? "10.0 / 10 GB" : "5.4 / 10 GB";
  const prodScaleX = isQuota ? 1 : 0.54;

  return (
    <div className="w-full select-none bg-[#000000]">
      <svg
        viewBox="0 0 640 320"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D diagram showing incoming request, Size guard stopping oversize or over-quota uploads, pass-through ports on the key divider, and Sandbox vs Production folder quotas"
      >
        <defs>
          <clipPath id="bs-sandbox-bar-clip">
            <rect x={412} y={120} width={196} height={8} rx={4} />
          </clipPath>
          <clipPath id="bs-prod-bar-clip">
            <rect x={412} y={248} width={196} height={8} rx={4} />
          </clipPath>
        </defs>

        {/* Key Separation Divider (drawn beneath ribbons so bulkhead ports frame the crossings) */}
        <rect
          x={343}
          y={44}
          width={10}
          height={232}
          rx={5}
          fill="#111111"
          stroke="#2E2E2E"
          strokeWidth={1.1}
        />
        <text
          x={348}
          y={296}
          textAnchor="middle"
          fontSize={10}
          fontWeight={500}
          fill="#737373"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Key wall
        </text>

        {/* Incoming Upload Ribbon */}
        <path d={ribbons.incoming.body} fill="#161616" />
        <path
          d={ribbons.incoming.leftStroke}
          fill="none"
          stroke={isIncomingLit ? "#7950EE" : isOversize ? "#E57373" : "#3F3F3F"}
          strokeWidth={isIncomingLit ? 1.35 : 1.15}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.incoming.rightStroke}
          fill="none"
          stroke={isIncomingLit ? "#7950EE" : isOversize ? "#E57373" : "#333333"}
          strokeWidth={isIncomingLit ? 1.35 : 1.15}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Gate -> Sandbox Ribbon */}
        <path
          d={ribbons.toSandbox.body}
          fill={isSandboxLit || isNormal ? "#161616" : "#111111"}
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toSandbox.leftStroke}
          fill="none"
          stroke={isSandboxLit ? "#7950EE" : isNormal ? "#3F3F3F" : "#262626"}
          strokeWidth={isSandboxLit ? 1.35 : isNormal ? 1.1 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toSandbox.rightStroke}
          fill="none"
          stroke={isSandboxLit ? "#7950EE" : isNormal ? "#333333" : "#1F1F1F"}
          strokeWidth={isSandboxLit ? 1.35 : isNormal ? 1.1 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Gate -> Production Ribbon */}
        <path
          d={ribbons.toProd.body}
          fill={isProdLit || isNormal || isQuota ? "#161616" : "#111111"}
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toProd.leftStroke}
          fill="none"
          stroke={
            isProdLit
              ? "#7950EE"
              : isQuota
                ? "#E57373"
                : isNormal
                  ? "#525252"
                  : "#262626"
          }
          strokeWidth={isProdLit ? 1.35 : isNormal || isQuota ? 1.15 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toProd.rightStroke}
          fill="none"
          stroke={
            isProdLit
              ? "#7950EE"
              : isQuota
                ? "#E57373"
                : isNormal
                  ? "#3F3F3F"
                  : "#1F1F1F"
          }
          strokeWidth={isProdLit ? 1.35 : isNormal || isQuota ? 1.15 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        {isNormal &&
          (shouldReduceMotion ? (
            <path
              d={ribbons.toProd.centerLine}
              fill="none"
              stroke="#F5F5F5"
              strokeWidth={1.2}
              strokeLinecap="round"
            />
          ) : (
            <motion.path
              key={`guard-flow-${scenario}`}
              d={ribbons.toProd.centerLine}
              fill="none"
              stroke="#F5F5F5"
              strokeWidth={1.2}
              strokeLinecap="round"
              initial={{ pathLength: 0.05 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
            />
          ))}

        {/* Clean Pass-Through Port Markers on Key Separation Divider */}
        <g>
          {/* Sandbox pass-through port at (348, 119) */}
          <rect
            x={340}
            y={111}
            width={16}
            height={16}
            rx={4}
            fill="#080808"
            stroke={isSandboxLit ? "#7950EE" : isNormal ? "#3F3F3F" : "#262626"}
            strokeWidth={1.1}
            className="transition-colors duration-200"
          />
          <rect
            x={344}
            y={118}
            width={8}
            height={2}
            rx={1}
            fill={isSandboxLit ? "#7950EE" : "#3F3F3F"}
            className="transition-colors duration-200"
          />

          {/* Production pass-through port at (348, 201) */}
          <rect
            x={340}
            y={193}
            width={16}
            height={16}
            rx={4}
            fill="#080808"
            stroke={
              isProdLit
                ? "#7950EE"
                : isQuota
                  ? "#E57373"
                  : isNormal
                    ? "#525252"
                    : "#262626"
            }
            strokeWidth={1.1}
            className="transition-colors duration-200"
          />
          <rect
            x={344}
            y={200}
            width={8}
            height={2}
            rx={1}
            fill={
              isProdLit
                ? "#7950EE"
                : isQuota
                  ? "#E57373"
                  : "#3F3F3F"
            }
            className="transition-colors duration-200"
          />
        </g>

        {/* Left Quadrant Anchor: Compact Incoming Request Chip */}
        <g
          onMouseEnter={() => setHoveredNode("chip")}
          onMouseLeave={() =>
            setHoveredNode((curr) => (curr === "chip" ? null : curr))
          }
          onFocus={() => setHoveredNode("chip")}
          onBlur={() =>
            setHoveredNode((curr) => (curr === "chip" ? null : curr))
          }
          tabIndex={0}
          aria-label="Incoming upload request"
          className="cursor-pointer outline-none"
        >
          <rect
            x={8}
            y={134}
            width={154}
            height={52}
            rx={10}
            fill={hoveredNode === "chip" ? "#101010" : "#080808"}
            stroke={
              hoveredNode === "chip"
                ? "#7950EE"
                : isNormal
                  ? "#262626"
                  : "#E57373"
            }
            strokeWidth={hoveredNode === "chip" ? 1.35 : 1.15}
            className="transition-colors duration-200"
          />
          <text
            x={20}
            y={156}
            fontSize={9.5}
            fontWeight={500}
            fill={isNormal ? "#F5F5F5" : "#E57373"}
            style={{
              fontFamily:
                "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
            }}
          >
            {requestChipText}
          </text>
          <text
            x={20}
            y={173}
            fontSize={9.5}
            fill="#737373"
            style={{
              fontFamily:
                "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
            }}
          >
            {requestChipSub}
          </text>
        </g>

        {/* Size Guard Gate Card */}
        <g
          onMouseEnter={() => setHoveredNode("guard")}
          onMouseLeave={() =>
            setHoveredNode((curr) => (curr === "guard" ? null : curr))
          }
          onFocus={() => setHoveredNode("guard")}
          onBlur={() =>
            setHoveredNode((curr) => (curr === "guard" ? null : curr))
          }
          tabIndex={0}
          aria-label="Size guard"
          className="cursor-pointer outline-none"
        >
          <rect
            x={192}
            y={104}
            width={112}
            height={112}
            rx={12}
            fill={hoveredNode === "guard" ? "#151515" : "#111111"}
            stroke={hoveredNode === "guard" ? "#7950EE" : gateStroke}
            strokeWidth={hoveredNode === "guard" ? 1.4 : 1.2}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(237, 124)"
            style={{ color: isNormal ? "#6EE7B7" : "#E57373" }}
          >
            {isNormal ? (
              <CheckCircle2 size={22} strokeWidth={1.8} />
            ) : (
              <ShieldAlert size={22} strokeWidth={1.8} />
            )}
          </g>
          <text
            x={248}
            y={170}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Size guard
          </text>
          <text
            x={248}
            y={192}
            textAnchor="middle"
            fontSize={11}
            fontWeight={500}
            fill={isNormal ? "#6EE7B7" : "#E57373"}
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            {gateTitle}
          </text>
        </g>

        {/* Chamber 1: Sandbox folder */}
        <g
          onMouseEnter={() => setHoveredNode("sandbox")}
          onMouseLeave={() =>
            setHoveredNode((curr) => (curr === "sandbox" ? null : curr))
          }
          onFocus={() => setHoveredNode("sandbox")}
          onBlur={() =>
            setHoveredNode((curr) => (curr === "sandbox" ? null : curr))
          }
          tabIndex={0}
          aria-label="Sandbox folder"
          className="cursor-pointer outline-none"
        >
          <rect
            x={392}
            y={44}
            width={236}
            height={104}
            rx={12}
            fill={hoveredNode === "sandbox" ? "#111111" : "#0A0A0A"}
            stroke={hoveredNode === "sandbox" ? "#7950EE" : "#262626"}
            strokeWidth={hoveredNode === "sandbox" ? 1.35 : 1.1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(412, 66)"
            style={{
              color: hoveredNode === "sandbox" ? "#7950EE" : "#A3A3A3",
            }}
            className="transition-colors duration-200"
          >
            <KeyRound size={18} strokeWidth={1.8} />
          </g>
          <text
            x={438}
            y={79}
            fontSize={13}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Sandbox folder
          </text>
          <text
            x={412}
            y={104}
            fontSize={11}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Sandbox key only
          </text>
          <text
            x={608}
            y={104}
            textAnchor="end"
            fontSize={10.5}
            fill="#A3A3A3"
            style={{
              fontFamily:
                "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
            }}
          >
            3.2 / 10 GB
          </text>
          <rect x={412} y={120} width={196} height={8} rx={4} fill="#1C1C1C" />
          <g clipPath="url(#bs-sandbox-bar-clip)">
            <motion.rect
              x={412}
              y={120}
              width={196}
              height={8}
              fill={hoveredNode === "sandbox" ? "#7950EE" : "#525252"}
              className="transition-colors duration-200"
              style={{
                transformBox: "fill-box",
                transformOrigin: "left center",
              }}
              initial={false}
              animate={{ scaleX: 0.32 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: SMOOTH_EASE }
              }
            />
          </g>
        </g>

        {/* Chamber 2: Production folder */}
        <g
          onMouseEnter={() => setHoveredNode("prod")}
          onMouseLeave={() =>
            setHoveredNode((curr) => (curr === "prod" ? null : curr))
          }
          onFocus={() => setHoveredNode("prod")}
          onBlur={() =>
            setHoveredNode((curr) => (curr === "prod" ? null : curr))
          }
          tabIndex={0}
          aria-label="Production folder"
          className="cursor-pointer outline-none"
        >
          <rect
            x={392}
            y={172}
            width={236}
            height={104}
            rx={12}
            fill={hoveredNode === "prod" || isNormal ? "#111111" : "#0A0A0A"}
            stroke={
              hoveredNode === "prod"
                ? "#7950EE"
                : isQuota
                  ? "#E57373"
                  : isNormal
                    ? "#3F3F3F"
                    : "#262626"
            }
            strokeWidth={hoveredNode === "prod" ? 1.35 : 1.2}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(412, 194)"
            style={{
              color:
                hoveredNode === "prod"
                  ? "#7950EE"
                  : isQuota
                    ? "#E57373"
                    : "#D4D4D4",
            }}
            className="transition-colors duration-200"
          >
            <ShieldCheck size={18} strokeWidth={1.8} />
          </g>
          <text
            x={438}
            y={207}
            fontSize={13}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Production folder
          </text>
          <text
            x={412}
            y={232}
            fontSize={11}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Anon and admin keys
          </text>
          <text
            x={608}
            y={232}
            textAnchor="end"
            fontSize={10.5}
            fill={isQuota ? "#E57373" : "#A3A3A3"}
            style={{
              fontFamily:
                "var(--font-mono, ui-monospace, SFMono-Regular, monospace)",
            }}
          >
            {prodUsageLabel}
          </text>
          <rect x={412} y={248} width={196} height={8} rx={4} fill="#1C1C1C" />
          <g clipPath="url(#bs-prod-bar-clip)">
            <motion.rect
              x={412}
              y={248}
              width={196}
              height={8}
              fill={
                hoveredNode === "prod"
                  ? "#7950EE"
                  : isQuota
                    ? "#E57373"
                    : isNormal
                      ? "#7950EE"
                      : "#525252"
              }
              className="transition-colors duration-200"
              style={{
                transformBox: "fill-box",
                transformOrigin: "left center",
              }}
              initial={false}
              animate={{ scaleX: prodScaleX }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.45, ease: SMOOTH_EASE }
              }
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 3. VAULT FILE BROWSER + LIVE BUCKSTREAM SDK SNIPPET (2-COLUMN SPLIT)
 * ============================================================================ */
type VaultFileKind = "image" | "video" | "doc" | "archive" | "private";

interface VaultFileRow {
  name: string;
  folder: string;
  size: string;
  method: "Direct" | "Stream";
  updated: string;
  kind: VaultFileKind;
}

const FOLDER_FILES: Record<"sandbox" | "prod", VaultFileRow[]> = {
  sandbox: [
    {
      name: "staging-hero-v2.png",
      folder: "sandbox/media/",
      size: "1.8 MB",
      method: "Direct",
      updated: "2m ago",
      kind: "image",
    },
    {
      name: "onboarding-clip.mp4",
      folder: "sandbox/videos/",
      size: "64 MB",
      method: "Stream",
      updated: "11m ago",
      kind: "video",
    },
    {
      name: "test-receipt-041.pdf",
      folder: "sandbox/docs/",
      size: "310 KB",
      method: "Direct",
      updated: "28m ago",
      kind: "doc",
    },
    {
      name: "seed-snapshot.tar.gz",
      folder: "sandbox/exports/",
      size: "18.4 MB",
      method: "Stream",
      updated: "1h ago",
      kind: "archive",
    },
  ],
  prod: [
    {
      name: "brand-og-2026.webp",
      folder: "prod/assets/",
      size: "412 KB",
      method: "Direct",
      updated: "14m ago",
      kind: "image",
    },
    {
      name: "product-keynote-4k.mp4",
      folder: "prod/videos/",
      size: "248 MB",
      method: "Stream",
      updated: "3h ago",
      kind: "video",
    },
    {
      name: "q1-statement-8841.pdf",
      folder: "prod/billing/",
      size: "680 KB",
      method: "Direct",
      updated: "Yesterday",
      kind: "doc",
    },
    {
      name: "customer-gdpr-dump.zip",
      folder: "prod/private/",
      size: "42.6 MB",
      method: "Stream",
      updated: "3d ago",
      kind: "private",
    },
  ],
};

function VaultFileIcon({
  kind,
  active,
}: {
  kind: VaultFileKind;
  active: boolean;
}) {
  const cls = `size-3.5 shrink-0 ${active ? "text-[#7950EE]" : "text-[#737373]"}`;
  switch (kind) {
    case "image":
      return <ImageIcon className={cls} strokeWidth={1.8} />;
    case "video":
      return <Video className={cls} strokeWidth={1.8} />;
    case "doc":
      return <FileText className={cls} strokeWidth={1.8} />;
    case "archive":
      return <FileArchive className={cls} strokeWidth={1.8} />;
    case "private":
      return <Lock className={cls} strokeWidth={1.8} />;
  }
}

export function BuckStreamVaultShowcase() {
  const [scope, setScope] = useState<"sandbox" | "prod">("sandbox");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snippetOp, setSnippetOp] = useState<"upload" | "download">("upload");

  const rows = FOLDER_FILES[scope];
  const selectedFile = rows[selectedIndex] ?? rows[0];
  const fullPath = `${selectedFile.folder}${selectedFile.name}`;
  const keyEnv =
    scope === "sandbox" ? "ARCOPS_SANDBOX_KEY" : "ARCOPS_PROD_KEY";
  const isStream = selectedFile.method === "Stream";

  const codeLines =
    snippetOp === "upload"
      ? [
          `const key = process.env.${keyEnv};`,
          `const res = await arcops.storage.upload({`,
          `  path: "${fullPath}",`,
          `  body: ${isStream ? "fileStream" : "fileBytes"}, // ${selectedFile.size}`,
          `  mode: "${isStream ? "stream" : "direct"}",`,
          `});`,
        ]
      : [
          `const key = process.env.${keyEnv};`,
          `const bytes = await arcops.storage.downloadBytes({`,
          `  path: "${fullPath}",`,
          `  signedTtlSeconds: 60,`,
          `});`,
          `// Private signed read · zero public bucket URLs`,
        ];

  const handleScopeChange = (nextScope: "sandbox" | "prod") => {
    setScope(nextScope);
    setSelectedIndex(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#000000]">
      {/* Left: Vault File Browser */}
      <div className="lg:col-span-7">
        {/* Frameless Folder Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#1C1C1C]">
          <div
            role="tablist"
            aria-label="Storage folder scope"
            className="flex items-center gap-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={scope === "sandbox"}
              onClick={() => handleScopeChange("sandbox")}
              className={`pb-3 text-sm font-medium transition-colors cursor-pointer border-b-2 ${
                scope === "sandbox"
                  ? "border-[#7950EE] text-[#F5F5F5]"
                  : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
              }`}
            >
              Sandbox folder
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === "prod"}
              onClick={() => handleScopeChange("prod")}
              className={`pb-3 text-sm font-medium transition-colors cursor-pointer border-b-2 ${
                scope === "prod"
                  ? "border-[#7950EE] text-[#F5F5F5]"
                  : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
              }`}
            >
              Production folder
            </button>
          </div>

          <div className="pb-3 inline-flex items-center gap-2 text-xs text-[#737373]">
            <FolderLock className="size-3.5 text-[#A3A3A3]" />
            <span>
              {scope === "sandbox"
                ? "Accessible only with Sandbox key"
                : "Protected by Production keys · Private"}
            </span>
          </div>
        </div>

        {/* Selectable File Table */}
        <div className="overflow-x-auto border-b border-[#1C1C1C]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#1C1C1C] text-[#737373] font-mono">
                <th className="py-3 pl-3 pr-4 font-medium">File</th>
                <th className="py-3 pr-4 font-medium">Size</th>
                <th className="py-3 pr-4 font-medium">Upload</th>
                <th className="py-3 pr-3 font-medium text-right">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C1C]">
              {rows.map((file, idx) => {
                const isSel = idx === selectedIndex;
                return (
                  <tr
                    key={`${scope}-${file.name}`}
                    role="button"
                    tabIndex={0}
                    aria-selected={isSel}
                    onClick={() => setSelectedIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedIndex(idx);
                      }
                    }}
                    className={`cursor-pointer transition-colors outline-none focus-visible:bg-[#111111] ${
                      isSel
                        ? "bg-[#0E0E0E] text-[#F5F5F5]"
                        : "text-[#A3A3A3] hover:bg-[#0A0A0A]"
                    }`}
                  >
                    <td
                      className={`py-3.5 pl-3 pr-4 font-mono border-l-2 ${
                        isSel ? "border-[#7950EE]" : "border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <VaultFileIcon kind={file.kind} active={isSel} />
                        <div className="min-w-0">
                          <div
                            className={`font-medium truncate ${
                              isSel ? "text-[#F5F5F5]" : "text-[#D4D4D4]"
                            }`}
                          >
                            {file.name}
                          </div>
                          <div className="text-[11px] text-[#737373] truncate">
                            {file.folder}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-[#A3A3A3] whitespace-nowrap">
                      {file.size}
                    </td>
                    <td className="py-3.5 pr-4 font-mono whitespace-nowrap">
                      <span
                        className={
                          isSel ? "text-[#F5F5F5]" : "text-[#A3A3A3]"
                        }
                      >
                        {file.method}
                      </span>
                    </td>
                    <td className="py-3.5 pr-3 font-mono text-[#737373] text-right whitespace-nowrap">
                      {file.updated}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Live 6-Line BuckStream SDK / Signed-URL Snippet */}
      <div className="lg:col-span-5 rounded-xl bg-[#080808] border border-[#1C1C1C] overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#1C1C1C] bg-[#0B0B0B]">
          <span className="text-xs font-mono text-[#A3A3A3] truncate">
            buckstream · {scope}
          </span>

          <div
            role="tablist"
            aria-label="SDK operation"
            className="flex items-center gap-3 text-[11px] font-mono shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={snippetOp === "upload"}
              onClick={() => setSnippetOp("upload")}
              className={`cursor-pointer transition-colors ${
                snippetOp === "upload"
                  ? "text-[#F5F5F5] underline decoration-[#7950EE] underline-offset-4"
                  : "text-[#737373] hover:text-[#A3A3A3]"
              }`}
            >
              upload
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={snippetOp === "download"}
              onClick={() => setSnippetOp("download")}
              className={`cursor-pointer transition-colors ${
                snippetOp === "download"
                  ? "text-[#F5F5F5] underline decoration-[#7950EE] underline-offset-4"
                  : "text-[#737373] hover:text-[#A3A3A3]"
              }`}
            >
              downloadBytes
            </button>
          </div>
        </div>

        <pre className="p-4 overflow-x-auto text-[12px] leading-[1.65] font-mono text-[#D4D4D4]">
          <code>
            {codeLines.map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="select-none text-[#404040] w-3 text-right shrink-0">
                  {i + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}
          </code>
        </pre>

        <div className="px-4 py-2.5 border-t border-[#1C1C1C] flex items-center justify-between gap-2 text-[11px] font-mono text-[#737373]">
          <span className="truncate">{fullPath}</span>
          <span className="shrink-0 text-[#A3A3A3]">
            {isStream ? "Signed multipart" : "Direct put"}
          </span>
        </div>
      </div>
    </div>
  );
}
