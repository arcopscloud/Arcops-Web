"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Database,
  Globe,
  Image as ImageIcon,
  KeyRound,
  Users,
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
  SiStripe,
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
    y: 45,
    renderIcon: () => <Database size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "buckstream",
    title: "Media & Files",
    href: "/buckstream",
    y: 105,
    renderIcon: () => <ImageIcon size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "arcauth",
    title: "Auth & Checkout",
    href: "/arcauth",
    y: 165,
    renderIcon: () => <Users size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "frontedge",
    title: "Direct Deploy",
    href: "/frontedge",
    y: 225,
    renderIcon: () => <Globe size={16} strokeWidth={1.75} aria-hidden="true" />,
  },
];

const ECOSYSTEM_STRIP = [
  { name: "Cursor", Icon: SiCursor },
  { name: "Claude Code", Icon: SiClaude },
  { name: "Codex / MCP", Icon: SiModelcontextprotocol },
  { name: "Postgres", Icon: BiLogoPostgresql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Redis", Icon: SiRedis },
  { name: "Stripe", Icon: SiStripe },
  { name: "GitHub", Icon: SiGithub },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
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
          viewBox="0 0 960 270"
          role="img"
          aria-label="ArcOps 1-Click Cloud architecture connecting AI Agent on Sandbox key and Your App on Prod keys through one ArcOps hub to Database, Media & Files, Auth & Checkout, and Direct Deploy"
        >
          {/* Left -> Center Smooth 2D Bézier Curves (Both Visible Together) */}
          <motion.path
            d="M 244 82 C 338 82, 338 135, 432 135"
            fill="none"
            stroke={sandboxAccent ? "#8B67F2" : "#282235"}
            strokeWidth={sandboxAccent ? 1.55 : 1.2}
            strokeLinecap="round"
            style={{ transition: "stroke 240ms cubic-bezier(0.22, 1, 0.36, 1), stroke-width 240ms cubic-bezier(0.22, 1, 0.36, 1)" }}
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.48, ease: SMOOTH_EASE }}
          />
          <motion.path
            d="M 244 188 C 338 188, 338 135, 432 135"
            fill="none"
            stroke={prodAccent ? "#A78BFA" : "#3E3452"}
            strokeWidth={prodAccent ? 1.55 : 1.25}
            strokeLinecap="round"
            style={{ transition: "stroke 240ms cubic-bezier(0.22, 1, 0.36, 1), stroke-width 240ms cubic-bezier(0.22, 1, 0.36, 1)" }}
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.48, delay: reducedMotion ? 0 : 0.06, ease: SMOOTH_EASE }}
          />

          {/* Center -> Right 4 Smooth Fan-Out 2D Bézier Curves */}
          {SERVICE_NODES.map((node, idx) => {
            const isHighlighted = hoveredService === node.id;
            return (
              <motion.path
                key={`curve-${node.id}`}
                d={`M 528 135 C 628 135, 628 ${node.y}, 728 ${node.y}`}
                fill="none"
                stroke={isHighlighted ? "#B99DF7" : "#262033"}
                strokeWidth={isHighlighted ? 1.6 : 1.2}
                strokeLinecap="round"
                style={{ transition: "stroke 220ms cubic-bezier(0.22, 1, 0.36, 1), stroke-width 220ms cubic-bezier(0.22, 1, 0.36, 1)" }}
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.52,
                  delay: reducedMotion ? 0 : 0.06 * idx,
                  ease: SMOOTH_EASE,
                }}
              />
            );
          })}

          {/* Subtle Continuous Signal Pulses Along Active Curves */}
          <path
            d="M 244 82 C 338 82, 338 135, 432 135"
            className="arc-flow-pulse"
            stroke="#DCD0FC"
            strokeWidth={sandboxAccent ? 2 : 1.1}
          />
          <path
            d="M 244 188 C 338 188, 338 135, 432 135"
            className={prodAccent ? "arc-flow-pulse" : "arc-flow-pulse-soft"}
            stroke="#C4B5FD"
            strokeWidth={prodAccent ? 2 : 1.2}
          />
          {SERVICE_NODES.map((node, idx) => {
            const isHighlighted = hoveredService === node.id;
            return (
              <path
                key={`pulse-${node.id}`}
                d={`M 528 135 C 628 135, 628 ${node.y}, 728 ${node.y}`}
                className={isHighlighted ? "arc-flow-pulse" : "arc-flow-pulse-soft"}
                stroke={isHighlighted ? "#DCD0FC" : "#B99DF7"}
                strokeWidth={isHighlighted ? 1.85 : 1.15}
                style={{ animationDelay: `${idx * 0.55}s` }}
              />
            );
          })}

          {/* Crisp Terminal Dots (Zero Arrowheads, Zero Dashes) */}
          <circle cx={244} cy={82} r={2.5} fill={sandboxAccent ? "#8B67F2" : "#3E3452"} style={{ transition: "fill 220ms ease" }} />
          <circle cx={244} cy={188} r={2.5} fill={prodAccent ? "#A78BFA" : "#4A3F61"} style={{ transition: "fill 220ms ease" }} />
          <circle cx={432} cy={135} r={2.5} fill="#8B67F2" />
          <circle cx={528} cy={135} r={2.5} fill="#B99DF7" />
          {SERVICE_NODES.map((node) => (
            <circle
              key={`dot-${node.id}`}
              cx={728}
              cy={node.y}
              r={2.5}
              fill={hoveredService === node.id ? "#B99DF7" : "#3E3452"}
              style={{ transition: "fill 220ms ease" }}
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
              fill={hoveredIngress === "sandbox" ? "#0E0B16" : "#08070B"}
              stroke={hoveredIngress === "sandbox" ? "#7950EE" : "#221D2D"}
              strokeWidth={1.15}
              style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
            />
            <rect
              x={68}
              y={65}
              width={34}
              height={34}
              rx={8}
              fill="#120F1A"
              stroke="#262033"
              strokeWidth={1}
            />
            <g transform="translate(77, 74)" style={{ color: "#DCD0FC" }}>
              <SiCursor size={16} aria-hidden="true" />
            </g>
            <text
              x={114}
              y={78}
              fontSize={13}
              fontWeight={500}
              fill="#F4F2F8"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              AI Agent
            </text>
            <text
              x={114}
              y={95}
              fontSize={11}
              fill="#7A728B"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Sandbox key
            </text>
          </g>

          <g
            onMouseEnter={() => setHoveredIngress("production")}
            onMouseLeave={() => setHoveredIngress(null)}
            style={{ cursor: "default" }}
          >
            <rect
              x={56}
              y={158}
              width={188}
              height={60}
              rx={12}
              fill={hoveredIngress === "production" ? "#0F0D16" : "#08070B"}
              stroke={hoveredIngress === "production" ? "#A78BFA" : "#221D2D"}
              strokeWidth={1.15}
              style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
            />
            <rect
              x={68}
              y={171}
              width={34}
              height={34}
              rx={8}
              fill="#120F1A"
              stroke="#262033"
              strokeWidth={1}
            />
            <g transform="translate(77, 180)" style={{ color: "#F7DF1E" }}>
              <SiJavascript size={16} aria-hidden="true" />
            </g>
            <text
              x={114}
              y={184}
              fontSize={13}
              fontWeight={500}
              fill="#F4F2F8"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Your App
            </text>
            <text
              x={114}
              y={201}
              fontSize={11}
              fill="#7A728B"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              Prod keys
            </text>
          </g>

          {/* CENTER: 1 Clean Geometric ArcOps Hub Tile (96x96, rx=20) */}
          <g>
            <rect
              x={432}
              y={87}
              width={96}
              height={96}
              rx={20}
              fill="#0A0810"
              stroke="#7950EE"
              strokeWidth={1.3}
            />
            <rect
              x={461}
              y={104}
              width={38}
              height={38}
              rx={10}
              fill="#151022"
              stroke="#342B47"
              strokeWidth={1}
            />
            <g transform="translate(471, 114)" style={{ color: "#DCD0FC" }}>
              <KeyRound size={18} strokeWidth={1.75} aria-hidden="true" />
            </g>
            <text
              x={480}
              y={165}
              textAnchor="middle"
              fontSize={12.5}
              fontWeight={500}
              fill="#F4F2F8"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              ArcOps
            </text>
            <text
              x={480}
              y={204}
              textAnchor="middle"
              fontSize={11}
              fontWeight={500}
              fill="#7A728B"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              API key boundary
            </text>
          </g>

          {/* RIGHT COLUMN: 4 Minimal Upright Clickable Icon Rows */}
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
                  width={184}
                  height={44}
                  rx={10}
                  fill={isHovered ? "#100D18" : "#08070B"}
                  stroke={isHovered ? "#57477A" : "#221D2D"}
                  strokeWidth={1.1}
                  style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                />
                <rect
                  x={736}
                  y={node.y - 15}
                  width={30}
                  height={30}
                  rx={7}
                  fill={isHovered ? "#181326" : "#120F1A"}
                  stroke={isHovered ? "#3B3152" : "#262033"}
                  strokeWidth={1}
                  style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                />
                <g
                  transform={`translate(743, ${node.y - 8})`}
                  style={{ color: isHovered ? "#DCD0FC" : "#B99DF7", transition: "color 220ms ease" }}
                >
                  {node.renderIcon()}
                </g>
                <text
                  x={778}
                  y={node.y + 4.5}
                  fontSize={13}
                  fontWeight={500}
                  fill={isHovered ? "#FFFFFF" : "#F4F2F8"}
                  style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)", transition: "fill 220ms ease" }}
                >
                  {node.title}
                </text>
              </a>
            );
          })}
        </svg>
      </div>

      {/* Single Ultra-Quiet 1-Line Caption */}
      <p className="text-center text-xs text-[#7A728B]">
        Always-living agent sandbox and direct production deploys, separated purely by API key
      </p>

      {/* Clean 9-Item Ecosystem Strip */}
      <div
        aria-label="Supported coding agents and cloud stack"
        className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 pt-1 text-[#7A728B]"
      >
        {ECOSYSTEM_STRIP.map((item) => {
          const Icon = item.Icon;
          const color = "color" in item ? item.color : undefined;
          return (
            <div
              key={item.name}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-tight text-[#9B93AD] hover:text-[#DCD0FC] transition-colors duration-200"
            >
              <Icon
                className="size-3.5 text-[#7A728B] transition-colors duration-200"
                style={color ? { color } : undefined}
                aria-hidden="true"
              />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
