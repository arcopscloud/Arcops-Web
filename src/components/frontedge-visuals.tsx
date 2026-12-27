"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  FolderArchive,
  Globe,
  KeyRound,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

type OriginMode = "zip" | "github";
export type GateStageId = "preview" | "swap" | "live";

type StackId = "frontend" | "fullstack" | "monorepo" | "backend";
type HeroNodeId = StackId | "js" | "frontedge" | "https";

const JS_STACKS: {
  id: StackId;
  category: string;
  frameworks: string;
  tag: string;
  y: number;
}[] = [
  {
    id: "frontend",
    category: "Frontend",
    frameworks: "Vite / React / Angular",
    tag: "SPA",
    y: 56,
  },
  {
    id: "fullstack",
    category: "Full-Stack",
    frameworks: "Next.js / Astro / SvelteKit",
    tag: "SSR",
    y: 132,
  },
  {
    id: "monorepo",
    category: "Monorepo",
    frameworks: "/frontend (Vite) + /backend (Express, Hono)",
    tag: "FULL-STACK",
    y: 208,
  },
  {
    id: "backend",
    category: "Backend APIs",
    frameworks: "Express / Hono / Fastify",
    tag: "API",
    y: 284,
  },
];

/* ============================================================================
 * 1. HERO ART: FULL JAVASCRIPT ECOSYSTEM ARCHITECTURE
 *    JS Root -> 4 Stack Patterns -> Frontedge -> Live HTTPS
 * ============================================================================ */
