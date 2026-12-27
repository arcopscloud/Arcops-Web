"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  FolderArchive,
  Globe,
  Image as ImageIcon,
  KeyRound,
  Lock,
  RefreshCw,
  Users,
} from "lucide-react";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiGithub } from "react-icons/si";
import { SMOOTH_EASE } from "@/components/landing/hero-gateway-circuit-svg";
import { ScreenPin } from "@/lib/art/anatomy/draw";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

interface StoryBeat {
  step: string;
  shortLabel: string;
  headline: string;
  copy: string;
  artifact: string;
}

const STORY_BEATS: StoryBeat[] = [
  {
    step: "01",
    shortLabel: "Sandbox",
    headline: "One Sandbox key, full backend",
    copy: "Your agent gets an always-living DB, file storage, auth, and checkout, completely isolated from production.",
    artifact: "ARCOPS_KEY=sbx_...",
  },
  {
    step: "02",
    shortLabel: "Deploy",
    headline: "Ship straight to prod",
    copy: "Ship with Direct deploy or your connected GitHub repo with zero staging glue.",
    artifact: "arcops deploy --prod",
  },
  {
    step: "03",
    shortLabel: "Auto-Shift",
    headline: "Production shifts automatically",
    copy: "On deploy, the server shifts your app to live production while your agent stays locked in its sandbox.",
    artifact: "ENV_SWAP: sandbox → prod",
  },
];

const STAGE_W = 640;
const STAGE_H = 420;

/* ============================================================================
 * PRECOMPUTED FLAT 2D CALLIGRAPHIC RIBBONS
 * ============================================================================ */

const B1_RIBBON = inkDoubleRibbon(
  [
    [176, 210],
    [258, 210],
  ],
  7,
  1.3,
  [0.35, 0.85],
  16,
);

const B2_RIBBON_ZIP = inkDoubleRibbon(
  [
    [212, 130],
    [264, 146],
    [314, 178],
  ],
  6.4,
  1.25,
  [0.35, 0.85],
  20,
);

const B2_RIBBON_GH = inkDoubleRibbon(
  [
    [212, 290],
    [264, 274],
    [314, 242],
  ],
  6.4,
  1.25,
  [0.35, 0.85],
  20,
);

const B3_RIBBON_IN = inkDoubleRibbon(
  [
    [194, 210],
    [264, 210],
  ],
  6.6,
  1.25,
  [0.35, 0.85],
  16,
);

const B3_RIBBON_OUT = inkDoubleRibbon(
  [
    [376, 210],
    [432, 210],
  ],
  6.6,
  1.25,
  [0.35, 0.85],
  16,
);

/* ============================================================================
 * SHARED FLAT 2D RIBBON RENDERER
 * ============================================================================ */

function BeatRibbon({
  ribbon,
  reducedMotion,
  delay = 0,
  accent = false,
  inView = true,
}: {
  ribbon: ReturnType<typeof inkDoubleRibbon>;
  reducedMotion: boolean;
  delay?: number;
  accent?: boolean;
  inView?: boolean;
}) {
  const showActive = reducedMotion || inView;

  return (
    <g>
      <path d={ribbon.body} fill="#121212" stroke="none" />
      <path
        d={ribbon.leftStroke}
        fill="none"
        stroke={accent ? "#7950EE" : "#262626"}
        strokeWidth="1.1"
        strokeLinecap="round"
        className="transition-colors duration-200"
      />
      <path
        d={ribbon.rightStroke}
        fill="none"
        stroke={accent ? "#7950EE" : "#262626"}
        strokeWidth="1.1"
        strokeLinecap="round"
        className="transition-colors duration-200"
      />
      <motion.path
        d={ribbon.centerLine}
        fill="none"
        stroke={accent ? "#7950EE" : "#262626"}
        strokeWidth={accent ? 1.5 : 1.15}
        strokeLinecap="round"
        className="transition-colors duration-200"
        initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: showActive ? 1 : 0,
          opacity: showActive ? 1 : 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.45,
          delay: reducedMotion || !inView ? 0 : delay,
          ease: SMOOTH_EASE,
        }}
      />
    </g>
  );
}

/* ============================================================================
 * 3 PURE FLAT 2D EDITORIAL SCENES (8–12 SHAPES EACH, 0° UPRIGHT ICONS)
 * ============================================================================ */

