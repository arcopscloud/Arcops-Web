"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  FolderArchive,
  Globe,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  SiAstro,
  SiCursor,
  SiGithub,
  SiJavascript,
  SiReact,
  SiSvelte,
  SiVite,
} from "react-icons/si";
import { AnimatedBackground } from "@/components/motion-primitives/animated-background";
import { ScreenPin } from "@/lib/art/anatomy/draw";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

type OriginMode = "zip" | "github";
export type GateStageId = "preview" | "swap" | "live";

const FRAMEWORKS = [
  { name: "JavaScript", y: 48, Icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", y: 104, Icon: SiReact },
  { name: "Vite", y: 160, Icon: SiVite },
  { name: "Astro", y: 216, Icon: SiAstro },
  { name: "Svelte", y: 272, Icon: SiSvelte },
] as const;

/* ============================================================================
 * 1. HERO ART: PURE FLAT 2D DEPLOYMENT RUNWAY
 *    ZIP upload / Connected GitHub -> Auto key-swap -> Live HTTPS -> Frameworks
 * ============================================================================ */
export function FrontedgeMeridianHero() {
  const reduceMotion = Boolean(useReducedMotion());
  const [origin, setOrigin] = useState<OriginMode>("zip");
  const [hoveredFw, setHoveredFw] = useState<string | null>(null);
  const [hoveredStage, setHoveredStage] = useState<"swap" | "live" | null>(null);
  const isZip = origin === "zip";

  const ribbons = useMemo(() => {
    const zipIn = inkDoubleRibbon(
      [
        [204, 96],
        [262, 118],
        [312, 146],
      ],
      6.4,
      1.25,
      [0.35, 0.8],
      18,
    );
    const gitIn = inkDoubleRibbon(
      [
        [204, 224],
        [262, 202],
        [312, 174],
      ],
      6.4,
      1.25,
      [0.35, 0.8],
      18,
    );
    const swapToLive = inkDoubleRibbon(
      [
        [488, 160],
        [534, 160],
        [576, 160],
      ],
      6.6,
      1.25,
      [0.35, 0.8],
      16,
    );
    const liveToFw = FRAMEWORKS.map((fw) => ({
      name: fw.name,
      rib: inkDoubleRibbon(
        [
          [732, 160],
          [774, (160 + fw.y) * 0.5],
          [812, fw.y],
        ],
        4.6,
        1.0,
        [0.3, 0.8],
        16,
      ),
    }));

    return { zipIn, gitIn, swapToLive, liveToFw };
  }, []);

  return (
    <div className="w-full space-y-6 select-none">
      {/* Hairline Origin Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#181421]">
        <div
          className="inline-flex items-center gap-6"
          role="tablist"
          aria-label="Production deployment source"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isZip}
            onClick={() => setOrigin("zip")}
            className={`relative inline-flex items-center gap-2 pb-3 -mb-px text-xs font-medium transition-colors duration-200 cursor-pointer border-b-2 ${
              isZip
                ? "border-[#8B67F2] text-[#F4F2F8]"
                : "border-transparent text-[#7A728B] hover:text-[#DCD0FC]"
            }`}
          >
            <FolderArchive className="size-3.5" />
            <span>Direct deploy</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isZip}
            onClick={() => setOrigin("github")}
            className={`relative inline-flex items-center gap-2 pb-3 -mb-px text-xs font-medium transition-colors duration-200 cursor-pointer border-b-2 ${
              !isZip
                ? "border-[#D884B8] text-[#F4F2F8]"
                : "border-transparent text-[#7A728B] hover:text-[#DCD0FC]"
            }`}
          >
            <SiGithub className="size-3.5" />
            <span>Connected GitHub</span>
          </button>
        </div>

        <div className="inline-flex flex-wrap items-center gap-2 pb-3 text-xs text-[#9B93AD]">
          <span className="font-mono text-[#DCD0FC]">
            {isZip
              ? "https://app-a8f2.arcopscloud.tech"
              : "https://app.yourdomain.com"}
          </span>
          <span className="text-[#3A3050]">&middot;</span>
          <span className="text-[#7A728B]">
            Direct prod deploy, server shifts access to prod
          </span>
        </div>
      </div>

      {/* Crisp Flat 2D Runway */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 320"
          className="w-full h-auto block min-w-[660px]"
          role="img"
          aria-label="Flat 2D Frontedge runway showing Direct deploy or Connected GitHub flowing through automatic server production shift to Live HTTPS and JavaScript, React, Vite, Astro, and Svelte"
        >
          {/* Intake Ribbons */}
          {(isZip
            ? [
                { id: "github", rib: ribbons.gitIn, active: false, accent: "#D884B8" },
                { id: "zip", rib: ribbons.zipIn, active: true, accent: "#8B67F2" },
              ]
            : [
                { id: "zip", rib: ribbons.zipIn, active: false, accent: "#8B67F2" },
                { id: "github", rib: ribbons.gitIn, active: true, accent: "#D884B8" },
              ]
          ).map(({ id, rib, active, accent }) => (
            <g key={`in-${id}`}>
              <path
                d={rib.body}
                fill={active ? "#13101B" : "#0A090E"}
                className="arc-node-interactive"
              />
              <path
                d={rib.leftStroke}
                fill="none"
                stroke={active ? accent : "#241F30"}
                strokeWidth={active ? 1.25 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              <path
                d={rib.rightStroke}
                fill="none"
                stroke={active ? accent : "#1E1928"}
                strokeWidth={active ? 1.25 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              {active && (
                <>
                  {reduceMotion ? (
                    <path
                      d={rib.centerLine}
                      fill="none"
                      stroke="#DCD0FC"
                      strokeWidth={1.15}
                      strokeLinecap="round"
                    />
                  ) : (
                    <motion.path
                      key={`in-trace-${origin}`}
                      d={rib.centerLine}
                      fill="none"
                      stroke="#DCD0FC"
                      strokeOpacity={0.35}
                      strokeWidth={1.15}
                      strokeLinecap="round"
                      initial={{ pathLength: 0.05 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                    />
                  )}
                  <path
                    d={rib.centerLine}
                    className="arc-flow-pulse"
                    stroke={accent === "#D884B8" ? "#F0B4D6" : "#DCD0FC"}
                    strokeWidth={1.8}
                  />
                </>
              )}
            </g>
          ))}

          {/* Auto Key-Swap -> Live HTTPS Ribbon */}
          <path d={ribbons.swapToLive.body} fill="#13101B" />
          <path
            d={ribbons.swapToLive.leftStroke}
            fill="none"
            stroke="#8B67F2"
            strokeWidth={1.25}
            strokeLinecap="round"
          />
          <path
            d={ribbons.swapToLive.rightStroke}
            fill="none"
            stroke="#7950EE"
            strokeWidth={1.25}
            strokeLinecap="round"
          />
          {reduceMotion ? (
            <path
              d={ribbons.swapToLive.centerLine}
              fill="none"
              stroke="#DCD0FC"
              strokeWidth={1.15}
              strokeLinecap="round"
            />
          ) : (
            <motion.path
              key={`mid-trace-${origin}`}
              d={ribbons.swapToLive.centerLine}
              fill="none"
              stroke="#DCD0FC"
              strokeOpacity={0.35}
              strokeWidth={1.15}
              strokeLinecap="round"
              initial={{ pathLength: 0.05 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.14, ease: SMOOTH_EASE }}
            />
          )}
          <path
            d={ribbons.swapToLive.centerLine}
            className="arc-flow-pulse arc-flow-pulse-delayed"
            stroke="#B99DF7"
            strokeWidth={1.9}
          />

          {/* Live HTTPS -> 5 Frameworks Ribbons */}
          {ribbons.liveToFw.map((item, idx) => {
            const isFwHovered = hoveredFw === item.name;
            return (
              <g key={`fw-rib-${item.name}`}>
                <path
                  d={item.rib.body}
                  fill={isFwHovered ? "#151120" : "#08070B"}
                  className="arc-node-interactive"
                />
                <path
                  d={item.rib.leftStroke}
                  fill="none"
                  stroke={isFwHovered ? "#8B67F2" : "#262033"}
                  strokeWidth={isFwHovered ? 1.25 : 1}
                  strokeLinecap="round"
                  className="arc-node-interactive"
                />
                <path
                  d={item.rib.rightStroke}
                  fill="none"
                  stroke={isFwHovered ? "#D884B8" : "#1F1A2A"}
                  strokeWidth={isFwHovered ? 1.15 : 0.95}
                  strokeLinecap="round"
                  className="arc-node-interactive"
                />
                <path
                  d={item.rib.centerLine}
                  className={isFwHovered ? "arc-flow-pulse" : "arc-flow-pulse-soft"}
                  stroke={isFwHovered ? "#DCD0FC" : "#B99DF7"}
                  strokeWidth={isFwHovered ? 1.7 : 1.1}
                  style={{ animationDelay: `${idx * 0.45}s` }}
                />
              </g>
            );
          })}

          {/* Left Card 1: Direct deploy */}
          <g
            onClick={() => setOrigin("zip")}
            role="button"
            tabIndex={0}
            aria-pressed={isZip}
            aria-label="Select Direct deploy"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOrigin("zip");
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect
              x={22}
              y={54}
              width={182}
              height={84}
              rx={12}
              fill={isZip ? "#110E1A" : "#09080D"}
              stroke={isZip ? "#7950EE" : "#221D2D"}
              strokeWidth={isZip ? 1.25 : 1}
              className="arc-node-interactive"
            />
            <g
              transform="translate(40, 86)"
              style={{ color: isZip ? "#DCD0FC" : "#9B93AD", transition: "color 220ms ease" }}
            >
              <FolderArchive size={20} strokeWidth={1.75} />
            </g>
            <text
              x={72}
              y={93}
              fontSize={13}
              fontWeight={500}
              fill={isZip ? "#F4F2F8" : "#9B93AD"}
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", transition: "fill 220ms ease" }}
            >
              Direct deploy
            </text>
            <text
              x={72}
              y={112}
              fontSize={10.5}
              fill={isZip ? "#B99DF7" : "#7A728B"}
              style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", transition: "fill 220ms ease" }}
            >
              Sandbox key
            </text>
          </g>

          {/* Left Card 2: Connected GitHub */}
          <g
            onClick={() => setOrigin("github")}
            role="button"
            tabIndex={0}
            aria-pressed={!isZip}
            aria-label="Select Connected GitHub"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOrigin("github");
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect
              x={22}
              y={182}
              width={182}
              height={84}
              rx={12}
              fill={!isZip ? "#130D17" : "#09080D"}
              stroke={!isZip ? "#D884B8" : "#221D2D"}
              strokeWidth={!isZip ? 1.25 : 1}
              className="arc-node-interactive"
            />
            <g
              transform="translate(40, 214)"
              style={{ color: !isZip ? "#F0B4D6" : "#9B93AD", transition: "color 220ms ease" }}
            >
              <SiGithub size={20} />
            </g>
            <text
              x={72}
              y={221}
              fontSize={13}
              fontWeight={500}
              fill={!isZip ? "#F4F2F8" : "#9B93AD"}
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", transition: "fill 220ms ease" }}
            >
              Connected GitHub
            </text>
            <text
              x={72}
              y={240}
              fontSize={10.5}
              fill={!isZip ? "#E8A4CC" : "#7A728B"}
              style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", transition: "fill 220ms ease" }}
            >
              Existing repo
            </text>
          </g>

          {/* Center-Left Card: Build & Auto Key-Swap */}
          <g
            onMouseEnter={() => setHoveredStage("swap")}
            onMouseLeave={() => setHoveredStage(null)}
          >
            <rect
              x={312}
              y={104}
              width={176}
              height={112}
              rx={12}
              fill={hoveredStage === "swap" ? "#141022" : "#0E0B16"}
              stroke={hoveredStage === "swap" ? "#8B67F2" : "#433663"}
              strokeWidth={1.25}
              className="arc-node-interactive arc-node-breathe"
            />
            <g
              transform="translate(389, 124)"
              style={{ color: hoveredStage === "swap" ? "#FFFFFF" : "#DCD0FC", transition: "color 220ms ease" }}
            >
              <KeyRound size={22} strokeWidth={1.75} />
            </g>
            <text
              x={400}
              y={170}
              textAnchor="middle"
              fontSize={13}
              fontWeight={500}
              fill="#F4F2F8"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Prod shift
            </text>
            <text
              x={400}
              y={192}
              textAnchor="middle"
              fontSize={10.5}
              fill="#B99DF7"
              style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
            >
              Sandbox → Prod
            </text>
          </g>

          {/* Center-Right Card: Live Global HTTPS */}
          <g
            onMouseEnter={() => setHoveredStage("live")}
            onMouseLeave={() => setHoveredStage(null)}
          >
            <rect
              x={576}
              y={104}
              width={156}
              height={112}
              rx={12}
              fill={hoveredStage === "live" ? "#141022" : "#0E0B16"}
              stroke={hoveredStage === "live" ? "#B99DF7" : "#433663"}
              strokeWidth={1.25}
              className="arc-node-interactive arc-node-breathe"
              style={{ animationDelay: "1.1s" }}
            />
            <g
              transform="translate(643, 124)"
              style={{ color: hoveredStage === "live" ? "#FFFFFF" : "#DCD0FC", transition: "color 220ms ease" }}
            >
              <Globe size={22} strokeWidth={1.75} />
            </g>
            <text
              x={654}
              y={170}
              textAnchor="middle"
              fontSize={13}
              fontWeight={500}
              fill="#F4F2F8"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Live HTTPS
            </text>
            <text
              x={654}
              y={192}
              textAnchor="middle"
              fontSize={10.5}
              fill="#D884B8"
              style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
            >
              Auto SSL
            </text>
          </g>

          {/* Far Right: 5 Upright Framework Pins */}
          {FRAMEWORKS.map((fw) => {
            const Icon = fw.Icon;
            const color = "color" in fw ? fw.color : undefined;
            const isHovered = hoveredFw === fw.name;
            return (
              <g
                key={fw.name}
                onMouseEnter={() => setHoveredFw(fw.name)}
                onMouseLeave={() => setHoveredFw(null)}
                style={{ cursor: "default" }}
              >
                <ScreenPin
                  at={[830, fw.y]}
                  lift={0}
                  size={34}
                  iconSize={16}
                  active={isHovered}
                >
                  <Icon size={16} style={color ? { color } : undefined} />
                </ScreenPin>
                <text
                  x={858}
                  y={fw.y + 4}
                  fontSize={12}
                  fontWeight={500}
                  fill={isHovered ? "#F4F2F8" : "#9B93AD"}
                  style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", transition: "fill 200ms ease" }}
                >
                  {fw.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. PURE FLAT 2D AUTOMATIC KEY SWAP & SECRET SCRUBBING GATE
 * ============================================================================ */
export function FrontedgeXRayBladeSculpture({
  stage,
}: {
  stage: GateStageId;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const isPreview = stage === "preview";
  const isSwap = stage === "swap";
  const isLive = stage === "live";

  const ribbons = useMemo(() => {
    const left = inkDoubleRibbon(
      [
        [182, 155],
        [212, 155],
        [242, 155],
      ],
      6,
      1.2,
      [0.3, 0.75],
      16,
    );
    const toBlock = inkDoubleRibbon(
      [
        [398, 126],
        [426, 94],
        [454, 84],
      ],
      5.4,
      1.1,
      [0.3, 0.8],
      16,
    );
    const toLive = inkDoubleRibbon(
      [
        [398, 184],
        [426, 212],
        [454, 222],
      ],
      6,
      1.25,
      [0.3, 0.8],
      16,
    );
    return { left, toBlock, toLive };
  }, []);

  return (
    <div className="w-full select-none bg-[#000000]">
      <svg
        viewBox="0 0 676 310"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D three-stage security gate: Agent Direct deploy or GitHub deploy enters, server shifts sandbox access to production and scrubs private keys, and clean live production ships over HTTPS"
      >
        {/* Sandbox -> Gate Ribbon */}
        <path
          d={ribbons.left.body}
          fill="#13101B"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.left.leftStroke}
          fill="none"
          stroke="#8B67F2"
          strokeWidth={1.25}
          strokeLinecap="round"
        />
        <path
          d={ribbons.left.rightStroke}
          fill="none"
          stroke="#7950EE"
          strokeWidth={1.25}
          strokeLinecap="round"
        />
        <path
          d={ribbons.left.centerLine}
          className="arc-flow-pulse"
          stroke="#DCD0FC"
          strokeWidth={1.7}
        />

        {/* Gate -> Blocked Ribbon */}
        <path
          d={ribbons.toBlock.body}
          fill={isSwap ? "#1A1018" : "#0A090E"}
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toBlock.leftStroke}
          fill="none"
          stroke={isSwap ? "#D884B8" : "#241F30"}
          strokeWidth={isSwap ? 1.25 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toBlock.rightStroke}
          fill="none"
          stroke={isSwap ? "#D884B8" : "#1E1928"}
          strokeWidth={isSwap ? 1.25 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        {isSwap && (
          <path
            d={ribbons.toBlock.centerLine}
            className="arc-flow-pulse arc-flow-pulse-delayed"
            stroke="#F0B4D6"
            strokeWidth={1.7}
          />
        )}

        {/* Gate -> Live Prod Ribbon */}
        <path
          d={ribbons.toLive.body}
          fill={isLive ? "#13101B" : "#0A090E"}
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toLive.leftStroke}
          fill="none"
          stroke={isLive ? "#8B67F2" : "#241F30"}
          strokeWidth={isLive ? 1.25 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        <path
          d={ribbons.toLive.rightStroke}
          fill="none"
          stroke={isLive ? "#7950EE" : "#1E1928"}
          strokeWidth={isLive ? 1.25 : 0.95}
          strokeLinecap="round"
          className="arc-node-interactive"
        />
        {isLive && (
          <>
            {reduceMotion ? (
              <path
                d={ribbons.toLive.centerLine}
                fill="none"
                stroke="#DCD0FC"
                strokeWidth={1.2}
                strokeLinecap="round"
              />
            ) : (
              <motion.path
                key={`live-trace-${stage}`}
                d={ribbons.toLive.centerLine}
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
              d={ribbons.toLive.centerLine}
              className="arc-flow-pulse"
              stroke="#DCD0FC"
              strokeWidth={1.75}
            />
          </>
        )}

        {/* Stage 01: Agent deploy */}
        <rect
          x={24}
          y={104}
          width={158}
          height={102}
          rx={12}
          fill={isPreview ? "#110E1A" : "#08070B"}
          stroke={isPreview ? "#7950EE" : "#221D2D"}
          strokeWidth={isPreview ? 1.25 : 1}
          className={`arc-node-interactive${isPreview ? " arc-node-breathe" : ""}`}
        />
        <g
          transform="translate(93, 122)"
          style={{
            color: isPreview ? "#DCD0FC" : "#9B93AD",
            transition: "color 220ms ease",
          }}
        >
          <FolderArchive size={20} strokeWidth={1.75} />
        </g>
        <text
          x={103}
          y={166}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={500}
          fill="#F4F2F8"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Agent deploy
        </text>
        <text
          x={103}
          y={186}
          textAnchor="middle"
          fontSize={10.5}
          fill={isPreview ? "#B99DF7" : "#7A728B"}
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            transition: "fill 220ms ease",
          }}
        >
          sbx_...
        </text>

        {/* Stage 02: Center Key-Swap & Scrub Gate */}
        <rect
          x={242}
          y={72}
          width={156}
          height={166}
          rx={14}
          fill={isSwap ? "#120E1D" : "#09080E"}
          stroke={isSwap ? "#7950EE" : "#2D2640"}
          strokeWidth={isSwap ? 1.3 : 1}
          className={`arc-node-interactive${isSwap ? " arc-node-breathe" : ""}`}
        />
        <g
          transform="translate(309, 102)"
          style={{
            color: isSwap ? "#DCD0FC" : "#B99DF7",
            transition: "color 220ms ease",
          }}
        >
          <KeyRound size={22} strokeWidth={1.75} />
        </g>
        <text
          x={320}
          y={150}
          textAnchor="middle"
          fontSize={13}
          fontWeight={500}
          fill="#F4F2F8"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Shift &amp; scrub
        </text>
        <text
          x={320}
          y={174}
          textAnchor="middle"
          fontSize={10.5}
          fill={isSwap ? "#B99DF7" : "#9B93AD"}
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            transition: "fill 220ms ease",
          }}
        >
          Sandbox → Prod
        </text>
        <text
          x={320}
          y={196}
          textAnchor="middle"
          fontSize={10.5}
          fill="#7A728B"
          style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
        >
          Strip secrets
        </text>

        {/* Blocked Tray: .env & Server Files (widened so monospace label fits cleanly) */}
        <rect
          x={454}
          y={40}
          width={202}
          height={88}
          rx={12}
          fill={isSwap ? "#1A1018" : "#08070B"}
          stroke={isSwap ? "#D884B8" : "#221D2D"}
          strokeWidth={isSwap ? 1.25 : 1}
          className="arc-node-interactive"
        />
        <g
          transform="translate(472, 74)"
          style={{
            color: isSwap ? "#F0B4D6" : "#7A728B",
            transition: "color 220ms ease",
          }}
        >
          <ShieldAlert size={18} strokeWidth={1.75} />
        </g>
        <text
          x={500}
          y={80}
          fontSize={12.5}
          fontWeight={500}
          fill={isSwap ? "#F4F2F8" : "#9B93AD"}
          style={{
            fontFamily: "var(--font-sans, system-ui, sans-serif)",
            transition: "fill 220ms ease",
          }}
        >
          Secrets blocked
        </text>
        <text
          x={500}
          y={100}
          fontSize={10}
          fill={isSwap ? "#F0B4D6" : "#7A728B"}
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            transition: "fill 220ms ease",
          }}
        >
          sbx_ · admin_ · server
        </text>

        {/* Stage 03: Live in prod (matched width) */}
        <rect
          x={454}
          y={172}
          width={202}
          height={98}
          rx={12}
          fill={isLive ? "#110E1A" : "#08070B"}
          stroke={isLive ? "#7950EE" : "#221D2D"}
          strokeWidth={isLive ? 1.25 : 1}
          className={`arc-node-interactive${isLive ? " arc-node-breathe" : ""}`}
        />
        <g
          transform="translate(472, 208)"
          style={{
            color: isLive ? "#DCD0FC" : "#9B93AD",
            transition: "color 220ms ease",
          }}
        >
          <Globe size={20} strokeWidth={1.75} />
        </g>
        <text
          x={502}
          y={216}
          fontSize={12.5}
          fontWeight={500}
          fill="#F4F2F8"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Live in prod
        </text>
        <text
          x={502}
          y={236}
          fontSize={10.5}
          fill={isLive ? "#6EE7B7" : "#7A728B"}
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            transition: "fill 220ms ease",
          }}
        >
          Zero code edits
        </text>

        {/* Crisp Junction Dots */}
        <circle cx={182} cy={155} r={2.5} fill="#8B67F2" />
        <circle cx={242} cy={155} r={2.5} fill="#B99DF7" />
        <circle
          cx={454}
          cy={84}
          r={2.5}
          fill={isSwap ? "#F0B4D6" : "#3E3452"}
          style={{ transition: "fill 220ms ease" }}
        />
        <circle
          cx={454}
          cy={222}
          r={2.5}
          fill={isLive ? "#DCD0FC" : "#3E3452"}
          style={{ transition: "fill 220ms ease" }}
        />
      </svg>
    </div>
  );
}

/* ============================================================================
 * 3. VISUAL DEPLOY PIPELINE & MINI BROWSER CONSOLE
 * ============================================================================ */
const PIPELINE_STEPS = [
  {
    id: 0,
    title: "Bundle received",
    badge: "0.4s",
    detail: "Direct deploy bundle or connected GitHub commit",
    chips: ["dist/index.html", "assets/app.js"],
    Icon: FolderArchive,
  },
  {
    id: 1,
    title: "Private keys scrubbed",
    badge: "Sanitized",
    detail: "Hardcoded private keys replaced and backend servers blocked before publish",
    chips: ["sbx_ / admin_ keys", "server daemons"],
    blocked: true,
    Icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Access shifted to production",
    badge: "Server",
    detail: "Deployed app runs on prod while agent stays in sandbox",
    chips: ["Sandbox → Production"],
    Icon: RefreshCw,
  },
  {
    id: 3,
    title: "Live globally over HTTPS",
    badge: "Live",
    detail: "Instant TLS on app.yourdomain.com",
    chips: ["https://app.yourdomain.com"],
    live: true,
    Icon: Globe,
  },
] as const;

export function FrontedgeDeploymentViewer() {
  const reducedMotion = Boolean(useReducedMotion());
  const [view, setView] = useState<"pipeline" | "split">("pipeline");
  const [activeStep, setActiveStep] = useState<number>(3);

  return (
    <div className="rounded-2xl border border-[#221D2D] bg-[#060509] overflow-hidden transition-colors duration-300 hover:border-[#342B47]">
      {/* Window Header Chrome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#181421] bg-[#09080E]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[#2A233A]" />
            <span className="size-2.5 rounded-full bg-[#2A233A]" />
            <span className="size-2.5 rounded-full bg-[#2A233A]" />
          </div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-[#221D2D] bg-[#050408] text-xs font-mono text-[#9B93AD] truncate">
            <Lock className="size-3 text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="text-[#F4F2F8] truncate">app.yourdomain.com</span>
            <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Deployment visual mode"
          className="inline-flex items-center rounded-lg border border-[#221D2D] bg-[#050408] p-1 self-start sm:self-auto"
        >
          <AnimatedBackground
            defaultValue={view}
            onValueChange={(id) => {
              if (id === "pipeline" || id === "split") setView(id);
            }}
            className="rounded-md bg-[#181326] border border-[#3B2E5E]"
            transition={{
              type: "spring",
              bounce: 0.15,
              duration: reducedMotion ? 0 : 0.28,
            }}
          >
            <button
              type="button"
              role="tab"
              data-id="pipeline"
              aria-selected={view === "pipeline"}
              className={`px-3 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                view === "pipeline"
                  ? "text-[#DCD0FC]"
                  : "text-[#7A728B] hover:text-[#D1CBE0]"
              }`}
            >
              Deploy pipeline
            </button>
            <button
              type="button"
              role="tab"
              data-id="split"
              aria-selected={view === "split"}
              className={`px-3 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                view === "split"
                  ? "text-[#DCD0FC]"
                  : "text-[#7A728B] hover:text-[#D1CBE0]"
              }`}
            >
              Sandbox vs Prod
            </button>
          </AnimatedBackground>
        </div>
      </div>

      {/* Visual Interior */}
      <AnimatePresence mode="wait" initial={false}>
        {view === "pipeline" ? (
          <motion.div
            key="view-pipeline"
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#181421]"
          >
            {/* Left: Interactive Visual Step Timeline */}
            <div className="lg:col-span-6 p-5 sm:p-6 space-y-2 bg-[#07060B]">
              {PIPELINE_STEPS.map((step, idx) => {
                const Icon = step.Icon;
                const isSelected = activeStep === idx;
                const isDone = idx <= activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left flex items-start gap-3.5 p-3 rounded-xl border transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                      isSelected
                        ? "bg-[#120E1D] border-[#342B47]"
                        : "bg-transparent border-transparent hover:bg-[#0D0A14] hover:border-[#221D2D]"
                    }`}
                  >
                    <div className="flex flex-col items-center pt-0.5 shrink-0">
                      <span
                        className={`size-7 rounded-md border flex items-center justify-center transition-colors duration-200 ${
                          isSelected
                            ? "bg-[#1A1429] border-[#7950EE] text-[#DCD0FC]"
                            : isDone
                              ? "bg-[#120E1D] border-[#342B47] text-[#B99DF7]"
                              : "bg-[#050408] border-[#221D2D] text-[#6D6580]"
                        }`}
                      >
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      {idx < PIPELINE_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`w-px h-5 mt-1.5 transition-colors duration-300 ${
                            idx < activeStep
                              ? "bg-gradient-to-b from-[#7950EE] to-[#B99DF7]"
                              : "bg-[#221D2D]"
                          }`}
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-medium transition-colors duration-200 ${
                            isDone ? "text-[#F4F2F8]" : "text-[#9B93AD]"
                          }`}
                        >
                          {step.title}
                        </span>
                        <span
                          className={`text-[11px] font-mono px-2 py-0.5 rounded-md border transition-colors duration-200 ${
                            "live" in step && step.live && isDone
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                              : "blocked" in step && step.blocked && isDone
                                ? "border-[#D884B8]/35 bg-[#1F1222] text-[#F0B4D6]"
                                : "border-[#241F30] bg-[#0B0911] text-[#9B93AD]"
                          }`}
                        >
                          {step.badge}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {step.chips.map((chip) => (
                          <span
                            key={chip}
                            className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                              "blocked" in step && step.blocked
                                ? "border-[#D884B8]/25 bg-[#160D16] text-[#D1A2BE] line-through"
                                : "border-[#1E1928] bg-[#050408] text-[#9B93AD]"
                            }`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Visual Mini Browser & Live Deployment Canvas */}
            <div className="lg:col-span-6 p-5 sm:p-6 bg-[#050408] flex flex-col justify-between gap-5">
              {/* Mini App Frame */}
              <div className="rounded-xl border border-[#221D2D] bg-[#08070B] overflow-hidden">
                {/* Mini Browser Top Bar */}
                <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#181421] bg-[#0E0B16]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`size-2 rounded-full transition-colors duration-200 ${
                        activeStep >= 3 ? "bg-emerald-400" : "bg-[#B99DF7]"
                      }`}
                    />
                    <span className="text-[11px] font-mono text-[#D1CBE0]">
                      {activeStep >= 3
                        ? "https://app.yourdomain.com"
                        : "Deploying build..."}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-mono ${
                      activeStep >= 2 ? "text-[#B99DF7]" : "text-[#7A728B]"
                    }`}
                  >
                    {activeStep >= 2 ? "Production" : "Sandbox bundle"}
                  </span>
                </div>

                {/* Clean Geometric UI Preview of Deployed App */}
                <div className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="size-5 rounded-md bg-[#181326] border border-[#2E2640]" />
                      <span className="h-2.5 w-20 rounded bg-[#1E1928]" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-10 rounded bg-[#1C1726]" />
                      <span className="h-5 w-14 rounded-md bg-gradient-to-r from-[#7950EE] to-[#B99DF7]" />
                    </div>
                  </div>

                  {/* Mini Metric Tiles */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: "Database", value: activeStep >= 2 ? "Prod DB" : "Sandbox" },
                      { label: "Storage", value: activeStep >= 2 ? "Prod files" : "Sandbox" },
                      { label: "Auth", value: activeStep >= 2 ? "Live OTP" : "Test" },
                    ].map((tile) => (
                      <div
                        key={tile.label}
                        className="rounded-lg border border-[#221D2D] bg-[#0B0911] hover:border-[#342B47] p-2.5 space-y-1 transition-colors duration-200"
                      >
                        <div className="text-[10px] text-[#7A728B]">
                          {tile.label}
                        </div>
                        <div className="text-xs font-medium text-[#F4F2F8]">
                          {tile.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Minimal Chart Bars inside Mini Browser */}
                  <div className="rounded-lg border border-[#1E1928] bg-[#0B0911] p-3">
                    <div className="flex items-end gap-2 h-16">
                      {[38, 52, 44, 68, 60, 82, 74, 92].map((h, idx) => (
                        <motion.div
                          key={idx}
                          className={`flex-1 rounded-t-sm transition-colors duration-200 ${
                            idx === 7 && activeStep >= 3
                              ? "bg-gradient-to-t from-[#7950EE] via-[#9B7BF4] to-[#D884B8]"
                              : activeStep >= 2 && idx >= 5
                                ? "bg-[#302647]"
                                : "bg-[#1E1929]"
                          }`}
                          initial={reducedMotion ? false : { height: "20%" }}
                          animate={{ height: `${activeStep >= 2 ? h : Math.round(h * 0.6)}%` }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.35,
                            ease: SMOOTH_EASE,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quiet Bottom Status Strip */}
              <div className="flex items-center justify-between gap-3 pt-1 text-xs">
                <span className="inline-flex items-center gap-2 text-[#9B93AD]">
                  <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
                  <span>AI agent stays inside Sandbox</span>
                </span>
                <span className="font-mono text-[#7A728B] tabular-nums">
                  Step {activeStep + 1} / 4
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* View 2: Visual Side-by-Side Comparison (Agent Sandbox vs Live Prod) */
          <motion.div
            key="view-split"
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
            className="p-5 sm:p-6 bg-[#050408]"
          >
            <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
              {/* Left Visual Card: Agent Workspace */}
              <div className="md:col-span-5 rounded-xl border border-[#221D2D] bg-[#0B0911] hover:border-[#3B3152] transition-colors duration-200 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F2F8]">
                    <SiCursor className="size-3.5 text-[#B99DF7]" aria-hidden="true" />
                    <span>AI Agent Workspace</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#DCD0FC] px-2 py-0.5 rounded-md border border-[#342B47] bg-[#141020]">
                    Sandbox only
                  </span>
                </div>

                <div className="rounded-lg border border-[#1E1928] bg-[#050408] p-3.5 font-mono text-[11px] space-y-2 text-[#9B93AD]">
                  <div className="flex items-center gap-2 text-[#F4F2F8]">
                    <Terminal className="size-3 text-[#B99DF7]" aria-hidden="true" />
                    <span>arcops deploy ./dist</span>
                  </div>
                  <div className="text-[#7A728B]">→ Uploading bundle...</div>
                  <div className="text-emerald-300">✓ Deployed to app.yourdomain.com</div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#7A728B]">
                  <span>Production credentials</span>
                  <span className="font-mono text-[#D1CBE0]">Never exposed</span>
                </div>
              </div>

              {/* Center Visual Connector */}
              <div className="md:col-span-1 flex flex-col items-center justify-center gap-1.5 py-2">
                <span className="size-9 rounded-full border border-[#7950EE] bg-[#141020] flex items-center justify-center text-[#DCD0FC]">
                  <ArrowRight className="size-4 rotate-90 md:rotate-0" aria-hidden="true" />
                </span>
                <span className="text-[10px] font-mono text-[#7A728B] text-center">
                  Server shift
                </span>
              </div>

              {/* Right Visual Card: Live Production */}
              <div className="md:col-span-5 rounded-xl border border-[#342B47] bg-[#0B0911] hover:border-[#4A3B6E] transition-colors duration-200 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F2F8]">
                    <Globe className="size-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Live Production</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-500/25 bg-emerald-500/10">
                    HTTPS Live
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-[#1E1928] bg-[#050408] p-3 space-y-1">
                    <div className="text-[10px] text-[#7A728B]">Domain</div>
                    <div className="text-xs font-mono text-[#F4F2F8] truncate">
                      app.yourdomain.com
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#1E1928] bg-[#050408] p-3 space-y-1">
                    <div className="text-[10px] text-[#7A728B]">Backend</div>
                    <div className="text-xs font-mono text-[#F4F2F8]">
                      Production DB &amp; Files
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#7A728B]">
                  <span>Secrets scrubbed</span>
                  <span className="font-mono text-[#F0B4D6]">.env blocked</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
