"use client";

import React, { useMemo, useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Copy,
  Mail,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

type RouteId = "all" | "email" | "mobile";
type ChannelId = "email" | "mobile";
type VerifyState = "dispatched" | "verified";
type Pt2 = [number, number];

/**
 * Crisp inline geometric origami paper-plane vector mark.
 */
export function PaperplaneVectorMark({
  size = 22,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <image
      href="/paperplane.png"
      width={size}
      height={size}
      preserveAspectRatio="xMidYMid meet"
      className={className}
    />
  );
}

function FlatPin({
  at,
  size = 38,
  iconSize = 18,
  active = false,
  accent = false,
  label,
  microLabel,
  children,
}: {
  at: Pt2;
  size?: number;
  iconSize?: number;
  active?: boolean;
  accent?: boolean;
  label?: string;
  microLabel?: string;
  children: React.ReactNode;
}) {
  const cx = at[0];
  const cy = at[1];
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
        fill={active ? "#141414" : "#0D0D0D"}
        stroke={accent ? "#7950EE" : active ? "#525252" : "#262626"}
        strokeWidth={active ? 1.25 : 1}
        className="transition-colors duration-200"
      />
      <g
        transform={`translate(${cx - iconSize / 2}, ${cy - iconSize / 2})`}
        style={{ color: active ? "#F5F5F5" : "#737373" }}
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
          fill={active ? "#F5F5F5" : "#8A8A8A"}
          className="transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          {label}
        </text>
      ) : null}
      {microLabel ? (
        <text
          x={cx}
          y={cy + half + 28}
          textAnchor="middle"
          fontSize={8.75}
          fill={active ? "#737373" : "#4A4A4A"}
          className="transition-colors duration-200"
          style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
        >
          {microLabel}
        </text>
      ) : null}
    </g>
  );
}

/**
 * Hero Illustration — Pure transparent SVG floating on #000000 with classic #7950EE hover lines.
 * Zero outer border box, zero toggle bar.
 */
