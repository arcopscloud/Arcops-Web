"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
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
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export type UploadRouteMode = "direct" | "stream";
export type MediaPadId = "images" | "videos" | "documents" | "private";
export type GuardStateId = "normal" | "oversize" | "quota";

function FlatNodeBadge({
  at,
  size = 48,
  iconSize = 20,
  label,
  children,
}: {
  at: [number, number];
  size?: number;
  iconSize?: number;
  label?: string;
  children: React.ReactNode;
}) {
  const [cx, cy] = at;
  const half = size / 2;
  const rx = Math.round(size * 0.24);
  return (
    <g>
      <rect
        x={cx - half}
        y={cy - half}
        width={size}
        height={size}
        rx={rx}
        fill="#161616"
        stroke="#3F3F3F"
        strokeWidth={1.2}
      />
      <g
        transform={`translate(${cx - iconSize / 2}, ${cy - iconSize / 2})`}
        style={{ color: "#F5F5F5" }}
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
          fill="#A3A3A3"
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
  const [routeMode, setRouteMode] = useState<UploadRouteMode>("direct");

  const activePad =
    MEDIA_PADS.find((pad) => pad.id === selectedPad) ?? MEDIA_PADS[0];
  const isDirect = routeMode === "direct";

  const ribbons = useMemo(() => {
    const intake = inkDoubleRibbon(
      [
        [96, 170],
        [136, 170],
        [176, 170],
      ],
      6,
      1.2,
      [0.3, 0.75],
      16,
    );

    const directBranch = inkDoubleRibbon(
      [
        [258, 152],
        [296, 118],
        [338, 118],
      ],
      6,
      1.25,
      [0.3, 0.75],
      18,
    );

    const streamBranch = inkDoubleRibbon(
      [
        [258, 188],
        [296, 222],
        [338, 222],
      ],
      6,
      1.25,
      [0.3, 0.75],
      18,
    );

    const padRibbons = MEDIA_PADS.map((pad) => ({
      id: pad.id,
      direct: inkDoubleRibbon(
        [
          [350, 118],
          [398, (118 + pad.y) * 0.5],
          [448, pad.y],
        ],
        5.5,
        1.15,
        [0.3, 0.8],
        18,
      ),
      stream: inkDoubleRibbon(
        [
          [350, 222],
          [398, (222 + pad.y) * 0.5],
          [448, pad.y],
        ],
        5.5,
        1.15,
        [0.3, 0.8],
        18,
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
            className={`pb-3 text-xs font-medium transition-colors cursor-pointer border-b-2 ${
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
            className={`pb-3 text-xs font-medium transition-colors cursor-pointer border-b-2 ${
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
        <path d={ribbons.intake.body} fill="#13101B" />
        <path
          d={ribbons.intake.leftStroke}
          fill="none"
          stroke="#8B67F2"
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        <path
          d={ribbons.intake.rightStroke}
          fill="none"
          stroke="#7950EE"
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        <path
          d={ribbons.intake.centerLine}
          className="arc-flow-pulse"
          stroke="#DCD0FC"
          strokeWidth={1.7}
        />

        {/* Direct vs Stream Branch Ribbons */}
        {[
          { id: "direct", active: isDirect, rib: ribbons.directBranch, accent: "#8B67F2" },
          { id: "stream", active: !isDirect, rib: ribbons.streamBranch, accent: "#A78BFA" },
        ].map((branch) => (
          <g key={branch.id}>
            <path
              d={branch.rib.body}
              fill={branch.active ? "#13101B" : "#0A090E"}
              className="arc-node-interactive"
            />
            <path
              d={branch.rib.leftStroke}
              fill="none"
              stroke={branch.active ? branch.accent : "#241F30"}
              strokeWidth={branch.active ? 1.25 : 0.95}
              strokeLinecap="round"
              className="arc-node-interactive"
            />
            <path
              d={branch.rib.rightStroke}
              fill="none"
              stroke={branch.active ? branch.accent : "#1E1928"}
              strokeWidth={branch.active ? 1.25 : 0.95}
              strokeLinecap="round"
              className="arc-node-interactive"
            />
            {branch.active && (
              <path
                d={branch.rib.centerLine}
                className="arc-flow-pulse arc-flow-pulse-delayed"
                stroke={branch.accent === "#A78BFA" ? "#C4B5FD" : "#DCD0FC"}
                strokeWidth={1.65}
              />
            )}
          </g>
        ))}

        {/* Output Ribbons to 4 Media Nodes */}
        {ribbons.padRibbons.map((item, idx) => {
          const isSel = item.id === selectedPad;
          const rib = isDirect ? item.direct : item.stream;
          return (
            <g key={`out-${item.id}`}>
              <path
                d={rib.body}
                fill={isSel ? "#13101B" : "#0A090E"}
                className="arc-node-interactive"
              />
              <path
                d={rib.leftStroke}
                fill="none"
                stroke={isSel ? "#8B67F2" : "#241F30"}
                strokeWidth={isSel ? 1.25 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              <path
                d={rib.rightStroke}
                fill="none"
                stroke={isSel ? "#7950EE" : "#1E1928"}
                strokeWidth={isSel ? 1.25 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              {isSel ? (
                <>
                  {shouldReduceMotion ? (
                    <path
                      d={rib.centerLine}
                      fill="none"
                      stroke="#DCD0FC"
                      strokeWidth={1.2}
                      strokeLinecap="round"
                    />
                  ) : (
                    <motion.path
                      key={`trace-${item.id}-${routeMode}`}
                      d={rib.centerLine}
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
                    d={rib.centerLine}
                    className="arc-flow-pulse"
                    stroke="#DCD0FC"
                    strokeWidth={1.8}
                  />
                </>
              ) : (
                <path
                  d={rib.centerLine}
                  className="arc-flow-pulse-soft"
                  stroke="#B99DF7"
                  strokeWidth={1.05}
                  style={{ animationDelay: `${idx * 0.5}s` }}
                />
              )}
            </g>
          );
        })}

        {/* Left Node: Upload API */}
        <FlatNodeBadge at={[68, 170]} size={48} iconSize={20} label="One API">
          <Upload size={20} strokeWidth={1.8} />
        </FlatNodeBadge>

        {/* Center-Left: 2D Route Valve Circle */}
        <circle
          cx={218}
          cy={170}
          r={42}
          fill="#0B0911"
          stroke="#3B3152"
          strokeWidth={1.25}
        />
        <circle
          cx={218}
          cy={170}
          r={18}
          fill="#141020"
          stroke="#2E2640"
          strokeWidth={1}
        />
        <g transform="translate(218, 170)">
          <motion.g
            animate={{ rotate: isDirect ? -26 : 26 }}
            style={{ transformOrigin: "0px 0px" }}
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
              stroke={isDirect ? "#DCD0FC" : "#C4B5FD"}
              strokeWidth={2}
              strokeLinecap="round"
              style={{ transition: "stroke 220ms ease" }}
            />
          </motion.g>
        </g>
        <circle
          cx={218}
          cy={170}
          r={4}
          fill={isDirect ? "#DCD0FC" : "#C4B5FD"}
          style={{ transition: "fill 220ms ease" }}
        />
        <text
          x={218}
          y={230}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill="#A3A3A3"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          {isDirect ? "Direct" : "Stream"}
        </text>

        {/* Center-Right: Private Key Wall */}
        <rect
          x={338}
          y={44}
          width={12}
          height={252}
          rx={6}
          fill="#161616"
          stroke="#3F3F3F"
          strokeWidth={1.1}
        />
        <circle
          cx={344}
          cy={118}
          r={3.5}
          fill={isDirect ? "#F5F5F5" : "#3F3F3F"}
        />
        <circle
          cx={344}
          cy={222}
          r={3.5}
          fill={!isDirect ? "#F5F5F5" : "#3F3F3F"}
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

        {/* Right Column: 4 Clickable Flat 2D Media Nodes */}
        {MEDIA_PADS.map((pad) => {
          const isSel = pad.id === selectedPad;
          const Icon = pad.Icon;
          return (
            <g
              key={pad.id}
              onClick={() => setSelectedPad(pad.id)}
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
              style={{ cursor: "pointer" }}
            >
              <rect
                x={448}
                y={pad.y - 24}
                width={176}
                height={48}
                rx={10}
                fill={isSel ? "#161616" : "#111111"}
                stroke={isSel ? "#525252" : "#2E2E2E"}
                strokeWidth={isSel ? 1.25 : 1}
              />
              <g
                transform={`translate(464, ${pad.y - 9})`}
                style={{ color: isSel ? "#F5F5F5" : "#A3A3A3" }}
              >
                <Icon size={18} strokeWidth={1.8} />
              </g>
              <text
                x={494}
                y={pad.y + 4}
                fontSize={12.5}
                fontWeight={500}
                fill={isSel ? "#F5F5F5" : "#A3A3A3"}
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
  const isNormal = scenario === "normal";
  const isOversize = scenario === "oversize";
  const isQuota = scenario === "quota";

  const ribbons = useMemo(() => {
    const incoming = inkDoubleRibbon(
      [
        [18, 160],
        [48, 160],
        [78, 160],
      ],
      6,
      1.2,
      [0.3, 0.75],
      16,
    );
    const toSandbox = inkDoubleRibbon(
      [
        [226, 140],
        [296, 98],
        [376, 98],
      ],
      5.8,
      1.15,
      [0.3, 0.8],
      18,
    );
    const toProd = inkDoubleRibbon(
      [
        [226, 180],
        [296, 222],
        [376, 222],
      ],
      5.8,
      1.15,
      [0.3, 0.8],
      18,
    );
    return { incoming, toSandbox, toProd };
  }, []);

  const gateStroke = isNormal ? "#3B3152" : "#A78BFA";
  const gateTitle = isNormal
    ? "Allowed"
    : isOversize
      ? "Blocked"
      : "Quota cap";

  return (
    <div className="w-full select-none bg-[#000000]">
      <svg
        viewBox="0 0 640 320"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D diagram showing Size guard stopping oversize or over-quota uploads and separating Sandbox key folders from Production key folders"
      >
        {/* Incoming Upload Ribbon */}
        <path
          d={ribbons.incoming.body}
          fill="#13101B"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.incoming.leftStroke}
          fill="none"
          stroke={isOversize ? "#A78BFA" : "#8B67F2"}
          strokeWidth={1.25}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.incoming.rightStroke}
          fill="none"
          stroke={isOversize ? "#A78BFA" : "#7950EE"}
          strokeWidth={1.25}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.incoming.centerLine}
          className="arc-flow-pulse"
          stroke={isOversize ? "#C4B5FD" : "#DCD0FC"}
          strokeWidth={1.7}
        />
        <circle
          cx={16}
          cy={160}
          r={3.5}
          fill={isOversize ? "#A78BFA" : "#8B67F2"}
          style={{ transition: "fill 220ms ease" }}
        />

        {/* Gate -> Sandbox Ribbon */}
        <path
          d={ribbons.toSandbox.body}
          fill={isNormal ? "#13101B" : "#0A090E"}
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toSandbox.leftStroke}
          fill="none"
          stroke={isNormal ? "#8B67F2" : "#241F30"}
          strokeWidth={isNormal ? 1.2 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toSandbox.rightStroke}
          fill="none"
          stroke={isNormal ? "#7950EE" : "#1E1928"}
          strokeWidth={isNormal ? 1.2 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        {isNormal && (
          <path
            d={ribbons.toSandbox.centerLine}
            className="arc-flow-pulse arc-flow-pulse-delayed"
            stroke="#DCD0FC"
            strokeWidth={1.7}
          />
        )}

        {/* Gate -> Production Ribbon */}
        <path
          d={ribbons.toProd.body}
          fill={isNormal || isQuota ? "#13101B" : "#0A090E"}
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toProd.leftStroke}
          fill="none"
          stroke={isQuota ? "#A78BFA" : isNormal ? "#8B67F2" : "#241F30"}
          strokeWidth={isNormal || isQuota ? 1.25 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toProd.rightStroke}
          fill="none"
          stroke={isQuota ? "#A78BFA" : isNormal ? "#7950EE" : "#1E1928"}
          strokeWidth={isNormal || isQuota ? 1.25 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        {isNormal && (
          <>
            {shouldReduceMotion ? (
              <path
                d={ribbons.toProd.centerLine}
                fill="none"
                stroke="#DCD0FC"
                strokeWidth={1.2}
                strokeLinecap="round"
              />
            ) : (
              <motion.path
                key={`guard-flow-${scenario}`}
                d={ribbons.toProd.centerLine}
                fill="none"
                stroke="#DCD0FC"
                strokeOpacity={0.35}
                strokeWidth={1.2}
                strokeLinecap="round"
                initial={{ pathLength: 0.05 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              />
            )}
            <path
              d={ribbons.toProd.centerLine}
              className="arc-flow-pulse"
              stroke="#DCD0FC"
              strokeWidth={1.75}
            />
          </>
        )}
        {isQuota && (
          <path
            d={ribbons.toProd.centerLine}
            className="arc-flow-pulse-soft"
            stroke="#C4B5FD"
            strokeWidth={1.5}
          />
        )}

        {/* Size Guard Gate Card */}
        <rect
          x={78}
          y={104}
          width={148}
          height={112}
          rx={12}
          fill="#0B0911"
          stroke={gateStroke}
          strokeWidth={1.25}
          className="arc-node-interactive arc-node-breathe"
        />
        <g
          transform="translate(141, 124)"
          style={{
            color: isNormal ? "#6EE7B7" : "#C4B5FD",
            transition: "color 220ms ease",
          }}
        >
          {isNormal ? (
            <CheckCircle2 size={22} strokeWidth={1.8} />
          ) : (
            <ShieldAlert size={22} strokeWidth={1.8} />
          )}
        </g>
        <text
          x={152}
          y={170}
          textAnchor="middle"
          fontSize={13}
          fontWeight={500}
          fill="#F4F2F8"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Size guard
        </text>
        <text
          x={152}
          y={192}
          textAnchor="middle"
          fontSize={11}
          fontWeight={500}
          fill={isNormal ? "#6EE7B7" : "#C4B5FD"}
          style={{
            fontFamily: "var(--font-sans, system-ui, sans-serif)",
            transition: "fill 220ms ease",
          }}
        >
          {gateTitle}
        </text>

        {/* Key Separation Divider */}
        <rect
          x={312}
          y={44}
          width={8}
          height={232}
          rx={4}
          fill="#110E18"
          stroke="#2E2640"
          strokeWidth={1.1}
        />
        {/* Gate pass-through junction dots */}
        <circle
          cx={316}
          cy={102}
          r={3.2}
          fill={isNormal ? "#B99DF7" : "#3E3452"}
          style={{ transition: "fill 220ms ease" }}
        />
        <circle
          cx={316}
          cy={218}
          r={3.2}
          fill={isQuota ? "#C4B5FD" : isNormal ? "#DCD0FC" : "#3E3452"}
          style={{ transition: "fill 220ms ease" }}
        />

        {/* Chamber 1: Sandbox folder */}
        <rect
          x={376}
          y={44}
          width={242}
          height={104}
          rx={12}
          fill={isNormal ? "#0B0911" : "#07060A"}
          stroke={isNormal ? "#342B47" : "#221D2D"}
          strokeWidth={1.15}
          className="arc-node-interactive"
        />
        <g
          transform="translate(396, 66)"
          style={{
            color: isNormal ? "#B99DF7" : "#7A728B",
            transition: "color 220ms ease",
          }}
        >
          <KeyRound size={18} strokeWidth={1.8} />
        </g>
        <text
          x={424}
          y={79}
          fontSize={13}
          fontWeight={500}
          fill="#F4F2F8"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Sandbox folder
        </text>
        <text
          x={596}
          y={79}
          textAnchor="end"
          fontSize={10.5}
          fontWeight={500}
          fill="#9B93AD"
          style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
        >
          32%
        </text>
        <text
          x={396}
          y={104}
          fontSize={11}
          fill="#7A728B"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Sandbox key only
        </text>
        <rect x={396} y={120} width={200} height={8} rx={4} fill="#181421" />
        <rect
          x={396}
          y={120}
          width={64}
          height={8}
          rx={4}
          fill={isNormal ? "#8B67F2" : "#3E3452"}
          style={{ transition: "fill 260ms ease" }}
        />

        {/* Chamber 2: Production folder */}
        <rect
          x={376}
          y={172}
          width={242}
          height={104}
          rx={12}
          fill={isNormal ? "#0D0B14" : isQuota ? "#0F0D16" : "#07060A"}
          stroke={isQuota ? "#A78BFA" : isNormal ? "#3B3152" : "#221D2D"}
          strokeWidth={1.2}
          className="arc-node-interactive"
        />
        <g
          transform="translate(396, 194)"
          style={{
            color: isQuota ? "#C4B5FD" : isNormal ? "#DCD0FC" : "#7A728B",
            transition: "color 220ms ease",
          }}
        >
          <ShieldCheck size={18} strokeWidth={1.8} />
        </g>
        <text
          x={424}
          y={207}
          fontSize={13}
          fontWeight={500}
          fill="#F4F2F8"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Production folder
        </text>
        <text
          x={596}
          y={207}
          textAnchor="end"
          fontSize={10.5}
          fontWeight={500}
          fill={isQuota ? "#C4B5FD" : "#9B93AD"}
          style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
        >
          {isQuota ? "100%" : "54%"}
        </text>
        <text
          x={396}
          y={232}
          fontSize={11}
          fill="#7A728B"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Anon and admin keys
        </text>
        <rect x={396} y={248} width={200} height={8} rx={4} fill="#181421" />
        <rect
          x={396}
          y={248}
          width={isQuota ? 200 : 108}
          height={8}
          rx={4}
          fill={isQuota ? "#A78BFA" : "#B99DF7"}
          style={{ transition: "width 380ms cubic-bezier(0.22, 1, 0.36, 1), fill 260ms ease" }}
        />
      </svg>
    </div>
  );
}

/* ============================================================================
 * 3. SIMPLE FRAMELESS FOLDER PREVIEW
 * ============================================================================ */
interface VaultFileRow {
  name: string;
  folder: string;
  size: string;
  method: "Direct" | "Stream";
  updated: string;
}

const FOLDER_FILES: Record<"sandbox" | "prod", VaultFileRow[]> = {
  sandbox: [
    {
      name: "hero-banner.png",
      folder: "sandbox/media/",
      size: "1.8 MB",
      method: "Direct",
      updated: "2m ago",
    },
    {
      name: "demo-walkthrough.mp4",
      folder: "sandbox/videos/",
      size: "148 MB",
      method: "Stream",
      updated: "8m ago",
    },
    {
      name: "invoice-2026.pdf",
      folder: "sandbox/docs/",
      size: "420 KB",
      method: "Direct",
      updated: "21m ago",
    },
    {
      name: "avatar.webp",
      folder: "sandbox/users/",
      size: "94 KB",
      method: "Direct",
      updated: "1h ago",
    },
  ],
  prod: [
    {
      name: "hero-banner.png",
      folder: "prod/media/",
      size: "2.1 MB",
      method: "Direct",
      updated: "Yesterday",
    },
    {
      name: "demo-walkthrough.mp4",
      folder: "prod/videos/",
      size: "162 MB",
      method: "Stream",
      updated: "3d ago",
    },
    {
      name: "invoice-2026.pdf",
      folder: "prod/billing/",
      size: "388 KB",
      method: "Direct",
      updated: "4d ago",
    },
    {
      name: "avatar.webp",
      folder: "prod/profiles/",
      size: "82 KB",
      method: "Direct",
      updated: "5d ago",
    },
  ],
};

export function BuckStreamVaultShowcase() {
  const [scope, setScope] = useState<"sandbox" | "prod">("sandbox");
  const rows = FOLDER_FILES[scope];

  return (
    <div className="bg-[#000000]">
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
            onClick={() => setScope("sandbox")}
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
            onClick={() => setScope("prod")}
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

      {/* Clean Frameless File Table */}
      <div className="overflow-x-auto border-b border-[#1C1C1C]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#1C1C1C] text-[#737373] font-mono">
              <th className="py-3 pr-4 font-medium">File</th>
              <th className="py-3 pr-4 font-medium">Folder</th>
              <th className="py-3 pr-4 font-medium">Size</th>
              <th className="py-3 pr-4 font-medium">Upload</th>
              <th className="py-3 font-medium text-right">Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1C1C1C]">
            {rows.map((file) => (
              <tr key={`${scope}-${file.name}`} className="text-[#A3A3A3]">
                <td className="py-3.5 pr-4 font-mono font-medium text-[#F5F5F5]">
                  {file.name}
                </td>
                <td className="py-3.5 pr-4 font-mono text-[#A3A3A3]">
                  {file.folder}
                </td>
                <td className="py-3.5 pr-4 font-mono text-[#A3A3A3]">
                  {file.size}
                </td>
                <td className="py-3.5 pr-4 font-mono text-[#A3A3A3]">
                  {file.method}
                </td>
                <td className="py-3.5 font-mono text-[#737373] text-right">
                  {file.updated}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
