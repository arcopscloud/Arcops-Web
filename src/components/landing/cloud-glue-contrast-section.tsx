"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  Database,
  FileText,
  FolderArchive,
  Globe,
  Image as ImageIcon,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Video,
} from "lucide-react";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiGithub,
  SiGoogle,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiSqlite,
  SiStripe,
} from "react-icons/si";
import { VectorGlyph } from "@/components/landing/hero-gateway-circuit-svg";
import { ScreenPin } from "@/lib/art/anatomy/draw";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const CHAP_W = 600;
const CHAP_H = 380;

function ScrollInkRibbon({
  ribbon,
  progress,
  reducedMotion,
  accent = false,
}: {
  ribbon: ReturnType<typeof inkDoubleRibbon>;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  accent?: boolean;
}) {
  return (
    <g>
      <path d={ribbon.body} fill="#121212" stroke="none" />
      <path
        d={ribbon.leftStroke}
        fill="none"
        stroke="#262626"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d={ribbon.rightStroke}
        fill="none"
        stroke="#262626"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <motion.path
        d={ribbon.centerLine}
        fill="none"
        stroke={accent ? "#8B67F2" : "#4A4160"}
        strokeWidth={accent ? 1.35 : 1.1}
        strokeLinecap="round"
        style={reducedMotion ? { pathLength: 1 } : { pathLength: progress }}
      />
      <path
        d={ribbon.centerLine}
        className={accent ? "arc-flow-pulse" : "arc-flow-pulse-soft"}
        stroke={accent ? "#DCD0FC" : "#B99DF7"}
        strokeWidth={accent ? 1.7 : 1.15}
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
  progress,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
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
        {DBMUX_NODES.map((node) => (
          <ScrollInkRibbon
            key={`r-${node.id}`}
            ribbon={node.ribbon}
            progress={progress}
            reducedMotion={reducedMotion}
            accent={node.id === "postgres"}
          />
        ))}

        {/* Central Flat 2D Database Core */}
        <rect
          x={224}
          y={128}
          width={152}
          height={124}
          rx={16}
          fill="#0A0A0A"
          stroke="#7950EE"
          strokeWidth={1.35}
        />
        <ScreenPin at={[300, 174]} lift={0} size={42} iconSize={20}>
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

        {/* 6 Upright Engine Pins */}
        {DBMUX_NODES.map((node) => (
          <ScreenPin
            key={node.id}
            at={node.at}
            lift={0}
            size={40}
            iconSize={18}
            label={node.label}
            labelPos="bottom"
          >
            {renderIcon(node.id)}
          </ScreenPin>
        ))}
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
    y: 78,
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [244, 190],
        [292, 118],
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
    y: 152,
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [244, 190],
        [298, 166],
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
    y: 228,
    active: false,
    ribbon: inkDoubleRibbon(
      [
        [244, 190],
        [298, 214],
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
    y: 302,
    active: true,
    ribbon: inkDoubleRibbon(
      [
        [244, 190],
        [292, 262],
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
  progress,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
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
        {/* 4 Fan-out Ribbons */}
        {BUCK_LANES.map((lane) => (
          <ScrollInkRibbon
            key={`r-${lane.id}`}
            ribbon={lane.ribbon}
            progress={progress}
            reducedMotion={reducedMotion}
            accent={lane.id === "private"}
          />
        ))}

        {/* Left Flat 2D Private Vault Card */}
        <rect
          x={42}
          y={84}
          width={202}
          height={212}
          rx={16}
          fill="#0A0A0A"
          stroke="#7950EE"
          strokeWidth={1.35}
        />
        <circle
          cx={143}
          cy={168}
          r={40}
          fill="#161616"
          stroke="#262626"
          strokeWidth={1.1}
        />
        <ScreenPin at={[143, 168]} lift={0} size={44} iconSize={20}>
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

        {/* Right 4 Clean Horizontal Media Cards */}
        {BUCK_LANES.map((lane) => (
          <g key={lane.id}>
            <rect
              x={354}
              y={lane.y - 26}
              width={206}
              height={52}
              rx={12}
              fill="#0A0A0A"
              stroke="#262626"
              strokeWidth={1.1}
            />
            <ScreenPin
              at={[384, lane.y]}
              lift={0}
              size={34}
              iconSize={18}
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
        ))}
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
  progress,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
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
        {AUTH_NODES.map((node) => (
          <ScrollInkRibbon
            key={`r-${node.id}`}
            ribbon={node.ribbon}
            progress={progress}
            reducedMotion={reducedMotion}
            accent={node.id === "email"}
          />
        ))}

        {/* Flat 2D Hexagonal Core */}
        <polygon
          points={AUTH_HEX_OUTER}
          fill="#0A0A0A"
          stroke="#7950EE"
          strokeWidth={1.35}
          strokeLinejoin="round"
        />
        <polygon
          points={AUTH_HEX_INNER}
          fill="none"
          stroke="#262626"
          strokeWidth={1}
          strokeLinejoin="round"
        />
        <ScreenPin at={[300, 178]} lift={0} size={40} iconSize={19}>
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

        {AUTH_NODES.map((node) => (
          <ScreenPin
            key={node.id}
            at={node.at}
            lift={0}
            size={40}
            iconSize={18}
            label={node.label}
            labelPos="bottom"
          >
            {renderIcon(node.id)}
          </ScreenPin>
        ))}
      </svg>
    </div>
  );
}

/* ============================================================================
 * CHAPTER 4: FRONTEDGE — FLAT 2D LAUNCH RUNWAY (ZIP/GITHUB -> KEY SWAP -> LIVE)
 * ============================================================================ */

const EDGE_RIBBON_ZIP = inkDoubleRibbon(
  [
    [176, 116],
    [212, 134],
    [244, 166],
  ],
  5.8,
  1.2,
  [0.35, 0.85],
  18,
);

const EDGE_RIBBON_GH = inkDoubleRibbon(
  [
    [176, 264],
    [212, 246],
    [244, 214],
  ],
  5.8,
  1.2,
  [0.35, 0.85],
  18,
);

const EDGE_RIBBON_LIVE = inkDoubleRibbon(
  [
    [356, 190],
    [424, 190],
  ],
  6.4,
  1.25,
  [0.35, 0.85],
  16,
);

function FrontedgeDiagram({
  progress,
  reducedMotion,
}: {
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  return (
    <div className="w-full select-none">
      <svg
        className="block w-full h-auto overflow-visible"
        viewBox={`0 0 ${CHAP_W} ${CHAP_H}`}
        role="img"
        aria-label="Flat 2D Frontedge launch runway running Direct deploy and GitHub repos as the server shifts sandbox access to production over Live HTTPS"
      >
        {/* Clean 2D Flow Ribbons */}
        <ScrollInkRibbon
          ribbon={EDGE_RIBBON_ZIP}
          progress={progress}
          reducedMotion={reducedMotion}
        />
        <ScrollInkRibbon
          ribbon={EDGE_RIBBON_GH}
          progress={progress}
          reducedMotion={reducedMotion}
        />
        <ScrollInkRibbon
          ribbon={EDGE_RIBBON_LIVE}
          progress={progress}
          reducedMotion={reducedMotion}
          accent
        />
        <circle cx={424} cy={190} r={3} fill="#7950EE" />

        {/* Left Top: Direct Deploy Source Card */}
        <rect
          x={34}
          y={66}
          width={142}
          height={100}
          rx={14}
          fill="#0A0A0A"
          stroke="#262626"
          strokeWidth={1.1}
        />
        <ScreenPin
          at={[105, 108]}
          lift={0}
          size={38}
          iconSize={18}
          label="Direct Deploy"
          labelPos="bottom"
        >
          <FolderArchive size={18} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>

        {/* Left Bottom: GitHub Source Card */}
        <rect
          x={34}
          y={214}
          width={142}
          height={100}
          rx={14}
          fill="#0A0A0A"
          stroke="#262626"
          strokeWidth={1.1}
        />
        <ScreenPin
          at={[105, 256]}
          lift={0}
          size={38}
          iconSize={18}
          label="GitHub"
          labelPos="bottom"
        >
          <SiGithub size={18} aria-hidden="true" />
        </ScreenPin>

        {/* Center: Auto Key Swap Gate */}
        <rect
          x={244}
          y={88}
          width={112}
          height={204}
          rx={14}
          fill="#0A0A0A"
          stroke="#7950EE"
          strokeWidth={1.35}
        />
        <text
          x={300}
          y={116}
          textAnchor="middle"
          fontSize={10}
          fontWeight={500}
          fill="#F5F5F5"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Sandbox → Prod
        </text>
        <ScreenPin
          at={[300, 184]}
          lift={0}
          size={42}
          iconSize={19}
          label="Prod Shift"
          labelPos="bottom"
        >
          <KeyRound size={19} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
        <text
          x={300}
          y={272}
          textAnchor="middle"
          fontSize={10}
          fontWeight={500}
          fill="#737373"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          Prod access
        </text>

        {/* Right: Live HTTPS Launch Pad */}
        <rect
          x={424}
          y={66}
          width={142}
          height={248}
          rx={14}
          fill="#0A0A0A"
          stroke="#262626"
          strokeWidth={1.1}
        />
        <ScreenPin
          at={[495, 132]}
          lift={0}
          size={38}
          iconSize={18}
          label="JavaScript"
          labelPos="bottom"
        >
          <SiJavascript size={18} style={{ color: "#F7DF1E" }} aria-hidden="true" />
        </ScreenPin>
        <line x1={454} y1={190} x2={536} y2={190} stroke="#222222" strokeWidth={1} />
        <ScreenPin
          at={[495, 236]}
          lift={0}
          size={38}
          iconSize={18}
          label="Live HTTPS"
          labelPos="bottom"
        >
          <Globe size={18} strokeWidth={1.75} aria-hidden="true" />
        </ScreenPin>
      </svg>
    </div>
  );
}

/* ============================================================================
 * CHAPTER WRAPPER WITH INDEPENDENT SCROLL-DRIVEN PROGRESS
 * ============================================================================ */

interface StackChapter {
  id: string;
  eyebrow: string;
  headline: string;
  copy: string;
  footnote?: React.ReactNode;
  primaryLink: { label: string; href: string };
  artPosition: "left" | "right";
  renderArt: (
    progress: MotionValue<number>,
    reducedMotion: boolean,
  ) => React.ReactNode;
}

const STACK_CHAPTERS: StackChapter[] = [
  {
    id: "dbmux",
    eyebrow: "DBMux",
    headline: "Six databases, one click",
    copy: "Postgres, MySQL, SQLite, MongoDB, Redis, and Vector ready instantly and separated by API key.",
    primaryLink: { label: "Explore DBMux", href: "/dbmux" },
    artPosition: "right",
    renderArt: (progress, reducedMotion) => (
      <DBMuxDiagram progress={progress} reducedMotion={reducedMotion} />
    ),
  },
  {
    id: "buckstream",
    eyebrow: "BuckStream",
    headline: "Private files, zero boilerplate",
    copy: "Upload and serve images, videos, docs, and private files, scoped cleanly to Sandbox or Production.",
    primaryLink: { label: "Explore BuckStream", href: "/buckstream" },
    artPosition: "left",
    renderArt: (progress, reducedMotion) => (
      <BuckStreamDiagram progress={progress} reducedMotion={reducedMotion} />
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
    renderArt: (progress, reducedMotion) => (
      <ArcAuthDiagram progress={progress} reducedMotion={reducedMotion} />
    ),
  },
  {
    id: "frontedge",
    eyebrow: "Frontedge",
    headline: "Direct deploy or GitHub, straight to prod",
    copy: "Deploy straight to live HTTPS while the server shifts sandbox access to production automatically.",
    primaryLink: { label: "Explore Frontedge", href: "/frontedge" },
    artPosition: "left",
    renderArt: (progress, reducedMotion) => (
      <FrontedgeDiagram progress={progress} reducedMotion={reducedMotion} />
    ),
  },
];

function EditorialChapterBand({ chapter }: { chapter: StackChapter }) {
  const bandRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start 88%", "center 50%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const isArtLeft = chapter.artPosition === "left";

  return (
    <div ref={bandRef} className="bg-[#000000]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Copy Column */}
          <div
            className={`lg:col-span-5 space-y-5 order-1 ${
              isArtLeft ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <p className="text-xs font-medium text-[#737373]">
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
            className={`lg:col-span-7 order-2 ${
              isArtLeft ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {chapter.renderArt(smooth, reducedMotion)}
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
      {STACK_CHAPTERS.map((chapter) => (
        <EditorialChapterBand key={chapter.id} chapter={chapter} />
      ))}
    </section>
  );
}
