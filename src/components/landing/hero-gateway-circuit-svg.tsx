"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Database,
  Globe,
  Heart,
  Image as ImageIcon,
  KeyRound,
  Users,
  Zap,
} from "lucide-react";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiClaude,
  SiCursor,
  SiGithub,
  SiJavascript,
  SiModelcontextprotocol,
  SiMongodb,
  SiRedis,
  SiReplit,
  SiStripe,
  SiV0,
  SiWindsurf,
} from "react-icons/si";

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

/** Minimal geometric vector-cube glyph for Vector Search (shared across landing & DBMux components) */
export function VectorGlyph({
  className = "size-4",
  ...props
}: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <polygon
        points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 3V9.8M20 7.5L14 11M4 7.5L10 11M12 14.2V21"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/* ============================================================================
 * BORDERLESS FLAT 2D VECTOR ARCHITECTURE DIAGRAM (ONE CLOUD · TWO KEYS)
 * ============================================================================ */

type IngressHover = "sandbox" | "production" | null;

interface ServiceNode {
  id: string;
  title: string;
  href: string;
  y: number;
  renderIcon: () => React.ReactNode;
}

const SERVICE_NODES: ServiceNode[] = [
  {
    id: "dbmux",
    title: "Database",
    href: "/dbmux",
    y: 35,
    renderIcon: () => <Database size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "buckstream",
    title: "Media & Files",
    href: "/buckstream",
    y: 95,
    renderIcon: () => <ImageIcon size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "arcauth",
    title: "Auth & Checkout",
    href: "/arcauth",
    y: 155,
    renderIcon: () => <Users size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "paperplane",
    title: "Email / Mobile OTP",
    href: "/paperplane",
    y: 215,
    renderIcon: () => (
      <image
        href="/paperplane.png"
        x={-1}
        y={-1}
        width={18}
        height={18}
        preserveAspectRatio="xMidYMid meet"
      />
    ),
  },
  {
    id: "frontedge",
    title: "App Deploy",
    href: "/frontedge",
    y: 275,
    renderIcon: () => <Globe size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
];

const ECOSYSTEM_STRIP = [
  { name: "Cursor", Icon: SiCursor },
  { name: "Claude Code", Icon: SiClaude },
  { name: "Codex / MCP", Icon: SiModelcontextprotocol },
  { name: "Windsurf", Icon: SiWindsurf },
  { name: "v0", Icon: SiV0 },
  { name: "Bolt", Icon: Zap },
  { name: "Lovable", Icon: Heart },
  { name: "Replit", Icon: SiReplit },
  { name: "Postgres", Icon: BiLogoPostgresql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Redis", Icon: SiRedis },
  { name: "Stripe", Icon: SiStripe },
  { name: "GitHub", Icon: SiGithub },
  { name: "JavaScript", Icon: SiJavascript },
] as const;

export function HeroGatewayCircuitSVG() {
  const reducedMotion = Boolean(useReducedMotion());
  const [hoveredIngress, setHoveredIngress] = useState<IngressHover>(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const sandboxAccent = hoveredIngress !== "production";
  const prodAccent = hoveredIngress === "production";

  return (
    <div className="w-full space-y-6">
      {/* Borderless Flat 2D Vector Diagram Floating Directly on #000000 (Single Unified View) */}
      <div className="w-full max-w-5xl mx-auto select-none">
        <svg
          className="block w-full h-auto overflow-visible"
          viewBox="0 0 960 310"
          role="img"
          aria-label="Arcops 1-Click Cloud architecture connecting AI Agent on Sandbox key and Your App on Prod keys through one Arcops hub to Database, Media & Files, Auth & Checkout, Email / Mobile OTP, and App Deploy"
        >
          {/* Left -> Center Smooth 2D Bézier Curves (Both Visible Together) */}
          <motion.path
            d="M 244 82 C 338 82, 338 155, 432 155"
            fill="none"
            stroke={sandboxAccent ? "#7950EE" : "#2E2E2E"}
            strokeWidth={sandboxAccent ? 1.55 : 1.2}
            strokeLinecap="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: SMOOTH_EASE }}
          />
          <motion.path
            d="M 244 228 C 338 228, 338 155, 432 155"
            fill="none"
            stroke={prodAccent ? "#7950EE" : "#484848"}
            strokeWidth={prodAccent ? 1.55 : 1.25}
            strokeLinecap="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.06, ease: SMOOTH_EASE }}
          />

          {/* Center -> Right 5 Smooth Fan-Out 2D Bézier Curves */}
          {SERVICE_NODES.map((node, idx) => {
            const isHighlighted = hoveredService === node.id;
            return (
              <motion.path
                key={`curve-${node.id}`}
                d={`M 528 155 C 628 155, 628 ${node.y}, 728 ${node.y}`}
                fill="none"
                stroke={isHighlighted ? "#7950EE" : "#2E2E2E"}
                strokeWidth={isHighlighted ? 1.6 : 1.2}
                strokeLinecap="round"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : 0.06 * idx,
                  ease: SMOOTH_EASE,
                }}
              />
            );
          })}

          {/* Crisp Terminal Dots (Zero Arrowheads, Zero Dashes) */}
          <circle cx={244} cy={82} r={2.5} fill={sandboxAccent ? "#7950EE" : "#444444"} />
          <circle cx={244} cy={228} r={2.5} fill={prodAccent ? "#7950EE" : "#525252"} />
          <circle cx={432} cy={155} r={2.5} fill="#7950EE" />
          <circle cx={528} cy={155} r={2.5} fill="#7950EE" />
          {SERVICE_NODES.map((node) => (
            <circle
              key={`dot-${node.id}`}
              cx={728}
              cy={node.y}
              r={2.5}
              fill={hoveredService === node.id ? "#7950EE" : "#525252"}
            />
          ))}

          {/* LEFT COLUMN: Both Lanes Visible Together — AI Agent (Sandbox) & Your App (Production) */}
          <g
            onMouseEnter={() => setHoveredIngress("sandbox")}
            onMouseLeave={() => setHoveredIngress(null)}
            style={{ cursor: "default" }}
          >
            <rect
              x={56}
              y={52}
              width={188}
              height={60}
              rx={12}
              fill="#0A0A0A"
              stroke={hoveredIngress === "sandbox" ? "#444444" : "#262626"}
              strokeWidth={1.15}
            />
            <rect
              x={68}
              y={65}
              width={34}
              height={34}
              rx={8}
              fill="#161616"
              stroke="#262626"
              strokeWidth={1}
            />
            <g transform="translate(77, 74)" style={{ color: "#F5F5F5" }}>
              <SiCursor size={16} aria-hidden="true" />
            </g>
            <text
              x={114}
              y={78}
              fontSize={13}
              fontWeight={500}
              fill="#F5F5F5"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              AI Agent
            </text>
            <text
              x={114}
              y={95}
              fontSize={11}
              fill="#737373"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Sandbox key
            </text>
          </g>

          <text
            x={150}
            y={159}
            textAnchor="middle"
            fontSize={11}
            fontWeight={500}
            fill="#666666"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Identical workspaces
          </text>

          <g
            onMouseEnter={() => setHoveredIngress("production")}
            onMouseLeave={() => setHoveredIngress(null)}
            style={{ cursor: "default" }}
          >
            <rect
              x={56}
              y={198}
              width={188}
              height={60}
              rx={12}
              fill="#0A0A0A"
              stroke={hoveredIngress === "production" ? "#444444" : "#262626"}
              strokeWidth={1.15}
            />
            <rect
              x={68}
              y={211}
              width={34}
              height={34}
              rx={8}
              fill="#161616"
              stroke="#262626"
              strokeWidth={1}
            />
            <g transform="translate(77, 220)" style={{ color: "#F7DF1E" }}>
              <SiJavascript size={16} aria-hidden="true" />
            </g>
            <text
              x={114}
              y={224}
              fontSize={13}
              fontWeight={500}
              fill="#F5F5F5"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Your App
            </text>
            <text
              x={114}
              y={241}
              fontSize={11}
              fill="#737373"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Prod keys
            </text>
          </g>

          {/* CENTER: 1 Clean Geometric Arcops Hub Tile (96x96, rx=20) */}
          <g>
            <rect
              x={432}
              y={107}
              width={96}
              height={96}
              rx={20}
              fill="#0A0A0A"
              stroke="#7950EE"
              strokeWidth={1.25}
            />
            <rect
              x={461}
              y={124}
              width={38}
              height={38}
              rx={10}
              fill="#161616"
              stroke="#262626"
              strokeWidth={1}
            />
            <g transform="translate(471, 134)" style={{ color: "#F5F5F5" }}>
              <KeyRound size={18} strokeWidth={1.75} aria-hidden="true" />
            </g>
            <text
              x={480}
              y={185}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={500}
              fill="#F5F5F5"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Arcops
            </text>
            <text
              x={480}
              y={224}
              textAnchor="middle"
              fontSize={11}
              fontWeight={500}
              fill="#737373"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Isolated workspaces
            </text>
          </g>

          {/* RIGHT COLUMN: 5 Minimal Upright Clickable Icon Rows */}
          {SERVICE_NODES.map((node) => {
            const isHovered = hoveredService === node.id;
            return (
              <a
                key={node.id}
                href={node.href}
                onMouseEnter={() => setHoveredService(node.id)}
                onMouseLeave={() => setHoveredService(null)}
                onFocus={() => setHoveredService(node.id)}
                onBlur={() => setHoveredService(null)}
              >
                <rect
                  x={728}
                  y={node.y - 22}
                  width={196}
                  height={44}
                  rx={10}
                  fill="#0A0A0A"
                  stroke={isHovered ? "#3A3A3A" : "#262626"}
                  strokeWidth={1.1}
                />
                <rect
                  x={736}
                  y={node.y - 15}
                  width={30}
                  height={30}
                  rx={7}
                  fill="#161616"
                  stroke="#262626"
                  strokeWidth={1}
                />
                <g
                  transform={`translate(743, ${node.y - 8})`}
                  style={{ color: isHovered ? "#F5F5F5" : "#D4D4D4" }}
                >
                  {node.renderIcon()}
                </g>
                <text
                  x={778}
                  y={node.y + 4.5}
                  fontSize={13}
                  fontWeight={500}
                  fill={isHovered ? "#FFFFFF" : "#F5F5F5"}
                  style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
                >
                  {node.title}
                </text>
              </a>
            );
          })}
        </svg>
      </div>

      {/* Quiet Label + Edge-Faded Infinite Logo Marquee */}
      <div className="space-y-4 pt-2">
        <p className="text-center text-xs tracking-tight text-[#737373]">
          Works with the agents and stack you already use
        </p>

        <div
          aria-label="Supported coding agents and cloud stack"
          className="arcops-marquee relative w-full max-w-4xl mx-auto overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]"
        >
          <div className="arcops-marquee-track items-center gap-x-10 pr-10">
            {[...ECOSYSTEM_STRIP, ...ECOSYSTEM_STRIP].map((item, idx) => {
              const Icon = item.Icon;
              const isDuplicate = idx >= ECOSYSTEM_STRIP.length;
              return (
                <div
                  key={`${item.name}-${idx}`}
                  aria-hidden={isDuplicate ? true : undefined}
                  className="inline-flex shrink-0 items-center gap-2 text-[13px] font-medium tracking-tight text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                >
                  <Icon
                    className="size-4 text-[#737373]"
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