function BeatSandboxKeyScene({
  reducedMotion,
  inView = true,
}: {
  reducedMotion: boolean;
  inView?: boolean;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const ribbonActive = hovered !== null;

  return (
    <g aria-label="One Sandbox Key unlocks an always-living workspace with Database, Files, Auth and Checkout, and Production Deploy">
      <BeatRibbon
        ribbon={B1_RIBBON}
        reducedMotion={reducedMotion}
        delay={0.05}
        accent={ribbonActive}
        inView={inView}
      />

      {/* Left Key Card */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered("key")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={36}
          y={144}
          width={140}
          height={132}
          rx={14}
          fill="#0A0A0A"
          stroke={hovered === "key" ? "#7950EE" : "#262626"}
          strokeWidth={hovered === "key" ? 1.35 : 1.1}
          className="transition-colors duration-200"
        />
        <ScreenPin at={[106, 194]} lift={0} size={42} iconSize={20} active>
          <KeyRound size={20} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
        <text
          x={106}
          y={238}
          textAnchor="middle"
          fontSize={12}
          fontWeight={500}
          fill="#F5F5F5"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Sandbox key
        </text>
        <text
          x={106}
          y={256}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill="#737373"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          One key
        </text>
      </g>

      {/* Right Always-Living Workspace Card */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered((prev) => prev ?? "workspace")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={258}
          y={56}
          width={346}
          height={308}
          rx={16}
          fill="#0A0A0A"
          stroke={
            hovered !== null && hovered !== "key" ? "#7950EE" : "#262626"
          }
          strokeWidth={hovered !== null && hovered !== "key" ? 1.35 : 1.1}
          className="transition-colors duration-200"
        />
        <line x1={258} y1={100} x2={604} y2={100} stroke="#222222" strokeWidth={1} />
        <text
          x={278}
          y={83}
          fontSize={11.5}
          fontWeight={500}
          fill="#F5F5F5"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Sandbox workspace
        </text>
        <rect
          x={488}
          y={68}
          width={98}
          height={22}
          rx={6}
          fill="#1C1C1C"
          stroke="#2E2E2E"
          strokeWidth={1}
        />
        <text
          x={537}
          y={82.5}
          textAnchor="middle"
          fontSize={10}
          fontWeight={500}
          fill="#A3A3A3"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Always-living
        </text>

        <g
          className="cursor-pointer"
          onMouseEnter={() => setHovered("db")}
          onMouseLeave={() => setHovered("workspace")}
        >
          <ScreenPin
            at={[348, 162]}
            lift={0}
            size={40}
            iconSize={19}
            active={hovered === "db"}
            label="Database"
            labelPos="bottom"
          >
            <BiLogoPostgresql size={19} aria-hidden="true" />
          </ScreenPin>
        </g>
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHovered("files")}
          onMouseLeave={() => setHovered("workspace")}
        >
          <ScreenPin
            at={[512, 162]}
            lift={0}
            size={40}
            iconSize={19}
            active={hovered === "files"}
            label="Media & Files"
            labelPos="bottom"
          >
            <ImageIcon size={19} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
        </g>
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHovered("auth")}
          onMouseLeave={() => setHovered("workspace")}
        >
          <ScreenPin
            at={[348, 258]}
            lift={0}
            size={40}
            iconSize={19}
            active={hovered === "auth"}
            label="Auth + Checkout"
            labelPos="bottom"
          >
            <Users size={19} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
        </g>
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHovered("deploy")}
          onMouseLeave={() => setHovered("workspace")}
        >
          <ScreenPin
            at={[512, 258]}
            lift={0}
            size={40}
            iconSize={19}
            active={hovered === "deploy"}
            label="Prod Deploy"
            labelPos="bottom"
          >
            <Globe size={19} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
        </g>

        <text
          x={431}
          y={342}
          textAnchor="middle"
          fontSize={10.5}
          fill="#737373"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Never auto-destroys · Cannot touch production
        </text>
      </g>
    </g>
  );
}

