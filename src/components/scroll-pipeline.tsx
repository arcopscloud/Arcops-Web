"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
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
  headline: string;
  copy: string;
}

const STORY_BEATS: StoryBeat[] = [
  {
    step: "01",
    headline: "One Sandbox key, full backend",
    copy: "Your agent gets an always-living DB, file storage, auth, and checkout, completely isolated from production.",
  },
  {
    step: "02",
    headline: "Ship straight to prod",
    copy: "Ship with Direct deploy or your connected GitHub repo with zero staging glue.",
  },
  {
    step: "03",
    headline: "Production shifts automatically",
    copy: "On deploy, the server shifts your app to live production while your agent stays locked in its sandbox.",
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
  return (
    <g>
      <path d={ribbon.body} fill="#0F0C16" stroke="none" />
      <path
        d={ribbon.leftStroke}
        fill="none"
        stroke="#241F30"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d={ribbon.rightStroke}
        fill="none"
        stroke="#241F30"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <motion.path
        d={ribbon.centerLine}
        fill="none"
        stroke={accent ? "#8B67F2" : "#4A4160"}
        strokeWidth={accent ? 1.4 : 1.15}
        strokeLinecap="round"
        initial={reducedMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: reducedMotion || inView ? 1 : 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.55,
          delay: reducedMotion || !inView ? 0 : delay,
          ease: SMOOTH_EASE,
        }}
      />
      {inView && (
        <path
          d={ribbon.centerLine}
          className={accent ? "arc-flow-pulse" : "arc-flow-pulse-soft"}
          stroke={accent ? "#DCD0FC" : "#B99DF7"}
          strokeWidth={accent ? 1.75 : 1.15}
          style={{ animationDelay: `${delay}s` }}
        />
      )}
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
  return (
    <g aria-label="One Sandbox Key unlocks an always-living workspace with Database, Files, Auth and Checkout, and Production Deploy">
      <BeatRibbon
        ribbon={B1_RIBBON}
        reducedMotion={reducedMotion}
        delay={0.06}
        accent
        inView={inView}
      />
      <circle cx={258} cy={210} r={3} fill="#7950EE" />

      {/* Left Key Card */}
      <rect
        x={36}
        y={144}
        width={140}
        height={132}
        rx={14}
        fill="#0A0A0A"
        stroke="#262626"
        strokeWidth={1.1}
      />
      <ScreenPin at={[106, 194]} lift={0} size={42} iconSize={20}>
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

      {/* Right Always-Living Workspace Card */}
      <rect
        x={258}
        y={56}
        width={346}
        height={308}
        rx={16}
        fill="#0A0A0A"
        stroke="#262626"
        strokeWidth={1.1}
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

      <ScreenPin
        at={[348, 162]}
        lift={0}
        size={40}
        iconSize={19}
        label="Database"
        labelPos="bottom"
      >
        <BiLogoPostgresql size={19} aria-hidden="true" />
      </ScreenPin>
      <ScreenPin
        at={[512, 162]}
        lift={0}
        size={40}
        iconSize={19}
        label="Media & Files"
        labelPos="bottom"
      >
        <ImageIcon size={19} strokeWidth={1.75} aria-hidden="true" />
      </ScreenPin>
      <ScreenPin
        at={[348, 258]}
        lift={0}
        size={40}
        iconSize={19}
        label="Auth + Checkout"
        labelPos="bottom"
      >
        <Users size={19} strokeWidth={1.75} aria-hidden="true" />
      </ScreenPin>
      <ScreenPin
        at={[512, 258]}
        lift={0}
        size={40}
        iconSize={19}
        label="Prod Deploy"
        labelPos="bottom"
      >
        <Globe size={19} strokeWidth={1.75} aria-hidden="true" />
      </ScreenPin>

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
  );
}

function BeatPreviewDeployScene({
  reducedMotion,
  inView = true,
}: {
  reducedMotion: boolean;
  inView?: boolean;
}) {
  return (
    <g aria-label="Agent triggers Direct deploy or points to a connected GitHub repo while holding only its Sandbox key">
      <BeatRibbon ribbon={B2_RIBBON_ZIP} reducedMotion={reducedMotion} delay={0.05} inView={inView} />
      <BeatRibbon ribbon={B2_RIBBON_GH} reducedMotion={reducedMotion} delay={0.16} inView={inView} />
      <circle cx={314} cy={178} r={3} fill="#737373" />
      <circle cx={314} cy={242} r={3} fill="#737373" />

      {/* Left Top: Direct Deploy Card */}
      <rect
        x={38}
        y={74}
        width={174}
        height={112}
        rx={14}
        fill="#0A0A0A"
        stroke="#262626"
        strokeWidth={1.1}
      />
      <ScreenPin
        at={[125, 118]}
        lift={0}
        size={40}
        iconSize={19}
        label="Direct Deploy"
        labelPos="bottom"
      >
        <FolderArchive size={19} strokeWidth={1.75} aria-hidden="true" />
      </ScreenPin>

      {/* Left Bottom: Connected GitHub Card */}
      <rect
        x={38}
        y={234}
        width={174}
        height={112}
        rx={14}
        fill="#0A0A0A"
        stroke="#262626"
        strokeWidth={1.1}
      />
      <ScreenPin
        at={[125, 278]}
        lift={0}
        size={40}
        iconSize={19}
        label="Connected GitHub"
        labelPos="bottom"
      >
        <SiGithub size={19} aria-hidden="true" />
      </ScreenPin>

      {/* Right: Live Preview Deployment Card */}
      <rect
        x={314}
        y={84}
        width={290}
        height={252}
        rx={16}
        fill="#0A0A0A"
        stroke="#7950EE"
        strokeWidth={1.35}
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

      <line x1={418} y1={208} x2={500} y2={208} stroke="#2E2E2E" strokeWidth={1.2} />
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
  );
}

function BeatAutoSwapScene({
  reducedMotion,
  inView = true,
}: {
  reducedMotion: boolean;
  inView?: boolean;
}) {
  return (
    <g aria-label="On deploy, ArcOps server automatically swaps the Sandbox key for Production keys while the agent keeps only its Sandbox key">
      <BeatRibbon ribbon={B3_RIBBON_IN} reducedMotion={reducedMotion} delay={0.05} inView={inView} />
      <BeatRibbon ribbon={B3_RIBBON_OUT} reducedMotion={reducedMotion} delay={0.22} accent inView={inView} />
      <circle cx={264} cy={210} r={3} fill="#737373" />
      <circle cx={432} cy={210} r={3} fill="#7950EE" />

      {/* Left: Sandbox Box */}
      <rect
        x={36}
        y={108}
        width={158}
        height={204}
        rx={14}
        fill="#0A0A0A"
        stroke="#262626"
        strokeWidth={1.1}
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
        label="Sandbox Key"
        labelPos="bottom"
      >
        <KeyRound size={20} strokeWidth={1.75} aria-hidden="true" />
      </ScreenPin>

      {/* Center: Auto Key Swap Gate */}
      <rect
        x={264}
        y={84}
        width={112}
        height={252}
        rx={14}
        fill="#0A0A0A"
        stroke="#7950EE"
        strokeWidth={1.35}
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

      {/* Right: Production Box */}
      <rect
        x={432}
        y={92}
        width={172}
        height={236}
        rx={14}
        fill="#0A0A0A"
        stroke="#262626"
        strokeWidth={1.1}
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
        label="Live Production"
        labelPos="bottom"
      >
        <Globe size={18} strokeWidth={1.75} aria-hidden="true" />
      </ScreenPin>
    </g>
  );
}

/* ============================================================================
 * UNIFIED STICKY BORDERLESS STAGE
 * ============================================================================ */

function StickyBeatDiagram({
  activeBeat,
  progress,
  reducedMotion,
}: {
  activeBeat: 0 | 1 | 2;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const stageInView = useInView(stageRef, { once: true, amount: 0.45 });
  const scrubWidth = useTransform(progress, [0, 1], [0.1, 1]);

  return (
    <div ref={stageRef} className="w-full select-none">
      <div className="mb-4 h-px w-full bg-[#1C1C1C] overflow-hidden">
        <motion.div
          className="h-full w-full origin-left bg-[#7950EE]"
          style={reducedMotion ? { scaleX: 1 } : { scaleX: scrubWidth }}
        />
      </div>

      <div className="w-full">
        <svg
          className="block w-full h-auto overflow-visible"
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          role="img"
          aria-label={STORY_BEATS[activeBeat]?.headline ?? "3-step ArcOps workflow"}
        >
          <AnimatePresence mode="wait">
            <motion.g
              key={activeBeat}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: SMOOTH_EASE }}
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

function MobileBeatDiagram({
  index,
  reducedMotion,
}: {
  index: 0 | 1 | 2;
  reducedMotion: boolean;
}) {
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileInView = useInView(mobileRef, { once: true, amount: 0.4 });

  return (
    <div ref={mobileRef} className="w-full select-none">
      <svg
        className="block w-full h-auto overflow-visible"
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        role="img"
        aria-label={STORY_BEATS[index]?.headline}
      >
        {index === 0 && (
          <BeatSandboxKeyScene reducedMotion={reducedMotion} inView={mobileInView} />
        )}
        {index === 1 && (
          <BeatPreviewDeployScene reducedMotion={reducedMotion} inView={mobileInView} />
        )}
        {index === 2 && (
          <BeatAutoSwapScene reducedMotion={reducedMotion} inView={mobileInView} />
        )}
      </svg>
    </div>
  );
}

/* ============================================================================
 * ACT 2 EXPORT: 3-BEAT SCROLL STORY (id="story")
 * ============================================================================ */

export function ScrollPipeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeBeat, setActiveBeat] = useState<0 | 1 | 2>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 28%", "end 25%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextBeat: 0 | 1 | 2 = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setActiveBeat((prev) => (prev === nextBeat ? prev : nextBeat));
  });

  const focusBeat = (idx: 0 | 1 | 2) => {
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
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT 5 COLS: 3 Crisp Workflow Beats */}
          <div className="lg:col-span-5 relative pl-6 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-px bg-[#1C1C1C]"
            />
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -left-[1px] top-2 bottom-2 w-[3px] h-[calc(100%-16px)] overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 3 100"
            >
              <motion.line
                x1="1.5"
                y1="0"
                x2="1.5"
                y2="100"
                stroke="#7950EE"
                strokeWidth="2.2"
                strokeLinecap="round"
                style={
                  shouldReduceMotion
                    ? { pathLength: 1 }
                    : { pathLength: smoothProgress }
                }
              />
            </svg>

            <div className="space-y-16 lg:space-y-44 lg:py-10">
              {STORY_BEATS.map((beat, rawIdx) => {
                const idx = rawIdx as 0 | 1 | 2;
                const isFocused = idx === activeBeat;

                return (
                  <div
                    key={beat.step}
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
                      className="text-left space-y-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50 rounded-sm"
                    >
                      <span className="block text-xs font-medium text-[#737373] tabular-nums">
                        {beat.step}
                      </span>

                      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.036em] leading-[1.1] text-[#F5F5F5]">
                        {beat.headline}
                      </h2>

                      <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
                        {beat.copy}
                      </p>
                    </button>

                    <div className="lg:hidden pt-8">
                      <MobileBeatDiagram
                        index={idx}
                        reducedMotion={shouldReduceMotion}
                      />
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
              progress={smoothProgress}
              reducedMotion={shouldReduceMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