export function PaperplaneOrigamiHero() {
  const [hovered, setHovered] = useState<string | null>(null);

  const leftNodes = [
    { id: "send", label: "Send", sub: "pp.send()", y: 66 },
    { id: "verify", label: "Verify", sub: "$0 fee", y: 150 },
    { id: "logs", label: "Logs", sub: "pp.logs()", y: 234 },
  ];

  const rightNodes = [
    {
      id: "email",
      label: "Email OTP",
      sub: "AWS SES",
      y: 102,
      icon: <Mail size={15} strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      id: "mobile",
      label: "WhatsApp / SMS",
      sub: "Meta · SNS",
      y: 198,
      icon: <Smartphone size={15} strokeWidth={1.75} aria-hidden="true" />,
    },
  ];

  const isLit = (id: string) =>
    hovered === "hub" ||
    hovered === id ||
    ((hovered === "send" || hovered === "verify") && (id === "email" || id === "mobile"));

  return (
    <div className="w-full select-none">
      <svg
        viewBox="0 0 600 300"
        className="block w-full h-auto"
        role="img"
        aria-label="Paperplane flow diagram connecting Send, Verify, and Logs through Paperplane to Email OTP and WhatsApp or SMS"
      >
        {/* Subtle Dashed Outer Group on Left (Matches Frontedge Diagram Language) */}
        <rect
          x={14}
          y={24}
          width={168}
          height={252}
          rx={14}
          fill="none"
          stroke="#1F1F1F"
          strokeWidth={1}
          strokeDasharray="4 4"
        />

        {/* Left -> Hub Bezier Curves */}
        {leftNodes.map((n) => {
          const lit = isLit(n.id);
          return (
            <path
              key={`in-${n.id}`}
              d={`M 170 ${n.y} C 210 ${n.y}, 210 150, 248 150`}
              fill="none"
              stroke={lit ? "#7950EE" : "#262626"}
              strokeWidth={lit ? 1.5 : 1.1}
              strokeLinecap="round"
              className="transition-colors duration-200"
            />
          );
        })}

        {/* Hub -> Right Bezier Curves */}
        {rightNodes.map((n) => {
          const lit = isLit(n.id);
          return (
            <path
              key={`out-${n.id}`}
              d={`M 352 150 C 390 150, 390 ${n.y}, 424 ${n.y}`}
              fill="none"
              stroke={lit ? "#7950EE" : "#262626"}
              strokeWidth={lit ? 1.5 : 1.1}
              strokeLinecap="round"
              className="transition-colors duration-200"
            />
          );
        })}

        {/* Left Column: Send / Verify / Logs */}
        {leftNodes.map((n) => {
          const lit = isLit(n.id);
          return (
            <g
              key={n.id}
              onMouseEnter={() => setHovered(n.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              <rect
                x={26}
                y={n.y - 26}
                width={144}
                height={52}
                rx={10}
                fill="#0A0A0A"
                stroke={lit ? "#7950EE" : "#262626"}
                strokeWidth={lit ? 1.35 : 1.1}
                className="transition-colors duration-200"
              />
              <rect
                x={36}
                y={n.y - 15}
                width={30}
                height={30}
                rx={7}
                fill={lit ? "#141414" : "#111111"}
                stroke={lit ? "#525252" : "#262626"}
                strokeWidth={1}
                className="transition-colors duration-200"
              />
              <g
                transform={`translate(44, ${n.y - 7})`}
                style={{ color: lit ? "#F5F5F5" : "#A3A3A3" }}
              >
                {n.id === "send" ? (
                  <Code2 size={14} strokeWidth={1.75} aria-hidden="true" />
                ) : n.id === "verify" ? (
                  <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
                )}
              </g>
              <text
                x={76}
                y={n.y - 2}
                fontSize={12}
                fontWeight={500}
                fill="#F5F5F5"
                style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
              >
                {n.label}
              </text>
              <text
                x={76}
                y={n.y + 13}
                fontSize={10}
                fill="#666666"
                style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
              >
                {n.sub}
              </text>
            </g>
          );
        })}

        {/* Center Hub: Paperplane (Real paperplane.png mark) */}
        <g
          onMouseEnter={() => setHovered("hub")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer"
        >
          <rect
            x={248}
            y={94}
            width={104}
            height={112}
            rx={16}
            fill="#0A0A0A"
            stroke="#7950EE"
            strokeWidth={1.3}
          />
          <image
            href="/paperplane.png"
            x={282}
            y={112}
            width={36}
            height={36}
            preserveAspectRatio="xMidYMid meet"
          />
          <text
            x={300}
            y={169}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Paperplane
          </text>
          <text
            x={300}
            y={183}
            textAnchor="middle"
            fontSize={8.75}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            SQS · DynamoDB
          </text>
        </g>

        {/* Right Column: Email OTP / WhatsApp & SMS / Delivery Logs */}
        {rightNodes.map((n) => {
          const lit = isLit(n.id);
          return (
            <g
              key={n.id}
              onMouseEnter={() => setHovered(n.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              <rect
                x={424}
                y={n.y - 26}
                width={162}
                height={52}
                rx={10}
                fill="#0A0A0A"
                stroke={lit ? "#7950EE" : "#262626"}
                strokeWidth={lit ? 1.35 : 1.1}
                className="transition-colors duration-200"
              />
              <rect
                x={434}
                y={n.y - 15}
                width={30}
                height={30}
                rx={7}
                fill={lit ? "#141414" : "#111111"}
                stroke={lit ? "#525252" : "#262626"}
                strokeWidth={1}
                className="transition-colors duration-200"
              />
              <g
                transform={`translate(441.5, ${n.y - 7.5})`}
                style={{ color: lit ? "#F5F5F5" : "#A3A3A3" }}
              >
                {n.icon}
              </g>
              <text
                x={474}
                y={n.y - 2}
                fontSize={12}
                fontWeight={500}
                fill="#F5F5F5"
                style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
              >
                {n.label}
              </text>
              <text
                x={474}
                y={n.y + 13}
                fontSize={10}
                fill="#666666"
                style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
              >
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

type ArchHover = "sdk" | "managed" | "aws" | "email" | "mobile" | null;

/**
 * Section 2 Illustration — Shows one SDK / API contract routing through either
 * Managed Cloud or 1-Click AWS VPC (Lambda, SQS, DynamoDB) to Email & WhatsApp/SMS.
 */
export function PaperplaneArchitectureDiagram() {
  const [hovered, setHovered] = useState<ArchHover>(null);

  const litSdkToManaged =
    hovered === "sdk" || hovered === "managed" || hovered === "email";
  const litSdkToAws =
    hovered === "sdk" || hovered === "aws" || hovered === "mobile";
  const litOutEmail =
    hovered === "email" || hovered === "managed" || hovered === "sdk";
  const litOutMobile =
    hovered === "mobile" || hovered === "aws" || hovered === "sdk";

  return (
    <div className="w-full select-none">
      <svg
        viewBox="0 0 640 270"
        className="block w-full h-auto"
        role="img"
        aria-label="Paperplane architecture: pp.send and pp.verify route through Managed Cloud or your own AWS account to Email and WhatsApp or SMS"
      >
        {/* Left -> Middle Curves */}
        <path
          d="M 164 130 C 206 130, 208 76, 248 76"
          fill="none"
          stroke={litSdkToManaged ? "#7950EE" : "#262626"}
          strokeWidth={litSdkToManaged ? 1.45 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d="M 164 140 C 206 140, 208 194, 248 194"
          fill="none"
          stroke={litSdkToAws ? "#7950EE" : "#262626"}
          strokeWidth={litSdkToAws ? 1.45 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Middle -> Right Curves */}
        <path
          d="M 412 76 C 446 76, 446 76, 476 76"
          fill="none"
          stroke={litOutEmail ? "#7950EE" : "#262626"}
          strokeWidth={litOutEmail ? 1.45 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d="M 412 194 C 446 194, 446 194, 476 194"
          fill="none"
          stroke={litOutMobile ? "#7950EE" : "#262626"}
          strokeWidth={litOutMobile ? 1.45 : 1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        {/* Subtle cross-links so both runtimes clearly serve both channels */}
        <path
          d="M 412 88 C 446 88, 446 182, 476 182"
          fill="none"
          stroke={hovered === "managed" || hovered === "mobile" ? "#7950EE" : "#1C1C1C"}
          strokeWidth={1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />
        <path
          d="M 412 182 C 446 182, 446 88, 476 88"
          fill="none"
          stroke={hovered === "aws" || hovered === "email" ? "#7950EE" : "#1C1C1C"}
          strokeWidth={1}
          strokeLinecap="round"
          className="transition-colors duration-200"
        />

        {/* Left Node: SDK / ArcAuth */}
        <g
          onMouseEnter={() => setHovered("sdk")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={16}
            y={84}
            width={148}
            height={102}
            rx={12}
            fill={hovered === "sdk" ? "#111111" : "#0A0A0A"}
            stroke={hovered === "sdk" ? "#7950EE" : "#262626"}
            strokeWidth={hovered === "sdk" ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(81, 102)"
            style={{ color: hovered === "sdk" ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <Code2 size={18} strokeWidth={1.75} />
          </g>
          <text
            x={90}
            y={140}
            textAnchor="middle"
            fontSize={11.5}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            App / ArcAuth
          </text>
          <text
            x={90}
            y={158}
            textAnchor="middle"
            fontSize={9}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            pp.send() · pp.verify()
          </text>
        </g>

        {/* Middle Top: Managed Cloud */}
        <g
          onMouseEnter={() => setHovered("managed")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={248}
            y={30}
            width={164}
            height={92}
            rx={12}
            fill={hovered === "managed" ? "#111111" : "#0A0A0A"}
            stroke={litSdkToManaged ? "#7950EE" : "#262626"}
            strokeWidth={litSdkToManaged ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(321, 46)"
            style={{ color: litSdkToManaged ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <PaperplaneVectorMark size={18} />
          </g>
          <text
            x={330}
            y={82}
            textAnchor="middle"
            fontSize={11}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Managed Cloud
          </text>
          <text
            x={330}
            y={100}
            textAnchor="middle"
            fontSize={9}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            Built into Arcops · $0 verify
          </text>
        </g>

        {/* Middle Bottom: BYO AWS VPC */}
        <g
          onMouseEnter={() => setHovered("aws")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={248}
            y={148}
            width={164}
            height={92}
            rx={12}
            fill={hovered === "aws" ? "#111111" : "#0A0A0A"}
            stroke={litSdkToAws ? "#7950EE" : "#262626"}
            strokeWidth={litSdkToAws ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(321, 164)"
            style={{ color: litSdkToAws ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <Cloud size={18} strokeWidth={1.75} />
          </g>
          <text
            x={330}
            y={200}
            textAnchor="middle"
            fontSize={11}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Your AWS Account
          </text>
          <text
            x={330}
            y={218}
            textAnchor="middle"
            fontSize={9}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            Lambda · SQS · DynamoDB
          </text>
        </g>

        {/* Right Top: Email Providers */}
        <g
          onMouseEnter={() => setHovered("email")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={476}
            y={30}
            width={148}
            height={92}
            rx={12}
            fill={hovered === "email" ? "#111111" : "#0A0A0A"}
            stroke={litOutEmail ? "#7950EE" : "#262626"}
            strokeWidth={litOutEmail ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(541, 46)"
            style={{ color: litOutEmail ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <Mail size={18} strokeWidth={1.75} />
          </g>
          <text
            x={550}
            y={82}
            textAnchor="middle"
            fontSize={11}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Email OTP
          </text>
          <text
            x={550}
            y={100}
            textAnchor="middle"
            fontSize={9}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            SES · Resend · SMTP
          </text>
        </g>

        {/* Right Bottom: Mobile Providers */}
        <g
          onMouseEnter={() => setHovered("mobile")}
          onMouseLeave={() => setHovered(null)}
          className="cursor-pointer outline-none"
        >
          <rect
            x={476}
            y={148}
            width={148}
            height={92}
            rx={12}
            fill={hovered === "mobile" ? "#111111" : "#0A0A0A"}
            stroke={litOutMobile ? "#7950EE" : "#262626"}
            strokeWidth={litOutMobile ? 1.25 : 1}
            className="transition-colors duration-200"
          />
          <g
            transform="translate(541, 164)"
            style={{ color: litOutMobile ? "#F5F5F5" : "#A3A3A3" }}
            className="transition-colors duration-200"
          >
            <Smartphone size={18} strokeWidth={1.75} />
          </g>
          <text
            x={550}
            y={200}
            textAnchor="middle"
            fontSize={11}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            WhatsApp / SMS
          </text>
          <text
            x={550}
            y={218}
            textAnchor="middle"
            fontSize={9}
            fill="#737373"
            style={{ fontFamily: "var(--font-mono, ui-monospace, monospace)" }}
          >
            Meta API · SNS · Twilio
          </text>
        </g>
      </svg>
    </div>
  );
}

const CHANNEL_PREVIEW: Record<
  ChannelId,
  {
    label: string;
    target: string;
    provider: string;
    latencyMs: number;
    sender: string;
    subject?: string;
    authBadge: string;
  }
> = {
  email: {
    label: "Email OTP",
    target: "user@acme.dev",
    provider: "AWS SES · SPF/DKIM",
    latencyMs: 142,
    sender: "auth@usepaperplane.tech",
    subject: "482 910 is your verification code",
    authBadge: "SPF/DKIM pass",
  },
  mobile: {
    label: "WhatsApp / SMS",
    target: "+919876543210",
    provider: "Meta Cloud API · AWS SNS",
    latencyMs: 142,
    sender: "Arcops Verify",
    authBadge: "Verified Business",
  },
};

function buildSdkSnippet(channel: ChannelId): string {
  const cfg = CHANNEL_PREVIEW[channel];
  return `import { pp } from "paperplane-sdk";

pp.apiKey = "pp_live_your_key";

// 1. Send OTP (Email or Phone)
await pp.send("${cfg.target}");

// 2. Verify OTP ($0 verification fee, 300s TTL)
const res = await pp.verify("${cfg.target}", "482910");
console.log(res.verified); // true`;
}

export function PaperplaneInteractivePreview() {
  const reduceMotion = Boolean(useReducedMotion());
  const [channel, setChannel] = useState<ChannelId>("email");
  const [verifyState, setVerifyState] = useState<VerifyState>("dispatched");
  const [copied, setCopied] = useState(false);

  const cfg = CHANNEL_PREVIEW[channel];
  const snippet = useMemo(() => buildSdkSnippet(channel), [channel]);

  const handleChannelChange = (val: unknown) => {
    if (val === "email" || val === "mobile") {
      setChannel(val);
      setVerifyState("dispatched");
      setCopied(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Tabs.Root value={channel} onValueChange={handleChannelChange}>
      <div className="rounded-xl border border-[#262626] bg-[#080808] overflow-hidden">
        {/* Top Bar with Channel Tabs + Copy */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#1C1C1C] bg-[#0A0A0A]">
          <Tabs.List
            aria-label="Select OTP delivery channel"
            className="inline-flex items-center rounded-md border border-[#1C1C1C] bg-[#000000] p-0.5"
          >
            {(["email", "mobile"] as const).map((id) => {
              const isSelected = channel === id;
              return (
                <Tabs.Tab
                  key={id}
                  value={id}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[5px] transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#7950EE] ${
                    isSelected
                      ? "text-[#F5F5F5]"
                      : "text-[#737373] hover:text-[#A3A3A3]"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="paperplane-sdk-tab"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 rounded-[5px] bg-[#161616] border border-[#7950EE]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {id === "email" ? (
                      <Mail className="size-3.5" />
                    ) : (
                      <MessageSquare className="size-3.5" />
                    )}
                    {CHANNEL_PREVIEW[id].label}
                  </span>
                </Tabs.Tab>
              );
            })}
          </Tabs.List>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[11px] text-[#737373]">
              npm i paperplane-sdk
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md border border-[#262626] bg-[#111111] hover:border-[#404040] text-[11px] font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-[#7950EE]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2-Pane Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#1C1C1C]">
          {/* Left Pane: Real paperplane-sdk Snippet */}
          <div className="lg:col-span-7 bg-[#0A0A0A] p-5 sm:p-6 overflow-x-auto">
            <pre className="font-mono text-[12.5px] leading-[1.7] text-[#D4D4D4] m-0">
              <code>
                <span className="text-[#737373]">import</span> {"{ pp }"}{" "}
                <span className="text-[#737373]">from</span>{" "}
                <span className="text-[#A3A3A3]">&quot;paperplane-sdk&quot;</span>
                ;{"\n\n"}
                pp.apiKey ={" "}
                <span className="text-[#A3A3A3]">
                  &quot;pp_live_your_key&quot;
                </span>
                ;{"\n\n"}
                <span className="text-[#525252]">
                  {"// 1. Send OTP (Email or Phone)"}
                </span>
                {"\n"}
                <span className="text-[#737373]">await</span> pp.
                <span className="text-[#7950EE]">send</span>(
                <span className="text-[#F5F5F5]">&quot;{cfg.target}&quot;</span>
                );{"\n\n"}
                <span className="text-[#525252]">
                  {"// 2. Verify OTP ($0 verification fee, 300s TTL)"}
                </span>
                {"\n"}
                <span className="text-[#737373]">const</span> res ={" "}
                <span className="text-[#737373]">await</span> pp.
                <span className="text-[#7950EE]">verify</span>(
                <span className="text-[#F5F5F5]">&quot;{cfg.target}&quot;</span>
                , <span className="text-[#F5F5F5]">&quot;482910&quot;</span>);
                {"\n"}
                console.log(res.verified);{" "}
                <span className="text-[#525252]">{"// true"}</span>
              </code>
            </pre>
          </div>

          {/* Right Pane: Realistic OTP Envelope / WhatsApp Card + Verify Simulation */}
          <div className="lg:col-span-5 bg-[#080808] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={channel}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.22, ease: SMOOTH_EASE }
                }
                className="rounded-lg border border-[#262626] bg-[#111111] overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-[#1C1C1C] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#F5F5F5] truncate">
                      {cfg.sender}
                    </span>
                    <span className="font-mono text-[10px] text-[#737373] border border-[#262626] rounded px-1.5 py-0.5 shrink-0">
                      {cfg.authBadge}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-[#737373] truncate">
                    To: <span className="text-[#A3A3A3]">{cfg.target}</span>
                  </div>
                  {cfg.subject ? (
                    <div className="text-[11px] text-[#A3A3A3] truncate">
                      {cfg.subject}
                    </div>
                  ) : null}
                </div>

                <div className="px-4 py-4 space-y-3">
                  <div className="flex items-center justify-between rounded-md border border-[#262626] bg-[#080808] px-3.5 py-2.5">
                    <span className="font-mono text-lg tracking-[0.2em] font-medium text-[#F5F5F5]">
                      482 910
                    </span>
                    <span className="font-mono text-[10.5px] text-[#737373]">
                      300s TTL
                    </span>
                  </div>

                  <div className="font-mono text-[10.5px] text-[#525252]">
                    {cfg.provider}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2 rounded-md border border-[#1C1C1C] bg-[#0A0A0A] px-3 py-2">
                <span className="font-mono text-[11px] text-[#737373]">
                  res.verified
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  {verifyState === "dispatched" ? (
                    <motion.span
                      key="dispatched"
                      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={
                        reduceMotion ? { duration: 0 } : { duration: 0.18 }
                      }
                      className="font-mono text-[11px] text-[#A3A3A3]"
                    >
                      pending
                    </motion.span>
                  ) : (
                    <motion.span
                      key="verified"
                      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={
                        reduceMotion ? { duration: 0 } : { duration: 0.18 }
                      }
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5F5F5]"
                    >
                      <ShieldCheck className="size-3.5 text-[#7950EE]" />
                      true ({cfg.latencyMs}ms · $0)
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() =>
                  setVerifyState((prev) =>
                    prev === "dispatched" ? "verified" : "dispatched"
                  )
                }
                className={`w-full inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-lg text-xs font-medium transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#7950EE] ${
                  verifyState === "verified"
                    ? "border border-[#7950EE] bg-[#111111] text-[#F5F5F5] hover:bg-[#161616]"
                    : "bg-[#F5F5F5] hover:bg-white text-[#000000]"
                }`}
              >
                {verifyState === "verified" ? (
                  <>
                    <RotateCcw className="size-3.5" />
                    <span>Reset</span>
                  </>
                ) : (
                  <span>Run pp.verify()</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Tabs.Root>
  );
}
