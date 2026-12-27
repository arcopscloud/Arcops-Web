"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Database,
  FileText,
  Globe,
  Image as ImageIcon,
  KeyRound,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Video,
} from "lucide-react";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiExpress,
  SiGithub,
  SiGoogle,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiRedis,
  SiSqlite,
  SiStripe,
  SiVite,
} from "react-icons/si";
import {
  SMOOTH_EASE,
  VectorGlyph,
} from "@/components/landing/hero-gateway-circuit-svg";
import { ScreenPin } from "@/lib/art/anatomy/draw";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const CHAP_W = 600;
const CHAP_H = 380;

function ScrollInkRibbon({
  ribbon,
  inView,
  reducedMotion,
  accent = false,
  delay = 0,
}: {
  ribbon: ReturnType<typeof inkDoubleRibbon>;
  inView: boolean;
  reducedMotion: boolean;
  accent?: boolean;
  delay?: number;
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
        strokeWidth={accent ? 1.5 : 1.1}
        strokeLinecap="round"
        className="transition-colors duration-200"
        initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: showActive ? 1 : 0,
          opacity: showActive ? 1 : 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.55,
          delay: reducedMotion || !inView ? 0 : delay,
          ease: SMOOTH_EASE,
        }}
      />
    </g>
  );
}

/* ============================================================================
 * CHAPTER 1: DBMUX — FLAT 2D CORE + 6 UPRIGHT DATABASE ENGINE PINS
 * ============================================================================ */

const DBMUX_NODES = [
  {
    id: "postgres",
    label: "Postgres",
    at: [86, 76] as [number, number],
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [106, 76],
        [168, 96],
        [224, 162],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "mysql",
    label: "MySQL",
    at: [86, 190] as [number, number],
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [106, 190],
        [224, 190],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      16,
    ),
  },
  {
    id: "sqlite",
    label: "SQLite",
    at: [86, 304] as [number, number],
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [106, 304],
        [168, 284],
        [224, 218],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "mongodb",
    label: "MongoDB",
    at: [514, 76] as [number, number],
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [494, 76],
        [432, 96],
        [376, 162],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "redis",
    label: "Redis",
    at: [514, 190] as [number, number],
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [494, 190],
        [376, 190],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      16,
    ),
  },
  {
    id: "vector",
    label: "Vector",
    at: [514, 304] as [number, number],
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [494, 304],
        [432, 284],
        [376, 218],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
];