export function FrontedgeMeridianHero() {
  const [origin, setOrigin] = useState<OriginMode>("zip");
  const [selectedStack, setSelectedStack] = useState<StackId>("monorepo");
  const [hoveredNode, setHoveredNode] = useState<HeroNodeId | null>(null);
  const isZip = origin === "zip";

  const hoveredStack: StackId | null =
    hoveredNode === "frontend" ||
    hoveredNode === "fullstack" ||
    hoveredNode === "monorepo" ||
    hoveredNode === "backend"
      ? hoveredNode
      : null;

  const activeStack = hoveredStack ?? selectedStack;

  const isJsHovered = hoveredNode === "js";
  const isFrontedgeHovered = hoveredNode === "frontedge";
  const isHttpsHovered = hoveredNode === "https";
  const anyNodeActive = true;

  const isLeftPathLit = (id: StackId) =>
    isJsHovered || activeStack === id;
  const isRightPathLit = (id: StackId) =>
    isFrontedgeHovered || activeStack === id;
  const isConvergenceLit =
    isFrontedgeHovered || activeStack !== null;
  const isHttpsArrowLit =
    isFrontedgeHovered || isHttpsHovered || activeStack !== null;

  const liveDomain = isZip
    ? "app-a8f2.arcopscloud.tech"
    : "app.arcopscloud.tech";

  const renderLeftPath = (y: number) => {
    if (y === 170) return "M 112 170 L 182 170";
    const dy = y < 170 ? -8 : 8;
    return `M 112 170 L 138 170 Q 146 170 146 ${170 + dy} L 146 ${y - dy} Q 146 ${y} 154 ${y} L 182 ${y}`;
  };

  const renderRightPath = (y: number) => {
    return `M 486 ${y} C 524 ${y}, 524 170, 558 170`;
  };

  return (
    <div className="w-full space-y-5 select-none">
      {/* Hairline Origin Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1C1C1C]">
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
                ? "border-[#7950EE] text-[#F5F5F5]"
                : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
            }`}
          >
            <FolderArchive className="size-3.5" aria-hidden="true" />
            <span>Direct deploy</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isZip}
            onClick={() => setOrigin("github")}
            className={`relative inline-flex items-center gap-2 pb-3 -mb-px text-xs font-medium transition-colors duration-200 cursor-pointer border-b-2 ${
              !isZip
                ? "border-[#7950EE] text-[#F5F5F5]"
                : "border-transparent text-[#737373] hover:text-[#F5F5F5]"
            }`}
          >
            <SiGithub className="size-3.5" aria-hidden="true" />
            <span>GitHub repo</span>
          </button>
        </div>

        <div className="pb-3 text-xs font-mono text-[#A3A3A3] truncate">
          https://<span className="text-[#F5F5F5]">{liveDomain}</span>
        </div>
      </div>

      {/* Architectural Full-JS Topology */}
      <div className="w-full overflow-x-auto -mx-1 px-1 sm:mx-0 sm:px-0">
        <svg
          viewBox="0 0 960 340"
          className="w-full h-auto block min-w-[680px]"
          role="img"
          aria-label="Frontedge architecture diagram showing JavaScript connected to Frontend (Vite, React, Angular), Full-Stack (Next.js, Astro, SvelteKit), Monorepo (Express plus Vite), and Backend APIs (Express, Hono, Fastify), all converging into Frontedge and Live HTTPS"
        >
          {/* JS -> Stack branches */}
          {JS_STACKS.map((stack) => {
            const lit = isLeftPathLit(stack.id);
            return (
              <g key={`left-${stack.id}`}>
                <path
                  d={renderLeftPath(stack.y)}
                  fill="none"
                  stroke={lit ? "#7950EE" : anyNodeActive ? "#222222" : "#343434"}
                  strokeWidth={lit ? 1.5 : 1}
                  strokeLinecap="round"
                  className="transition-colors duration-200"
                />
                <polyline
                  points={`177,${stack.y - 3.5} 183,${stack.y} 177,${stack.y + 3.5}`}
                  fill="none"
                  stroke={lit ? "#7950EE" : anyNodeActive ? "#222222" : "#343434"}
                  strokeWidth={lit ? 1.5 : 1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-colors duration-200"
                />
              </g>
            );
          })}

          {/* Stack -> Frontedge convergence paths */}
          {JS_STACKS.map((stack) => {
            const lit = isRightPathLit(stack.id);
            return (
              <path
                key={`right-${stack.id}`}
                d={renderRightPath(stack.y)}
                fill="none"
                stroke={lit ? "#7950EE" : anyNodeActive ? "#222222" : "#343434"}
                strokeWidth={lit ? 1.5 : 1}
                strokeLinecap="round"
                className="transition-colors duration-200"
              />
            );
          })}

          {/* Convergence Arrowhead into Frontedge */}
          <polyline
            points="553,166 560,170 553,174"
            fill="none"
            stroke={isConvergenceLit ? "#7950EE" : "#4A4A4A"}
            strokeWidth={isConvergenceLit ? 1.5 : 1.1}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-colors duration-200"
          />

          {/* Frontedge -> Live HTTPS Arrow */}
          <line
            x1={724}
            y1={170}
            x2={770}
            y2={170}
            stroke={isHttpsArrowLit ? "#7950EE" : "#4A4A4A"}
            strokeWidth={isHttpsArrowLit ? 1.5 : 1.1}
            strokeLinecap="round"
            className="transition-colors duration-200"
          />
          <polyline
            points="764,166 771,170 764,174"
            fill="none"
            stroke={isHttpsArrowLit ? "#7950EE" : "#4A4A4A"}
            strokeWidth={isHttpsArrowLit ? 1.5 : 1.1}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-colors duration-200"
          />

          {/* Column 1: JavaScript Root Anchor */}
          <g
            tabIndex={0}
            aria-label="Highlight JavaScript root paths"
            onMouseEnter={() => setHoveredNode("js")}
            onMouseLeave={() => setHoveredNode(null)}
            onFocus={() => setHoveredNode("js")}
            onBlur={() => setHoveredNode(null)}
            className="cursor-pointer outline-none"
          >
            <rect
              x={24}
              y={126}
              width={88}
              height={88}
              rx={12}
              fill={isJsHovered ? "#141414" : "#0E0E0E"}
              stroke={isJsHovered || activeStack ? "#7950EE" : "#3A3A3A"}
              strokeWidth={1.25}
              className="transition-colors duration-200"
            />
            <text
              x={68}
              y={168}
              textAnchor="middle"
              fontSize={24}
              fontWeight={600}
              letterSpacing="-0.03em"
              fill="#F5F5F5"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              JS
            </text>
            <text
              x={68}
              y={192}
              textAnchor="middle"
              fontSize={10.5}
              fill={isJsHovered ? "#D4D4D4" : "#737373"}
              className="transition-colors duration-200"
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              JavaScript
            </text>
          </g>

          {/* Column 2: 4 Stack Pattern Rows */}
          {JS_STACKS.map((stack) => {
            const isHighlighted =
              activeStack === stack.id || isJsHovered || isFrontedgeHovered;
            const isLocked = selectedStack === stack.id;
            return (
              <g
                key={stack.id}
                role="button"
                tabIndex={0}
                aria-pressed={isLocked}
                aria-label={`Highlight ${stack.category}: ${stack.frameworks}`}
                onClick={() => setSelectedStack(stack.id)}
                onMouseEnter={() => setHoveredNode(stack.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onFocus={() => setHoveredNode(stack.id)}
                onBlur={() => setHoveredNode(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedStack(stack.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={186}
                  y={stack.y - 28}
                  width={300}
                  height={56}
                  rx={10}
                  fill={isHighlighted ? "#141414" : "#0B0B0B"}
                  stroke={isHighlighted ? "#7950EE" : "#242424"}
                  strokeWidth={isHighlighted ? 1.25 : 1}
                  className="transition-colors duration-200"
                />
                <text
                  x={204}
                  y={stack.y - 5}
                  fontSize={12.5}
                  fontWeight={500}
                  fill={isHighlighted ? "#F5F5F5" : "#D4D4D4"}
                  className="transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-sans, system-ui, sans-serif)",
                  }}
                >
                  {stack.category}
                </text>
                <text
                  x={468}
                  y={stack.y - 5}
                  textAnchor="end"
                  fontSize={10}
                  fill={isHighlighted ? "#A3A3A3" : "#525252"}
                  className="transition-colors duration-200"
                  style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  }}
                >
                  {stack.tag}
                </text>
                <text
                  x={204}
                  y={stack.y + 15}
                  fontSize={10.25}
                  fill={isHighlighted ? "#D4D4D4" : "#737373"}
                  className="transition-colors duration-200"
                  style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  }}
                >
                  {stack.frameworks}
                </text>
              </g>
            );
          })}

          {/* Column 3: Frontedge Core */}
          <g
            tabIndex={0}
            aria-label="Highlight Frontedge convergence paths"
            onMouseEnter={() => setHoveredNode("frontedge")}
            onMouseLeave={() => setHoveredNode(null)}
            onFocus={() => setHoveredNode("frontedge")}
            onBlur={() => setHoveredNode(null)}
            className="cursor-pointer outline-none"
          >
            <rect
              x={564}
              y={112}
              width={160}
              height={116}
              rx={12}
              fill={isFrontedgeHovered ? "#161616" : "#111111"}
              stroke={
                isFrontedgeHovered || isHttpsHovered || activeStack
                  ? "#7950EE"
                  : "#3A3A3A"
              }
              strokeWidth={1.25}
              className="transition-colors duration-200"
            />
            <g transform="translate(634, 128)" style={{ color: "#D4D4D4" }}>
              <KeyRound size={20} strokeWidth={1.75} />
            </g>
            <text
              x={644}
              y={172}
              textAnchor="middle"
              fontSize={13.5}
              fontWeight={500}
              fill="#F5F5F5"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Frontedge
            </text>
            <text
              x={644}
              y={192}
              textAnchor="middle"
              fontSize={10.5}
              fill="#A3A3A3"
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              {isZip ? "Direct deploy" : "GitHub repo"}
            </text>
            <text
              x={644}
              y={210}
              textAnchor="middle"
              fontSize={10}
              fill="#737373"
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              Sandbox → Prod
            </text>
          </g>

          {/* Column 4: Live HTTPS */}
          <g
            tabIndex={0}
            aria-label="Highlight Live HTTPS delivery path"
            onMouseEnter={() => setHoveredNode("https")}
            onMouseLeave={() => setHoveredNode(null)}
            onFocus={() => setHoveredNode("https")}
            onBlur={() => setHoveredNode(null)}
            className="cursor-pointer outline-none"
          >
            <rect
              x={776}
              y={112}
              width={160}
              height={116}
              rx={12}
              fill={isHttpsHovered ? "#161616" : "#111111"}
              stroke={isHttpsArrowLit ? "#7950EE" : "#3A3A3A"}
              strokeWidth={1.25}
              className="transition-colors duration-200"
            />
            <g transform="translate(846, 128)" style={{ color: "#F5F5F5" }}>
              <Globe size={20} strokeWidth={1.75} />
            </g>
            <text
              x={856}
              y={172}
              textAnchor="middle"
              fontSize={13.5}
              fontWeight={500}
              fill="#F5F5F5"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Live HTTPS
            </text>
            <text
              x={856}
              y={192}
              textAnchor="middle"
              fontSize={9.5}
              fill="#A3A3A3"
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              {liveDomain}
            </text>
            <text
              x={856}
              y={210}
              textAnchor="middle"
              fontSize={10}
              fill="#737373"
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              Auto TLS
            </text>
          </g>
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
  onStageChange,
}: {
  stage: GateStageId;
  onStageChange?: (stage: GateStageId) => void;
}) {
  const [hoveredCard, setHoveredCard] = useState<
    "preview" | "swap" | "blocked" | "live" | null
  >(null);

  const isPreview = stage === "preview";
  const isSwap = stage === "swap";
  const isLive = stage === "live";

  const leftRibbonLit =
    isPreview || isSwap || isLive || hoveredCard !== null;
  const blockRibbonLit =
    isSwap || hoveredCard === "blocked" || hoveredCard === "swap";
  const liveRibbonLit =
    isLive || hoveredCard === "live";

  const previewCardLit =
    isPreview || isSwap || isLive || hoveredCard === "preview";
  const swapCardLit =
    isSwap || isLive || hoveredCard === "swap" || hoveredCard === "live";
  const blockedCardLit = isSwap || hoveredCard === "blocked";
  const liveCardLit = isLive || hoveredCard === "live";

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

  const interactiveProps = (
    cardId: "preview" | "swap" | "blocked" | "live",
    targetStage: GateStageId,
    label: string,
  ) => ({
    onMouseEnter: () => {
      setHoveredCard(cardId);
      onStageChange?.(targetStage);
    },
    onMouseLeave: () => setHoveredCard(null),
    onFocus: () => setHoveredCard(cardId),
    onBlur: () => setHoveredCard(null),
    className: "cursor-pointer outline-none",
    ...(onStageChange
      ? {
          role: "button" as const,
          tabIndex: 0,
          "aria-pressed": stage === targetStage,
          "aria-label": label,
          onClick: () => onStageChange(targetStage),
          onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onStageChange(targetStage);
            }
          },
        }
      : {
          tabIndex: 0,
          "aria-label": label,
        }),
  });

  return (
    <div className="w-full select-none">
      <svg
        viewBox="0 0 690 310"
        className="w-full h-auto block"
        role="img"
        aria-label="Flat 2D three-stage security gate: Agent Direct deploy or GitHub deploy enters, server shifts sandbox access to production and scrubs private keys, and clean live production ships over HTTPS"
      >
        {/* Sandbox -> Gate Ribbon */}
        <path
          d={ribbons.left.body}
          fill={leftRibbonLit ? "#161616" : "#111111"}
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.left.leftStroke}
          fill="none"
          stroke={leftRibbonLit ? "#7950EE" : "#343434"}
          strokeWidth={leftRibbonLit ? 1.3 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.left.rightStroke}
          fill="none"
          stroke={leftRibbonLit ? "#7950EE" : "#2A2A2A"}
          strokeWidth={leftRibbonLit ? 1.3 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Gate -> Blocked Ribbon (Approved Dark Crimson) */}
        <path
          d={ribbons.toBlock.body}
          fill={blockRibbonLit ? "#141010" : "#111111"}
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toBlock.leftStroke}
          fill="none"
          stroke={blockRibbonLit ? "#DC2626" : "#2D2D2D"}
          strokeWidth={blockRibbonLit ? 1.25 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toBlock.rightStroke}
          fill="none"
          stroke={blockRibbonLit ? "#DC2626" : "#262626"}
          strokeWidth={blockRibbonLit ? 1.25 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Gate -> Live Prod Ribbon */}
        <path
          d={ribbons.toLive.body}
          fill={liveRibbonLit ? "#161616" : "#111111"}
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toLive.leftStroke}
          fill="none"
          stroke={liveRibbonLit ? "#7950EE" : "#2D2D2D"}
          strokeWidth={liveRibbonLit ? 1.3 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d={ribbons.toLive.rightStroke}
          fill="none"
          stroke={liveRibbonLit ? "#7950EE" : "#262626"}
          strokeWidth={liveRibbonLit ? 1.3 : 0.9}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Stage 01: Agent deploy */}
        <g
          {...interactiveProps(
            "preview",
            "preview",
            "Select stage 01: Agent deploys",
          )}
        >
          <rect
            x={24}
            y={104}
            width={158}
            height={102}
            rx={12}
            fill={previewCardLit ? "#161616" : "#111111"}
            stroke={previewCardLit ? "#7950EE" : "#262626"}
            strokeWidth={previewCardLit ? 1.3 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(93, 122)"
            style={{ color: previewCardLit ? "#F5F5F5" : "#A3A3A3" }}
          >
            <FolderArchive size={20} strokeWidth={1.75} />
          </g>
          <text
            x={103}
            y={166}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Agent deploy
          </text>
          <text
            x={103}
            y={186}
            textAnchor="middle"
            fontSize={10.5}
            fill="#A3A3A3"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            sbx_...
          </text>
        </g>

        {/* Stage 02: Center Key-Swap & Scrub Gate */}
        <g
          {...interactiveProps(
            "swap",
            "swap",
            "Select stage 02: Server shifts to prod",
          )}
        >
          <rect
            x={242}
            y={72}
            width={156}
            height={166}
            rx={14}
            fill={swapCardLit ? "#161616" : "#111111"}
            stroke={swapCardLit ? "#7950EE" : "#2E2E2E"}
            strokeWidth={swapCardLit ? 1.35 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(309, 102)"
            style={{ color: swapCardLit ? "#F5F5F5" : "#D4D4D4" }}
          >
            <KeyRound size={22} strokeWidth={1.75} />
          </g>
          <text
            x={320}
            y={150}
            textAnchor="middle"
            fontSize={13}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Shift &amp; scrub
          </text>
          <text
            x={320}
            y={174}
            textAnchor="middle"
            fontSize={10.5}
            fill="#A3A3A3"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Sandbox → Prod
          </text>
          <text
            x={320}
            y={196}
            textAnchor="middle"
            fontSize={10.5}
            fill="#737373"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Strip secrets
          </text>
        </g>

        {/* Blocked Tray: .env & Server Files (Approved Dark Crimson) */}
        <g
          {...interactiveProps(
            "blocked",
            "swap",
            "Inspect secrets blocked at stage 02",
          )}
        >
          <rect
            x={454}
            y={40}
            width={212}
            height={88}
            rx={12}
            fill={blockedCardLit ? "#141010" : "#111111"}
            stroke={blockedCardLit ? "#DC2626" : "#262626"}
            strokeWidth={blockedCardLit ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(472, 74)"
            style={{ color: blockedCardLit ? "#DC2626" : "#737373" }}
          >
            <ShieldAlert size={18} strokeWidth={1.75} />
          </g>
          <text
            x={500}
            y={78}
            fontSize={12.5}
            fontWeight={500}
            fill={blockedCardLit ? "#F5F5F5" : "#A3A3A3"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Secrets blocked
          </text>
          <text
            x={500}
            y={99}
            fontSize={10.5}
            fill={blockedCardLit ? "#DC2626" : "#737373"}
            className="transition-colors duration-200"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            sbx_ / admin_ / .env
          </text>
        </g>

        {/* Stage 03: Live in prod */}
        <g
          {...interactiveProps(
            "live",
            "live",
            "Select stage 03: Live in production",
          )}
        >
          <rect
            x={454}
            y={172}
            width={212}
            height={98}
            rx={12}
            fill={liveCardLit ? "#141414" : "#111111"}
            stroke={liveCardLit ? "#7950EE" : "#262626"}
            strokeWidth={liveCardLit ? 1.3 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(472, 208)"
            style={{ color: liveCardLit ? "#F5F5F5" : "#A3A3A3" }}
          >
            <Globe size={20} strokeWidth={1.75} />
          </g>
          <text
            x={502}
            y={216}
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Live in prod
          </text>
          <text
            x={502}
            y={236}
            fontSize={10.5}
            fill={liveCardLit ? "#D4D4D4" : "#737373"}
            className="transition-colors duration-200"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Zero code edits
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 3. MINIMAL ARCHITECTURAL DEPLOY VIEWER
 * ============================================================================ */
const PIPELINE_STEPS = [
  {
    id: 0,
    index: "01",
    title: "Bundle received",
    status: "0.4s",
    detail: "Direct deploy bundle or connected GitHub commit",
  },
  {
    id: 1,
    index: "02",
    title: "Private keys scrubbed",
    status: "Sanitized",
    detail:
      "Hardcoded private keys replaced and backend servers blocked before publish",
  },
  {
    id: 2,
    index: "03",
    title: "Access shifted to production",
    status: "Server",
    detail: "Deployed app runs on prod while agent stays in sandbox",
  },
  {
    id: 3,
    index: "04",
    title: "Live globally over HTTPS",
    status: "Live",
    detail: "Instant TLS on app.arcopscloud.tech",
  },
] as const;

type DeployNodeId = "bundle" | "scrub" | "blocked" | "shift" | "agent" | "live";

/**
 * 3. PURE FLAT 2D DEPLOY PIPELINE ILLUSTRATION (FLOATING ON #000000)
 *    Bundle -> Scrub (.env blocked) -> Key Shift (Agent stays in Sandbox) -> Live HTTPS
 */
export function FrontedgeDeploymentViewer() {
  const [hovered, setHovered] = useState<DeployNodeId | null>(null);

  const litBundleToScrub =
    hovered === "bundle" || hovered === "scrub" || hovered === "live";
  const litScrubToBlocked = hovered === "scrub" || hovered === "blocked";
  const litScrubToShift =
    hovered === "scrub" || hovered === "shift" || hovered === "live";
  const litShiftToAgent = hovered === "shift" || hovered === "agent";
  const litShiftToLive = hovered === "shift" || hovered === "live";

  return (
    <div className="w-full overflow-x-auto -mx-1 px-1 sm:mx-0 sm:px-0 select-none">
      <svg
        viewBox="0 0 960 284"
        className="w-full h-auto block min-w-[680px]"
        role="img"
        aria-label="Direct production deploy diagram: Bundle received, private keys and .env scrubbed, sandbox key shifted to production while AI agent stays in sandbox, live globally over HTTPS at app.arcopscloud.tech"
      >
        {/* Arrow 1: Bundle -> Scrub */}
        <line
          x1={206}
          y1={84}
          x2={252}
          y2={84}
          stroke={litBundleToScrub ? "#7950EE" : "#343434"}
          strokeWidth={litBundleToScrub ? 1.5 : 1.1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <polyline
          points="246,80 253,84 246,88"
          fill="none"
          stroke={litBundleToScrub ? "#7950EE" : "#343434"}
          strokeWidth={litBundleToScrub ? 1.5 : 1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />

        {/* Arrow 2: Scrub -> Key Shift */}
        <line
          x1={444}
          y1={84}
          x2={490}
          y2={84}
          stroke={litScrubToShift ? "#7950EE" : "#343434"}
          strokeWidth={litScrubToShift ? 1.5 : 1.1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <polyline
          points="484,80 491,84 484,88"
          fill="none"
          stroke={litScrubToShift ? "#7950EE" : "#343434"}
          strokeWidth={litScrubToShift ? 1.5 : 1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />

        {/* Arrow 3: Key Shift -> Live HTTPS */}
        <line
          x1={682}
          y1={84}
          x2={728}
          y2={84}
          stroke={litShiftToLive ? "#7950EE" : "#343434"}
          strokeWidth={litShiftToLive ? 1.5 : 1.1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <polyline
          points="722,80 729,84 722,88"
          fill="none"
          stroke={litShiftToLive ? "#7950EE" : "#343434"}
          strokeWidth={litShiftToLive ? 1.5 : 1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />

        {/* Downward Crimson Drop: Scrub -> Secrets Blocked */}
        <line
          x1={350}
          y1={140}
          x2={350}
          y2={182}
          stroke={litScrubToBlocked ? "#DC2626" : "#4A2020"}
          strokeWidth={litScrubToBlocked ? 1.5 : 1.1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <polyline
          points="346,176 350,183 354,176"
          fill="none"
          stroke={litScrubToBlocked ? "#DC2626" : "#4A2020"}
          strokeWidth={litScrubToBlocked ? 1.5 : 1.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />

        {/* Downward Isolation Link: Key Shift -> AI Agent stays in Sandbox */}
        <line
          x1={588}
          y1={140}
          x2={588}
          y2={182}
          stroke={litShiftToAgent ? "#7950EE" : "#2E2E2E"}
          strokeWidth={litShiftToAgent ? 1.4 : 1}
          strokeDasharray="4 4"
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* STAGE 1: Bundle Received */}
        <g
          onMouseEnter={() => setHovered("bundle")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={20}
            y={28}
            width={186}
            height={112}
            rx={12}
            fill={hovered === "bundle" ? "#141414" : "#0B0B0B"}
            stroke={litBundleToScrub ? "#7950EE" : "#262626"}
            strokeWidth={litBundleToScrub ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(104, 46)"
            style={{ color: litBundleToScrub ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <FolderArchive size={18} strokeWidth={1.75} />
          </g>
          <text
            x={113}
            y={86}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Bundle received
          </text>
          <text
            x={113}
            y={106}
            textAnchor="middle"
            fontSize={10}
            fill="#737373"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Direct deploy / GitHub
          </text>
          <text
            x={113}
            y={122}
            textAnchor="middle"
            fontSize={9.5}
            fill="#525252"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            sbx_...
          </text>
        </g>

        {/* STAGE 2: Private Keys Scrubbed */}
        <g
          onMouseEnter={() => setHovered("scrub")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={256}
            y={28}
            width={188}
            height={112}
            rx={12}
            fill={hovered === "scrub" ? "#141414" : "#0B0B0B"}
            stroke={
              litBundleToScrub || litScrubToShift ? "#7950EE" : "#262626"
            }
            strokeWidth={litBundleToScrub || litScrubToShift ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(341, 46)"
            style={{
              color:
                litBundleToScrub || litScrubToShift ? "#F5F5F5" : "#A3A3A3",
            }}
            className="transition-colors duration-200"
          >
            <ShieldAlert size={18} strokeWidth={1.75} />
          </g>
          <text
            x={350}
            y={86}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Secrets scrubbed
          </text>
          <text
            x={350}
            y={106}
            textAnchor="middle"
            fontSize={10}
            fill="#737373"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Strip .env &amp; keys
          </text>
          <text
            x={350}
            y={122}
            textAnchor="middle"
            fontSize={9.5}
            fill="#525252"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Sanitized before publish
          </text>
        </g>

        {/* DROP NODE: Secrets Blocked (Crimson) */}
        <g
          onMouseEnter={() => setHovered("blocked")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={256}
            y={186}
            width={188}
            height={74}
            rx={10}
            fill={litScrubToBlocked ? "#141010" : "#0E0A0A"}
            stroke={litScrubToBlocked ? "#991B1B" : "#4A2020"}
            strokeWidth={litScrubToBlocked ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <text
            x={350}
            y={216}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={500}
            fill={litScrubToBlocked ? "#F5F5F5" : "#D4D4D4"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Secrets blocked
          </text>
          <text
            x={350}
            y={238}
            textAnchor="middle"
            fontSize={9.5}
            fill={litScrubToBlocked ? "#DC2626" : "#8C4A4A"}
            className="transition-colors duration-200"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            .env · admin_ · server keys
          </text>
        </g>

        {/* STAGE 3: Access Shifted to Production */}
        <g
          onMouseEnter={() => setHovered("shift")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={494}
            y={28}
            width={188}
            height={112}
            rx={12}
            fill={hovered === "shift" ? "#141414" : "#0B0B0B"}
            stroke={
              litScrubToShift || litShiftToLive ? "#7950EE" : "#262626"
            }
            strokeWidth={litScrubToShift || litShiftToLive ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(579, 46)"
            style={{
              color:
                litScrubToShift || litShiftToLive ? "#F5F5F5" : "#A3A3A3",
            }}
            className="transition-colors duration-200"
          >
            <KeyRound size={18} strokeWidth={1.75} />
          </g>
          <text
            x={588}
            y={86}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Access shifted
          </text>
          <text
            x={588}
            y={106}
            textAnchor="middle"
            fontSize={10}
            fill="#A3A3A3"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            sbx_... → prod
          </text>
          <text
            x={588}
            y={122}
            textAnchor="middle"
            fontSize={9.5}
            fill="#525252"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Server-side swap
          </text>
        </g>

        {/* ISOLATION NODE: AI Agent stays in Sandbox */}
        <g
          onMouseEnter={() => setHovered("agent")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={494}
            y={186}
            width={188}
            height={74}
            rx={10}
            fill={litShiftToAgent ? "#121212" : "#0A0A0A"}
            stroke={litShiftToAgent ? "#7950EE" : "#222222"}
            strokeWidth={litShiftToAgent ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <text
            x={588}
            y={216}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={500}
            fill={litShiftToAgent ? "#F5F5F5" : "#A3A3A3"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            AI agent isolated
          </text>
          <text
            x={588}
            y={238}
            textAnchor="middle"
            fontSize={9.5}
            fill="#737373"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Stays in Sandbox only
          </text>
        </g>

        {/* STAGE 4: Live Globally over HTTPS */}
        <g
          onMouseEnter={() => setHovered("live")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={732}
            y={28}
            width={208}
            height={112}
            rx={12}
            fill={hovered === "live" ? "#161616" : "#101010"}
            stroke={litShiftToLive ? "#7950EE" : "#3A3A3A"}
            strokeWidth={1.25}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(827, 46)"
            style={{ color: "#F5F5F5" }}
          >
            <Globe size={18} strokeWidth={1.75} />
          </g>
          <text
            x={836}
            y={86}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Live over HTTPS
          </text>
          <text
            x={836}
            y={106}
            textAnchor="middle"
            fontSize={9.5}
            fill="#A3A3A3"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            app.arcopscloud.tech
          </text>
          <text
            x={836}
            y={122}
            textAnchor="middle"
            fontSize={9.5}
            fill="#737373"
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            Prod DB · Files · Auth
          </text>
        </g>
      </svg>
    </div>
  );
}