function BeatPreviewDeployScene({
  reducedMotion,
  inView = true,
}: {
  reducedMotion: boolean;
  inView?: boolean;
}) {
  const [hovered, setHovered] = useState<"zip" | "github" | "prod" | null>(null);
  const zipActive = hovered === "zip" || hovered === "prod";
  const ghActive = hovered === "github" || hovered === "prod";

  return (
    <g aria-label="Agent triggers Direct deploy or points to a connected GitHub repo while holding only its Sandbox key">
      <BeatRibbon
        ribbon={B2_RIBBON_ZIP}
        reducedMotion={reducedMotion}
        delay={0.04}
        accent={zipActive}
        inView={inView}
      />
      <BeatRibbon
        ribbon={B2_RIBBON_GH}
        reducedMotion={reducedMotion}
        delay={0.14}
        accent={ghActive}
        inView={inView}
      />

      {/* Left Top: Direct Deploy Card */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered("zip")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={38}
          y={74}
          width={174}
          height={112}
          rx={14}
          fill="#0A0A0A"
          stroke={zipActive ? "#7950EE" : "#262626"}
          strokeWidth={zipActive ? 1.35 : 1.1}
          className="transition-colors duration-200"
        />
        <ScreenPin
          at={[125, 118]}
          lift={0}
          size={40}
          iconSize={19}
          active={zipActive}
          label="Direct Deploy"
          labelPos="bottom"
        >
          <FolderArchive size={19} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
      </g>

      {/* Left Bottom: Connected GitHub Card */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered("github")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={38}
          y={234}
          width={174}
          height={112}
          rx={14}
          fill="#0A0A0A"
          stroke={ghActive ? "#7950EE" : "#262626"}
          strokeWidth={ghActive ? 1.35 : 1.1}
          className="transition-colors duration-200"
        />
        <ScreenPin
          at={[125, 278]}
          lift={0}
          size={40}
          iconSize={19}
          active={ghActive}
          label="Connected GitHub"
          labelPos="bottom"
        >
          <SiGithub size={19} aria-hidden="true" />
        </ScreenPin>
      </g>

      {/* Right: Live Preview Deployment Card */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered("prod")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={314}
          y={84}
          width={290}
          height={252}
          rx={16}
          fill="#0A0A0A"
          stroke="#7950EE"
          strokeWidth={1.35}
          className="transition-colors duration-200"
        />
        <line x1={314} y1={126} x2={604} y2={126} stroke="#222222" strokeWidth={1} />
        <text
          x={334}
          y={110}
          fontSize={11.5}
          fontWeight={500}
          fill="#F5F5F5"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Direct prod deploy
        </text>
        <text
          x={584}
          y={110}
          textAnchor="end"
          fontSize={10}
          fontWeight={500}
          fill="#737373"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Agent keeps sandbox key
        </text>

        <line
          x1={418}
          y1={208}
          x2={500}
          y2={208}
          stroke={hovered !== null ? "#7950EE" : "#2E2E2E"}
          strokeWidth={hovered !== null ? 1.4 : 1.2}
          className="transition-colors duration-200"
        />
        <ScreenPin
          at={[396, 208]}
          lift={0}
          size={40}
          iconSize={19}
          label="Sandbox Key"
          labelPos="bottom"
        >
          <KeyRound size={19} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
        <ScreenPin
          at={[522, 208]}
          lift={0}
          size={40}
          iconSize={19}
          active
          label="Live HTTPS"
          labelPos="bottom"
        >
          <Globe size={19} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>

        <text
          x={459}
          y={312}
          textAnchor="middle"
          fontSize={10.5}
          fill="#737373"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Direct deploy or connected GitHub straight to prod
        </text>
      </g>
    </g>
  );
}

function BeatAutoSwapScene({
  reducedMotion,
  inView = true,
}: {
  reducedMotion: boolean;
  inView?: boolean;
}) {
  const [hovered, setHovered] = useState<"sandbox" | "swap" | "prod" | null>(null);
  const inActive = hovered === "sandbox" || hovered === "swap";
  const outActive = hovered === "swap" || hovered === "prod";

  return (
    <g aria-label="On deploy, Arcops server automatically swaps the Sandbox key for Production keys while the agent keeps only its Sandbox key">
      <BeatRibbon
        ribbon={B3_RIBBON_IN}
        reducedMotion={reducedMotion}
        delay={0.04}
        accent={inActive}
        inView={inView}
      />
      <BeatRibbon
        ribbon={B3_RIBBON_OUT}
        reducedMotion={reducedMotion}
        delay={0.18}
        accent={outActive}
        inView={inView}
      />

      {/* Left: Sandbox Box */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered("sandbox")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={36}
          y={108}
          width={158}
          height={204}
          rx={14}
          fill="#0A0A0A"
          stroke={inActive ? "#7950EE" : "#262626"}
          strokeWidth={inActive ? 1.35 : 1.1}
          className="transition-colors duration-200"
        />
        <text
          x={115}
          y={138}
          textAnchor="middle"
          fontSize={11}
          fontWeight={500}
          fill="#A3A3A3"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Sandbox
        </text>
        <ScreenPin
          at={[115, 204]}
          lift={0}
          size={42}
          iconSize={20}
          active={hovered === "sandbox"}
          label="Sandbox Key"
          labelPos="bottom"
        >
          <KeyRound size={20} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
      </g>

      {/* Center: Auto Key Swap Gate */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered("swap")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={264}
          y={84}
          width={112}
          height={252}
          rx={14}
          fill="#0A0A0A"
          stroke="#7950EE"
          strokeWidth={1.35}
          className="transition-colors duration-200"
        />
        <text
          x={320}
          y={114}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill="#F5F5F5"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Sandbox → Prod
        </text>
        <ScreenPin
          at={[320, 204]}
          lift={0}
          size={44}
          iconSize={20}
          active
          label="Prod Shift"
          labelPos="bottom"
        >
          <RefreshCw size={20} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
        <text
          x={320}
          y={314}
          textAnchor="middle"
          fontSize={10}
          fontWeight={500}
          fill="#737373"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Automatic on deploy
        </text>
      </g>

      {/* Right: Production Box */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHovered("prod")}
        onMouseLeave={() => setHovered(null)}
      >
        <rect
          x={432}
          y={92}
          width={172}
          height={236}
          rx={14}
          fill="#0A0A0A"
          stroke={outActive ? "#7950EE" : "#262626"}
          strokeWidth={outActive ? 1.35 : 1.1}
          className="transition-colors duration-200"
        />
        <text
          x={518}
          y={122}
          textAnchor="middle"
          fontSize={11}
          fontWeight={500}
          fill="#F5F5F5"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Production
        </text>
        <ScreenPin
          at={[518, 174]}
          lift={0}
          size={38}
          iconSize={18}
          active={hovered === "prod"}
          label="Public & Admin Keys"
          labelPos="bottom"
        >
          <Lock size={18} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
        <ScreenPin
          at={[518, 260]}
          lift={0}
          size={38}
          iconSize={18}
          active
          label="Live Production"
          labelPos="bottom"
        >
          <Globe size={18} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
      </g>
    </g>
  );
}

/* ============================================================================
 * UNIFIED STICKY STAGE WITH 3-SEGMENT CLICKABLE STEPPER
 * ============================================================================ */

function StickyBeatDiagram({
  activeBeat,
  onSelectBeat,
  reducedMotion,
}: {
  activeBeat: 0 | 1 | 2;
  onSelectBeat: (idx: 0 | 1 | 2) => void;
  reducedMotion: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const stageInView = useInView(stageRef, { once: true, amount: 0.2 });

  return (
    <div ref={stageRef} className="w-full select-none space-y-3">
      {/* 3-Segment Clickable Stepper Bar */}
      <div
        role="tablist"
        aria-label="Arcops workflow steps"
        className="grid grid-cols-3 gap-2"
      >
        {STORY_BEATS.map((beat, rawIdx) => {
          const idx = rawIdx as 0 | 1 | 2;
          const isActive = idx === activeBeat;

          return (
            <button
              key={beat.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectBeat(idx)}
              className={`group relative flex flex-col gap-2 rounded-lg px-3 py-2 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]/60 ${
                isActive
                  ? "bg-[#0C0C0C] text-[#F5F5F5]"
                  : "bg-transparent text-[#737373] hover:bg-[#080808] hover:text-[#A3A3A3]"
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs font-medium tabular-nums">
                <span className={isActive ? "text-[#F5F5F5]" : "text-[#525252]"}>
                  {beat.step}
                </span>
                <span>{beat.shortLabel}</span>
              </span>
              <span className="block h-[2px] w-full rounded-full bg-[#1C1C1C] overflow-hidden">
                <span
                  className={`block h-full w-full rounded-full transition-colors duration-200 ${
                    isActive
                      ? "bg-[#7950EE]"
                      : idx < activeBeat
                        ? "bg-[#3F3F3F]"
                        : "bg-transparent"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Borderless Pure Flat 2D Stage */}
      <div className="w-full pt-1">
        <svg
          className="block w-full h-auto overflow-visible"
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          role="img"
          aria-label={STORY_BEATS[activeBeat]?.headline ?? "3-step Arcops workflow"}
        >
          <AnimatePresence initial={false}>
            <motion.g
              key={activeBeat}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: SMOOTH_EASE }}
            >
              {activeBeat === 0 && (
                <BeatSandboxKeyScene reducedMotion={reducedMotion} inView={stageInView} />
              )}
              {activeBeat === 1 && (
                <BeatPreviewDeployScene reducedMotion={reducedMotion} inView={stageInView} />
              )}
              {activeBeat === 2 && (
                <BeatAutoSwapScene reducedMotion={reducedMotion} inView={stageInView} />
              )}
            </motion.g>
          </AnimatePresence>
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
 * COMPACT RESPONSIVE MOBILE CARDS (< lg) — LEGIBLE AT EVERY VIEWPORT WIDTH
 * ============================================================================ */

function MobileBeatCard({ index }: { index: 0 | 1 | 2 }) {
  if (index === 0) {
    return (
      <div className="rounded-2xl border border-[#1C1C1C] bg-[#060606] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#181818]">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg border border-[#7950EE] bg-[#111111] text-[#F5F5F5]">
              <KeyRound className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium text-[#F5F5F5]">Sandbox key</p>
              <p className="text-[11px] text-[#737373]">Isolated workspace</p>
            </div>
          </div>
          <span className="rounded-md border border-[#262626] bg-[#111111] px-2 py-0.5 text-[11px] font-medium text-[#A3A3A3]">
            Always-living
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Database", icon: <BiLogoPostgresql className="size-4" aria-hidden="true" /> },
            { label: "Media & Files", icon: <ImageIcon className="size-4" aria-hidden="true" /> },
            { label: "Auth + Checkout", icon: <Users className="size-4" aria-hidden="true" /> },
            { label: "Prod Deploy", icon: <Globe className="size-4" aria-hidden="true" /> },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 rounded-lg border border-[#1E1E1E] bg-[#0A0A0A] px-2.5 py-2"
            >
              <span className="text-[#D4D4D4] shrink-0">{item.icon}</span>
              <span className="text-xs font-medium text-[#E5E5E5] truncate">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-[#737373]">
          Never auto-destroys · Cannot touch production
        </p>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="rounded-2xl border border-[#1C1C1C] bg-[#060606] p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-2.5">
            <FolderArchive className="size-4 text-[#D4D4D4] shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium text-[#F5F5F5]">Direct Deploy</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-2.5">
            <SiGithub className="size-4 text-[#D4D4D4] shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium text-[#F5F5F5]">Connected GitHub</span>
          </div>
        </div>

        <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#F5F5F5]">Direct prod deploy</span>
            <span className="text-[11px] text-[#737373]">Agent keeps sandbox key</span>
          </div>
          <div className="flex items-center gap-2 pt-1 text-xs text-[#A3A3A3]">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#111111] px-2 py-1 text-[#E5E5E5]">
              <KeyRound className="size-3.5" aria-hidden="true" />
              Sandbox Key
            </span>
            <ArrowRight className="size-3.5 text-[#7950EE] shrink-0" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#7950EE] bg-[#111111] px-2 py-1 text-[#F5F5F5]">
              <Globe className="size-3.5" aria-hidden="true" />
              Live HTTPS
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#1C1C1C] bg-[#060606] p-4 space-y-3">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-3 space-y-1.5">
          <p className="text-[11px] font-medium text-[#A3A3A3]">Sandbox</p>
          <div className="flex items-center gap-1.5 text-xs text-[#F5F5F5]">
            <KeyRound className="size-3.5 text-[#A3A3A3] shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] truncate">sbx_...</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1 px-1">
          <span className="flex size-8 items-center justify-center rounded-lg border border-[#7950EE] bg-[#111111] text-[#F5F5F5]">
            <RefreshCw className="size-4" aria-hidden="true" />
          </span>
          <span className="text-[10px] font-medium text-[#A3A3A3]">Auto</span>
        </div>

        <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-3 space-y-1.5">
          <p className="text-[11px] font-medium text-[#F5F5F5]">Production</p>
          <div className="flex items-center gap-1.5 text-xs text-[#F5F5F5]">
            <Lock className="size-3.5 text-[#7950EE] shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] truncate">anon_...</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-[#1E1E1E] bg-[#0A0A0A] px-3 py-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#E5E5E5] truncate">
          <Globe className="size-3.5 text-[#7950EE] shrink-0" aria-hidden="true" />
          app.arcopscloud.tech
        </span>
        <span className="text-[11px] text-[#737373] shrink-0 ml-2">
          Automatic on deploy
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
 * ACT 2 EXPORT: 3-BEAT SCROLL STORY (id="story")
 * ============================================================================ */

export function ScrollPipeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const clickLockUntilRef = useRef<number>(0);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeBeat, setActiveBeat] = useState<0 | 1 | 2>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const elements = beatRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < clickLockUntilRef.current) return;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = entry.target.getAttribute("data-beat-index");
          if (idxAttr === null) continue;
          const parsed = Number(idxAttr);
          if (parsed === 0 || parsed === 1 || parsed === 2) {
            setActiveBeat((prev) => (prev === parsed ? prev : parsed));
          }
        }
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const focusBeat = (idx: 0 | 1 | 2) => {
    clickLockUntilRef.current = Date.now() + 650;
    setActiveBeat(idx);
    beatRefs.current[idx]?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#000000] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT 5 COLS: 3 Crisp Workflow Beats */}
          <div className="lg:col-span-5 relative lg:pl-8">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-2 bottom-2 w-px bg-[#1C1C1C]"
            />
            <motion.div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute -left-[0.5px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-[#7950EE]"
              style={
                shouldReduceMotion
                  ? { scaleY: 1 }
                  : { scaleY: smoothProgress }
              }
            />

            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#737373] mb-6 lg:mb-8">
              HOW IT WORKS
            </p>

            <div className="space-y-14 lg:space-y-28 lg:pb-8">
              {STORY_BEATS.map((beat, rawIdx) => {
                const idx = rawIdx as 0 | 1 | 2;
                const isFocused = idx === activeBeat;

                return (
                  <div
                    key={beat.step}
                    data-beat-index={idx}
                    ref={(el) => {
                      beatRefs.current[idx] = el;
                    }}
                    className={`transition-opacity duration-200 ${
                      isFocused
                        ? "opacity-100"
                        : "opacity-100 lg:opacity-40 hover:lg:opacity-75"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => focusBeat(idx)}
                      className="text-left space-y-3.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]/60 rounded-sm"
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-medium tabular-nums text-[#737373]">
                        <span className={isFocused ? "lg:text-[#F5F5F5]" : ""}>
                          {beat.step}
                        </span>
                        <span className="lg:hidden text-[#525252]">·</span>
                        <span className="lg:hidden text-[#A3A3A3]">
                          {beat.shortLabel}
                        </span>
                      </span>

                      <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold tracking-[-0.036em] leading-[1.1] text-[#F5F5F5]">
                        {beat.headline}
                      </h2>

                      <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
                        {beat.copy}
                      </p>

                      <div className="pt-1">
                        <code
                          className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                            isFocused
                              ? "border-[#2E2E2E] bg-[#0A0A0A] text-[#E5E5E5]"
                              : "border-[#1E1E1E] bg-[#0A0A0A] text-[#8A8A8A]"
                          }`}
                        >
                          {beat.artifact}
                        </code>
                      </div>
                    </button>

                    <div className="lg:hidden pt-6">
                      <MobileBeatCard index={idx} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT 7 COLS: Sticky Pure Flat 2D Stage */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24">
            <StickyBeatDiagram
              activeBeat={activeBeat}
              onSelectBeat={focusBeat}
              reducedMotion={shouldReduceMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