function DBMuxDiagram({
  inView,
  reducedMotion,
}: {
  inView: boolean;
  reducedMotion: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const renderIcon = (id: string) => {
    switch (id) {
      case "postgres":
        return <BiLogoPostgresql size={18} aria-hidden="true" />;
      case "mysql":
        return <SiMysql size={18} aria-hidden="true" />;
      case "sqlite":
        return <SiSqlite size={17} aria-hidden="true" />;
      case "mongodb":
        return <SiMongodb size={18} aria-hidden="true" />;
      case "redis":
        return <SiRedis size={18} aria-hidden="true" />;
      default:
        return <VectorGlyph width={18} height={18} />;
    }
  };

  return (
    <div className="w-full select-none">
      <svg
        className="block w-full h-auto overflow-visible"
        viewBox={`0 0 ${CHAP_W} ${CHAP_H}`}
        role="img"
        aria-label="Flat 2D DBMux diagram connecting Postgres, MySQL, SQLite, MongoDB, Redis, and Vector search to one database core"
      >
        {/* 6 Symmetrical 2D Spokes */}
        {DBMUX_NODES.map((node, idx) => {
          const isActive = hoveredId === "core" || hoveredId === node.id;
          return (
            <ScrollInkRibbon
              key={`r-${node.id}`}
              ribbon={node.ribbon}
              inView={inView}
              reducedMotion={reducedMotion}
              accent={isActive}
              delay={idx * 0.04}
            />
          );
        })}

        {/* Central Flat 2D Database Core */}
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHoveredId("core")}
          onMouseLeave={() => setHoveredId(null)}
        >
          <rect
            x={224}
            y={128}
            width={152}
            height={124}
            rx={16}
            fill="#0A0A0A"
            stroke="#7950EE"
            strokeWidth={1.35}
            className="transition-colors duration-200"
          />
          <ScreenPin at={[300, 174]} lift={0} size={42} iconSize={20} active>
            <Database size={20} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
          <text
            x={300}
            y={218}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            DBMux Core
          </text>
          <text
            x={300}
            y={236}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={500}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            One connection
          </text>
        </g>

        {/* 6 Upright Engine Pins */}
        {DBMUX_NODES.map((node) => {
          const isActive = hoveredId === "core" || hoveredId === node.id;
          return (
            <g
              key={node.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <ScreenPin
                at={node.at}
                lift={0}
                size={40}
                iconSize={18}
                active={isActive}
                label={node.label}
                labelPos="bottom"
              >
                {renderIcon(node.id)}
              </ScreenPin>
              <rect
                x={node.at[0] - 20}
                y={node.at[1] - 20}
                width={40}
                height={40}
                rx={10}
                fill="none"
                stroke={isActive ? "#7950EE" : "transparent"}
                strokeWidth={1.35}
                className="pointer-events-none transition-colors duration-200"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ============================================================================
 * CHAPTER 2: BUCKSTREAM — FLAT 2D PRIVATE VAULT + MEDIA & PRIVATE FILE LANES
 * ============================================================================ */

const BUCK_LANES = [
  {
    id: "images",
    label: "Images",
    sub: "Avatars & uploads",
    originY: 154,
    y: 78,
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [244, 154],
        [296, 108],
        [354, 78],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      20,
    ),
  },
  {
    id: "videos",
    label: "Videos",
    sub: "Media streaming",
    originY: 178,
    y: 152,
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [244, 178],
        [298, 162],
        [354, 152],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "docs",
    label: "Docs",
    sub: "PDFs & exports",
    originY: 202,
    y: 228,
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [244, 202],
        [298, 218],
        [354, 228],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "private",
    label: "Private Files",
    sub: "Key-scoped access",
    originY: 226,
    y: 302,
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [244, 226],
        [296, 272],
        [354, 302],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      20,
    ),
  },
];

function BuckStreamDiagram({
  inView,
  reducedMotion,
}: {
  inView: boolean;
  reducedMotion: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const renderIcon = (id: string) => {
    switch (id) {
      case "images":
        return <ImageIcon size={18} strokeWidth={1.75} aria-hidden="true" />;
      case "videos":
        return <Video size={18} strokeWidth={1.75} aria-hidden="true" />;
      case "docs":
        return <FileText size={18} strokeWidth={1.75} aria-hidden="true" />;
      default:
        return <Lock size={18} strokeWidth={1.75} aria-hidden="true" />;
    }
  };

  return (
    <div className="w-full select-none">
      <svg
        className="block w-full h-auto overflow-visible"
        viewBox={`0 0 ${CHAP_W} ${CHAP_H}`}
        role="img"
        aria-label="Flat 2D BuckStream diagram routing Images, Videos, Docs, and Private Files through an encrypted Private Vault"
      >
        {/* 4 Spread Fan-out Ribbons */}
        {BUCK_LANES.map((lane, idx) => {
          const isActive = hoveredId === "vault" || hoveredId === lane.id;
          return (
            <ScrollInkRibbon
              key={`r-${lane.id}`}
              ribbon={lane.ribbon}
              inView={inView}
              reducedMotion={reducedMotion}
              accent={isActive}
              delay={idx * 0.05}
            />
          );
        })}

        {/* Left Flat 2D Private Vault Card */}
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHoveredId("vault")}
          onMouseLeave={() => setHoveredId(null)}
        >
          <rect
            x={42}
            y={84}
            width={202}
            height={212}
            rx={16}
            fill="#0A0A0A"
            stroke="#7950EE"
            strokeWidth={1.35}
            className="transition-colors duration-200"
          />
          <circle
            cx={143}
            cy={168}
            r={40}
            fill="#161616"
            stroke="#262626"
            strokeWidth={1.1}
          />
          <ScreenPin at={[143, 168]} lift={0} size={44} iconSize={20} active>
            <Lock size={20} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
          <text
            x={143}
            y={238}
            textAnchor="middle"
            fontSize={13}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Private Vault
          </text>
          <text
            x={143}
            y={258}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={500}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Key-scoped storage
          </text>
        </g>

        {/* Right 4 Clean Horizontal Media Cards */}
        {BUCK_LANES.map((lane) => {
          const isActive = hoveredId === "vault" || hoveredId === lane.id;
          return (
            <g
              key={lane.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredId(lane.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <rect
                x={354}
                y={lane.y - 26}
                width={206}
                height={52}
                rx={12}
                fill="#0A0A0A"
                stroke={isActive ? "#7950EE" : "#262626"}
                strokeWidth={isActive ? 1.35 : 1.1}
                className="transition-colors duration-200"
              />
              <ScreenPin
                at={[384, lane.y]}
                lift={0}
                size={34}
                iconSize={18}
                active={isActive}
              >
                {renderIcon(lane.id)}
              </ScreenPin>
              <text
                x={414}
                y={lane.y - 3}
                fontSize={12.5}
                fontWeight={500}
                fill="#F5F5F5"
                style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
              >
                {lane.label}
              </text>
              <text
                x={414}
                y={lane.y + 13}
                fontSize={10.5}
                fill="#737373"
                style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
              >
                {lane.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ============================================================================
 * CHAPTER 3: ARCAUTH — FLAT 2D HEXAGON CORE + LOGIN, OTP, TEAMS & CHECKOUT
 * ============================================================================ */

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

const AUTH_HEX_OUTER = hexPoints(300, 190, 72);
const AUTH_HEX_INNER = hexPoints(300, 190, 58);

const AUTH_NODES = [
  {
    id: "google",
    label: "Google",
    at: [86, 76] as [number, number],
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [106, 76],
        [174, 98],
        [238, 156],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "github",
    label: "GitHub",
    at: [86, 190] as [number, number],
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [106, 190],
        [236, 190],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      16,
    ),
  },
  {
    id: "keys",
    label: "API Keys",
    at: [86, 304] as [number, number],
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [106, 304],
        [174, 282],
        [238, 224],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "email",
    label: "Email OTP",
    at: [514, 76] as [number, number],
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [494, 76],
        [426, 98],
        [362, 156],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "mobile",
    label: "Mobile OTP",
    at: [514, 190] as [number, number],
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [494, 190],
        [364, 190],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      16,
    ),
  },
  {
    id: "stripe",
    label: "Checkout",
    at: [514, 304] as [number, number],
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [494, 304],
        [426, 282],
        [362, 224],
      ],
      5.6,
      1.15,
      [0.35, 0.85],
      18,
    ),
  },
];

function ArcAuthDiagram({
  inView,
  reducedMotion,
}: {
  inView: boolean;
  reducedMotion: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const renderIcon = (id: string) => {
    switch (id) {
      case "google":
        return <SiGoogle size={17} aria-hidden="true" />;
      case "github":
        return <SiGithub size={18} aria-hidden="true" />;
      case "keys":
        return <KeyRound size={18} strokeWidth={1.75} aria-hidden="true" />;
      case "email":
        return <Mail size={18} strokeWidth={1.75} aria-hidden="true" />;
      case "mobile":
        return <Smartphone size={18} strokeWidth={1.75} aria-hidden="true" />;
      default:
        return <SiStripe size={17} aria-hidden="true" />;
    }
  };

  return (
    <div className="w-full select-none">
      <svg
        className="block w-full h-auto overflow-visible"
        viewBox={`0 0 ${CHAP_W} ${CHAP_H}`}
        role="img"
        aria-label="Flat 2D ArcAuth hexagon unifying Google and GitHub login, Email and Mobile OTPs, scoped API keys, and Checkout APIs"
      >
        {AUTH_NODES.map((node, idx) => {
          const isActive = hoveredId === "core" || hoveredId === node.id;
          return (
            <ScrollInkRibbon
              key={`r-${node.id}`}
              ribbon={node.ribbon}
              inView={inView}
              reducedMotion={reducedMotion}
              accent={isActive}
              delay={idx * 0.04}
            />
          );
        })}

        {/* Flat 2D Hexagonal Core */}
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHoveredId("core")}
          onMouseLeave={() => setHoveredId(null)}
        >
          <polygon
            points={AUTH_HEX_OUTER}
            fill="#0A0A0A"
            stroke="#7950EE"
            strokeWidth={1.35}
            strokeLinejoin="round"
            className="transition-colors duration-200"
          />
          <polygon
            points={AUTH_HEX_INNER}
            fill="none"
            stroke="#262626"
            strokeWidth={1}
            strokeLinejoin="round"
          />
          <ScreenPin at={[300, 178]} lift={0} size={40} iconSize={19} active>
            <ShieldCheck size={19} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
          <text
            x={300}
            y={222}
            textAnchor="middle"
            fontSize={12}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            ArcAuth
          </text>
        </g>

        {AUTH_NODES.map((node) => {
          const isActive = hoveredId === "core" || hoveredId === node.id;
          return (
            <g
              key={node.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <ScreenPin
                at={node.at}
                lift={0}
                size={40}
                iconSize={18}
                active={isActive}
                label={node.label}
                labelPos="bottom"
              >
                {renderIcon(node.id)}
              </ScreenPin>
              <rect
                x={node.at[0] - 20}
                y={node.at[1] - 20}
                width={40}
                height={40}
                rx={10}
                fill="none"
                stroke={isActive ? "#7950EE" : "transparent"}
                strokeWidth={1.35}
                className="pointer-events-none transition-colors duration-200"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ============================================================================
 * CHAPTER 4: FRONTEDGE — FLAT 2D ANY JS APP -> FRONTEDGE -> LIVE HTTPS
 * ============================================================================ */

const FRONTEDGE_APPS = [
  {
    id: "vite",
    label: "Vite / React",
    y: 86,
    targetY: 162,
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [196, 86],
        [226, 108],
        [248, 162],
      ],
      5.2,
      1.1,
      [0.35, 0.85],
      18,
    ),
  },
  {
    id: "nextjs",
    label: "Next.js / Full-stack",
    y: 190,
    targetY: 190,
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [196, 190],
        [248, 190],
      ],
      5.2,
      1.1,
      [0.35, 0.85],
      16,
    ),
  },
  {
    id: "express",
    label: "Express / Hono / API",
    y: 294,
    targetY: 218,
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [196, 294],
        [226, 272],
        [248, 218],
      ],
      5.2,
      1.1,
      [0.35, 0.85],
      18,
    ),
  },
];

const FRONTEDGE_OUT_RIBBON = inkDoubleRibbon(
  [
    [388, 190],
    [436, 190],
  ],
  5.6,
  1.15,
  [0.35, 0.85],
  16,
);

function FrontedgeDiagram({
  inView,
  reducedMotion,
}: {
  inView: boolean;
  reducedMotion: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const isAppActive = (id: string) =>
    hoveredId === id ||
    hoveredId === "js-group" ||
    hoveredId === "frontedge" ||
    hoveredId === "https";
  const isOutActive = hoveredId !== null;
  const isHttpsActive = hoveredId !== null;

  const renderIcon = (id: string) => {
    switch (id) {
      case "vite":
        return <SiVite size={16} aria-hidden="true" />;
      case "nextjs":
        return <SiNextdotjs size={16} aria-hidden="true" />;
      default:
        return <SiExpress size={16} aria-hidden="true" />;
    }
  };

  return (
    <div className="w-full select-none">
      <svg
        className="block w-full h-auto overflow-visible"
        viewBox={`-92 0 ${CHAP_W + 92} ${CHAP_H}`}
        role="img"
        aria-label="Flat 2D Frontedge architecture diagram: Any JS App (Vite / React, Next.js / Full-stack, Express / Hono / API) routing into Frontedge Sandbox-to-Prod shift and out to Live HTTPS at app.arcopscloud.tech"
      >
        {/* Left -> Center Hub Ribbons + Crisp Arrowheads */}
        {FRONTEDGE_APPS.map((app, idx) => {
          const active = isAppActive(app.id);
          return (
            <g key={`r-${app.id}`}>
              <ScrollInkRibbon
                ribbon={app.ribbon}
                inView={inView}
                reducedMotion={reducedMotion}
                accent={active}
                delay={idx * 0.05}
              />
              <path
                d={`M ${246} ${app.targetY - 4} L ${253} ${app.targetY} L ${246} ${app.targetY + 4}`}
                fill="none"
                stroke={active ? "#7950EE" : "#262626"}
                strokeWidth={active ? 1.5 : 1.35}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-colors duration-200"
              />
            </g>
          );
        })}

        {/* Center Hub -> Right Output Ribbon + Crisp Arrowhead */}
        <ScrollInkRibbon
          ribbon={FRONTEDGE_OUT_RIBBON}
          inView={inView}
          reducedMotion={reducedMotion}
          accent={isOutActive}
          delay={0.18}
        />
        <path
          d="M 434 185.5 L 441 190 L 434 194.5"
          fill="none"
          stroke={isOutActive ? "#7950EE" : "#262626"}
          strokeWidth={isOutActive ? 1.5 : 1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />

        {/* Dashed Boundary Wrapping All 3 JS App Patterns */}
        <rect
          x={0}
          y={50}
          width={206}
          height={280}
          rx={16}
          fill="none"
          stroke={hoveredId !== null ? "#7950EE" : "#2E2E2E"}
          strokeWidth={hoveredId !== null ? 1.25 : 1.1}
          strokeDasharray="5 5"
          className="transition-colors duration-200"
        />

        {/* Left-Side JS Logo (Original Yellow) + Any JS App Anchor (No Arrow) */}
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHoveredId("js-group")}
          onMouseLeave={() => setHoveredId(null)}
        >
          <rect
            x={-84}
            y={150}
            width={84}
            height={80}
            rx={12}
            fill="#0A0A0A"
            stroke={hoveredId !== null ? "#7950EE" : "#262626"}
            strokeWidth={hoveredId !== null ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(-53, 166)"
            style={{ color: "#F7DF1E" }}
          >
            <SiJavascript size={22} aria-hidden="true" />
          </g>
          <text
            x={-42}
            y={211}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill={hoveredId !== null ? "#F5F5F5" : "#D4D4D4"}
            className="transition-colors duration-200"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Any JS App
          </text>
        </g>

        {/* Left 3 Clean Monochrome App Nodes */}
        {FRONTEDGE_APPS.map((app) => {
          const active = isAppActive(app.id);
          return (
            <g
              key={app.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredId(app.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <rect
                x={10}
                y={app.y - 25}
                width={186}
                height={50}
                rx={12}
                fill="#0A0A0A"
                stroke={active ? "#7950EE" : "#262626"}
                strokeWidth={active ? 1.35 : 1.1}
                className="transition-colors duration-200"
              />
              <ScreenPin
                at={[38, app.y]}
                lift={0}
                size={32}
                iconSize={16}
                active={active}
              >
                {renderIcon(app.id)}
              </ScreenPin>
              <text
                x={64}
                y={app.y + 4}
                fontSize={11.5}
                fontWeight={500}
                fill="#E5E5E5"
                style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
              >
                {app.label}
              </text>
            </g>
          );
        })}

        {/* Center Hub: Frontedge (Sandbox -> Prod shift) */}
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHoveredId("frontedge")}
          onMouseLeave={() => setHoveredId(null)}
        >
          <rect
            x={256}
            y={126}
            width={132}
            height={128}
            rx={16}
            fill="#0A0A0A"
            stroke="#7950EE"
            strokeWidth={1.35}
            className="transition-colors duration-200"
          />
          <ScreenPin at={[322, 170]} lift={0} size={40} iconSize={19} active>
            <RefreshCw size={19} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
          <text
            x={322}
            y={214}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Frontedge
          </text>
          <text
            x={322}
            y={233}
            textAnchor="middle"
            fontSize={10}
            fontWeight={500}
            fill="#737373"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Sandbox → Prod shift
          </text>
        </g>

        {/* Right Output: Live HTTPS */}
        <g
          className="cursor-pointer"
          onMouseEnter={() => setHoveredId("https")}
          onMouseLeave={() => setHoveredId(null)}
        >
          <rect
            x={444}
            y={126}
            width={146}
            height={128}
            rx={16}
            fill="#0A0A0A"
            stroke={isHttpsActive ? "#7950EE" : "#262626"}
            strokeWidth={isHttpsActive ? 1.35 : 1.1}
            className="transition-colors duration-200"
          />
          <ScreenPin
            at={[517, 170]}
            lift={0}
            size={40}
            iconSize={19}
            active={isHttpsActive}
          >
            <Globe size={19} strokeWidth={1.75} aria-hidden="true" />
          </ScreenPin>
          <text
            x={517}
            y={214}
            textAnchor="middle"
            fontSize={12.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Live HTTPS
          </text>
          <text
            x={517}
            y={233}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight={500}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            app.arcopscloud.tech
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
 * CHAPTER WRAPPER WITH DIAGRAM-SCOPED IN-VIEW ANIMATION
 * ============================================================================ */

interface StackChapter {
  id: string;
  eyebrow: string;
  headline: string;
  copy: string;
  footnote?: React.ReactNode;
  primaryLink: { label: string; href: string };
  artPosition: "left" | "right";
  renderArt: (inView: boolean, reducedMotion: boolean) => React.ReactNode;
}

const STACK_CHAPTERS: StackChapter[] = [
  {
    id: "dbmux",
    eyebrow: "DBMux",
    headline: "Six databases, one click",
    copy: "Postgres, MySQL, SQLite, MongoDB, Redis, and Vector ready instantly and separated by API key.",
    primaryLink: { label: "Explore DBMux", href: "/dbmux" },
    artPosition: "right",
    renderArt: (inView, reducedMotion) => (
      <DBMuxDiagram inView={inView} reducedMotion={reducedMotion} />
    ),
  },
  {
    id: "buckstream",
    eyebrow: "BuckStream",
    headline: "Private files, zero boilerplate",
    copy: "Upload and serve images, videos, docs, and private files, scoped cleanly to Sandbox or Production.",
    primaryLink: { label: "Explore BuckStream", href: "/buckstream" },
    artPosition: "left",
    renderArt: (inView, reducedMotion) => (
      <BuckStreamDiagram inView={inView} reducedMotion={reducedMotion} />
    ),
  },
  {
    id: "arcauth",
    eyebrow: "ArcAuth",
    headline: "Auth, OTPs, and Checkout built in",
    copy: "Google & GitHub login, Email & Mobile OTPs, Stripe or Razorpay Checkout API, and scoped keys.",
    footnote: (
      <>
        Email &amp; Mobile OTP delivery powered by{" "}
        <a
          href="https://usepaperplane.tech"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 decoration-[#2E2E2E] hover:decoration-[#A3A3A3] transition-colors"
        >
          Paperplane
        </a>{" "}
        with zero verification markup.
      </>
    ),
    primaryLink: { label: "Explore ArcAuth", href: "/arcauth" },
    artPosition: "right",
    renderArt: (inView, reducedMotion) => (
      <ArcAuthDiagram inView={inView} reducedMotion={reducedMotion} />
    ),
  },
  {
    id: "frontedge",
    eyebrow: "Frontedge",
    headline: "Direct deploy or GitHub, straight to prod",
    copy: "Deploy straight to live HTTPS while the server shifts sandbox access to production automatically.",
    primaryLink: { label: "Explore Frontedge", href: "/frontedge" },
    artPosition: "left",
    renderArt: (inView, reducedMotion) => (
      <FrontedgeDiagram inView={inView} reducedMotion={reducedMotion} />
    ),
  },
];

function EditorialChapterBand({
  chapter,
  showDivider,
}: {
  chapter: StackChapter;
  showDivider: boolean;
}) {
  const diagramRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const diagramInView = useInView(diagramRef, { once: true, amount: 0.3 });

  const isArtLeft = chapter.artPosition === "left";

  return (
    <div
      className={`bg-[#000000] ${
        showDivider ? "border-t border-[#141414]" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Copy Column */}
          <div
            className={`lg:col-span-5 space-y-5 order-1 ${
              isArtLeft ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <p className="text-base sm:text-lg font-medium tracking-[-0.015em] text-[#D4D4D4]">
              {chapter.eyebrow}
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.036em] leading-[1.1] text-[#F5F5F5]">
              {chapter.headline}
            </h2>

            <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
              {chapter.copy}
            </p>

            {chapter.footnote && (
              <p className="text-xs text-[#737373] leading-relaxed max-w-[54ch]">
                {chapter.footnote}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                href={chapter.primaryLink.href}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F5] hover:text-white transition-colors"
              >
                <span>{chapter.primaryLink.label}</span>
                <ArrowRight
                  className="size-4 text-[#A3A3A3] group-hover:text-[#F5F5F5] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Pure Flat 2D Editorial Diagram Column */}
          <div
            ref={diagramRef}
            className={`lg:col-span-7 order-2 ${
              isArtLeft ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {chapter.renderArt(diagramInView, reducedMotion)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * ACT 3 EXPORT: 4 ALTERNATING MINIMALIST STACK CHAPTERS
 * ============================================================================ */

export function CloudGlueContrastSection() {
  return (
    <section aria-label="The 1-Click Cloud Stack" className="bg-[#000000]">
      {STACK_CHAPTERS.map((chapter, idx) => (
        <EditorialChapterBand
          key={chapter.id}
          chapter={chapter}
          showDivider={idx > 0}
        />
      ))}
    </section>
  );
}
