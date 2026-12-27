"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CreditCard,
  Database,
  FolderArchive,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Tag,
  Users,
  XCircle,
} from "lucide-react";
import { SiGithub, SiGoogle, SiRazorpay, SiStripe } from "react-icons/si";
import { AnimatedBackground } from "@/components/motion-primitives/animated-background";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function flatHexPoints(cx: number, cy: number, radius: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 6) * Math.PI * 2;
    return `${(cx + radius * Math.cos(a)).toFixed(1)},${(cy + radius * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

function FlatPin({
  at,
  size = 38,
  iconSize = 18,
  active = false,
  label,
  labelPos = "bottom",
  onClick,
  onHoverChange,
  ariaLabel,
  children,
}: {
  at: [number, number];
  size?: number;
  iconSize?: number;
  active?: boolean;
  label?: string;
  labelPos?: "top" | "bottom";
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const interactive = Boolean(onClick || onHoverChange);
  const highlighted = interactive && (hovered || focused);
  const cx = at[0];
  const cy = at[1];
  const half = size / 2;
  const rx = Math.round(size * 0.24);

  return (
    <g
      onClick={onClick}
      onMouseEnter={
        interactive
          ? () => {
              setHovered(true);
              onHoverChange?.(true);
            }
          : undefined
      }
      onMouseLeave={
        interactive
          ? () => {
              setHovered(false);
              onHoverChange?.(false);
            }
          : undefined
      }
      onFocus={
        interactive
          ? () => {
              setFocused(true);
              onHoverChange?.(true);
            }
          : undefined
      }
      onBlur={
        interactive
          ? () => {
              setFocused(false);
              onHoverChange?.(false);
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={ariaLabel ?? label}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={interactive ? "cursor-pointer outline-none" : undefined}
    >
      <rect
        x={cx - half}
        y={cy - half}
        width={size}
        height={size}
        rx={rx}
        fill={highlighted ? "#1A1A1A" : active ? "#161616" : "#111111"}
        stroke={focused || hovered ? "#7950EE" : active ? "#525252" : "#2E2E2E"}
        strokeWidth={focused || hovered ? 1.4 : active ? 1.2 : 1}
        className="transition-colors duration-200"
      />
      <g
        transform={`translate(${cx - iconSize / 2}, ${cy - iconSize / 2})`}
        style={{
          color: highlighted ? "#7950EE" : active ? "#F5F5F5" : "#A3A3A3",
        }}
        className="transition-colors duration-200"
      >
        {children}
      </g>
      {label ? (
        <text
          x={cx}
          y={labelPos === "top" ? cy - half - 8 : cy + half + 14}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill={active || highlighted ? "#F5F5F5" : "#A3A3A3"}
          className="transition-colors duration-200"
          style={{
            fontFamily: "var(--font-sans, system-ui, sans-serif)",
          }}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

const DISPOSABLE_DOMAINS = new Set([
  "10minutemail.com",
  "10minutemail.net",
  "anonbox.net",
  "burnermail.io",
  "crazymailing.com",
  "discard.email",
  "dispostable.com",
  "dropmail.me",
  "emailfake.com",
  "emailondeck.com",
  "fakeinbox.com",
  "generator.email",
  "getairmail.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.biz",
  "guerrillamail.com",
  "guerrillamail.de",
  "guerrillamail.net",
  "guerrillamail.org",
  "harakirimail.com",
  "inboxkitten.com",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailinator.net",
  "mailnesia.com",
  "mintemail.com",
  "moakt.com",
  "mohmal.com",
  "mytemp.email",
  "nada.email",
  "sharklasers.com",
  "spamgourmet.com",
  "temp-mail.io",
  "temp-mail.org",
  "tempail.com",
  "tempmail.com",
  "tempmail.net",
  "tempmailo.com",
  "tempr.email",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.io",
  "trashmail.net",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
]);

function checkEmailGuard(rawEmail: string): {
  allowed: boolean;
  reason?: string;
} {
  const trimmed = rawEmail.trim().toLowerCase();
  const atIdx = trimmed.lastIndexOf("@");
  if (atIdx <= 0 || atIdx >= trimmed.length - 1) {
    return { allowed: false, reason: "Enter a valid email address." };
  }
  const local = trimmed.slice(0, atIdx);
  const domain = trimmed.slice(atIdx + 1);

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      allowed: false,
      reason: "Disposable email blocked before any OTP is sent.",
    };
  }
  const labels = domain.split(".");
  for (let i = 1; i < labels.length - 1; i++) {
    const parent = labels.slice(i).join(".");
    if (DISPOSABLE_DOMAINS.has(parent)) {
      return {
        allowed: false,
        reason: `Throwaway domain (${parent}) blocked automatically.`,
      };
    }
  }
  if (local.includes("+")) {
    return {
      allowed: false,
      reason: "Email '+' aliases are blocked to stop duplicate accounts.",
    };
  }
  return { allowed: true };
}

/* ============================================================================
 * 1. ARCAUTH HERO — FLAT 2D EDITORIAL LINE-ART HUB + UPRIGHT ICONS
 * ============================================================================ */

type HeroFocus = "all" | "signin" | "payments" | "teams";

interface HubNodeSpec {
  id: string;
  label: string;
  group: Exclude<HeroFocus, "all">;
  x: number;
  y: number;
  startX: number;
  startY: number;
  midX: number;
  midY: number;
  endX: number;
  endY: number;
}

const HUB_NODES: HubNodeSpec[] = [
  {
    id: "google",
    label: "Google",
    group: "signin",
    x: 92,
    y: 72,
    startX: 118,
    startY: 72,
    midX: 196,
    midY: 88,
    endX: 262,
    endY: 162,
  },
  {
    id: "email",
    label: "Email OTP",
    group: "signin",
    x: 72,
    y: 190,
    startX: 98,
    startY: 190,
    midX: 176,
    midY: 190,
    endX: 254,
    endY: 190,
  },
  {
    id: "stripe",
    label: "Checkout API",
    group: "payments",
    x: 92,
    y: 308,
    startX: 118,
    startY: 308,
    midX: 196,
    midY: 292,
    endX: 262,
    endY: 218,
  },
  {
    id: "github",
    label: "GitHub",
    group: "signin",
    x: 508,
    y: 72,
    startX: 482,
    startY: 72,
    midX: 404,
    midY: 88,
    endX: 338,
    endY: 162,
  },
  {
    id: "mobile",
    label: "Mobile OTP",
    group: "signin",
    x: 528,
    y: 190,
    startX: 502,
    startY: 190,
    midX: 424,
    midY: 190,
    endX: 346,
    endY: 190,
  },
  {
    id: "teams",
    label: "Workspaces",
    group: "teams",
    x: 508,
    y: 308,
    startX: 482,
    startY: 308,
    midX: 404,
    midY: 292,
    endX: 338,
    endY: 218,
  },
];

const HERO_READOUTS: Record<HeroFocus, string> = {
  all: "OAuth, Email & Mobile OTPs, Stripe & Razorpay Checkout API, and scoped workspaces.",
  signin: "Google, GitHub, Magic Links, and Email & Mobile OTPs with bot protection.",
  payments: "One-time Stripe & Razorpay checkout sessions, payment verification, and coupons.",
  teams: "Simple tenant workspaces separated by Sandbox, Public, and Admin keys.",
};

function renderHubIcon(id: string) {
  switch (id) {
    case "google":
      return <SiGoogle size={18} />;
    case "github":
      return <SiGithub size={18} />;
    case "email":
      return <Mail size={18} strokeWidth={1.75} />;
    case "mobile":
      return <Smartphone size={18} strokeWidth={1.75} />;
    case "stripe":
      return <SiStripe size={18} />;
    default:
      return <Users size={18} strokeWidth={1.75} />;
  }
}

export function ArcAuthOpticalPrismHero() {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const ribbons = useMemo(
    () =>
      HUB_NODES.map((node) => ({
        ...node,
        ribbon: inkDoubleRibbon(
          [
            [node.startX, node.startY],
            [node.midX, node.midY],
            [node.endX, node.endY],
          ],
          6.5,
          1.2,
          [0.35, 0.85],
          20
        ),
      })),
    []
  );

  const outerHex = useMemo(() => flatHexPoints(300, 190, 48), []);
  const innerHex = useMemo(() => flatHexPoints(300, 190, 35), []);

  return (
    <div className="w-full select-none">
      {/* Pure Flat 2D Editorial Line-Art Diagram */}
      <div className="w-full">
        <svg
          viewBox="0 0 600 380"
          className="block w-full h-auto"
          role="img"
          aria-label="Flat 2D ArcAuth hub diagram connecting Google, GitHub, Email OTP, Mobile OTP, Checkout API, and Workspaces into one API key"
        >
          <circle
            cx={300}
            cy={190}
            r={126}
            fill="none"
            stroke="#1C1C1C"
            strokeWidth={1}
          />

          {ribbons.map((node) => {
            const isLit =
              hoveredNodeId === node.id || hoveredNodeId === "hub";
            return (
              <g key={`rib-${node.id}`}>
                <path
                  d={node.ribbon.body}
                  fill={isLit ? "#161616" : "#0C0C0C"}
                  className="transition-colors duration-200"
                />
                <path
                  d={node.ribbon.leftStroke}
                  fill="none"
                  stroke={isLit ? "#7950EE" : "#2D2D2D"}
                  strokeWidth={isLit ? 1.35 : 1}
                  strokeLinecap="round"
                  className="transition-colors duration-200"
                />
                <path
                  d={node.ribbon.rightStroke}
                  fill="none"
                  stroke={isLit ? "#7950EE" : "#262626"}
                  strokeWidth={isLit ? 1.35 : 1}
                  strokeLinecap="round"
                  className="transition-colors duration-200"
                />
              </g>
            );
          })}

          <polygon
            points={outerHex}
            fill="#0A0A0A"
            stroke={hoveredNodeId !== null ? "#7950EE" : "#3F3F3F"}
            strokeWidth={hoveredNodeId !== null ? 1.4 : 1.25}
            strokeLinejoin="round"
            className="transition-colors duration-200"
          />
          <polygon
            points={innerHex}
            fill="#161616"
            stroke="#2E2E2E"
            strokeWidth={1}
            strokeLinejoin="round"
          />

          <FlatPin
            at={[300, 190]}
            size={40}
            iconSize={19}
            active
            onHoverChange={(h) =>
              setHoveredNodeId((curr) =>
                h ? "hub" : curr === "hub" ? null : curr
              )
            }
            ariaLabel="Highlight all ArcAuth capabilities"
          >
            <KeyRound size={19} strokeWidth={1.75} />
          </FlatPin>
          <text
            x={300}
            y={256}
            textAnchor="middle"
            fontSize={11}
            fontWeight={500}
            fill="#F5F5F5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            One key
          </text>

          {ribbons.map((node) => {
            const isLit =
              hoveredNodeId === node.id || hoveredNodeId === "hub";
            return (
              <FlatPin
                key={`pin-${node.id}`}
                at={[node.x, node.y]}
                size={42}
                iconSize={18}
                active={isLit}
                label={node.label}
                labelPos="bottom"
                onHoverChange={(h) =>
                  setHoveredNodeId((curr) =>
                    h ? node.id : curr === node.id ? null : curr
                  )
                }
                ariaLabel={`Highlight ${node.label}`}
              >
                {renderHubIcon(node.id)}
              </FlatPin>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. ARCAUTH 3-KEY ROUTING — CLEAN LEFT-TO-RIGHT 2D FAN-OUT (ZERO CLUTTER)
 * ============================================================================ */

export type ScopeKey = "sandbox" | "public" | "admin";

interface ScopeTarget {
  id: string;
  label: string;
  y: number;
  allowedFor: ScopeKey[];
  renderIcon: () => React.ReactNode;
}

const SCOPE_TARGETS: ScopeTarget[] = [
  {
    id: "sandbox-data",
    label: "Sandbox DB, files & auth",
    y: 42,
    allowedFor: ["sandbox"],
    renderIcon: () => <Database size={15} strokeWidth={1.75} />,
  },
  {
    id: "deploy",
    label: "Direct deploy & GitHub import",
    y: 100,
    allowedFor: ["sandbox"],
    renderIcon: () => <FolderArchive size={15} strokeWidth={1.75} />,
  },
  {
    id: "live-auth",
    label: "Live app (auth & checkout)",
    y: 158,
    allowedFor: ["public", "admin"],
    renderIcon: () => <CreditCard size={15} strokeWidth={1.75} />,
  },
  {
    id: "prod-admin",
    label: "Prod admin, deletes & secrets",
    y: 216,
    allowedFor: ["admin"],
    renderIcon: () => <Lock size={15} strokeWidth={1.75} />,
  },
];

const KEY_SPECS: Record<
  ScopeKey,
  {
    label: string;
    short: string;
    prefix: string;
    summary: string;
  }
> = {
  sandbox: {
    label: "Sandbox key",
    short: "Sandbox key",
    prefix: "sbx_...",
    summary: "Isolated sandbox DB, files, and auth plus Direct deploy & GitHub import. Zero production access.",
  },
  public: {
    label: "Public (Anon) key",
    short: "Public key",
    prefix: "anon_...",
    summary: "Client-safe production key for sign-in, OTPs, Checkout API, and safe reads/uploads. Destructive deletes and secrets are blocked.",
  },
  admin: {
    label: "Admin key",
    short: "Admin key",
    prefix: "admin_...",
    summary: "Server-only production key with full access to production DB, files, deletes, secrets, and projects. Isolated from sandbox and Direct deploy.",
  },
};

export function ArcAuthBoundaryCutaway({
  activeKey: controlledKey,
  onActiveKeyChange,
}: {
  activeKey?: ScopeKey;
  onActiveKeyChange?: (key: ScopeKey) => void;
} = {}) {
  const reduceMotion = Boolean(useReducedMotion());
  const [internalKey, setInternalKey] = useState<ScopeKey>("sandbox");
  const [hoveredId, setHoveredId] = useState<"key" | string | null>(null);
  const activeKey = controlledKey ?? internalKey;
  const setActiveKey = (next: ScopeKey) => {
    if (onActiveKeyChange) {
      onActiveKeyChange(next);
    } else {
      setInternalKey(next);
    }
  };
  const spec = KEY_SPECS[activeKey];
  const activeTargetIds = SCOPE_TARGETS.filter((t) =>
    t.allowedFor.includes(activeKey)
  ).map((t) => t.id);

  return (
    <div className="w-full space-y-5 select-none">
      {/* Clean Pill Key Switcher — Zero Horizontal Divider */}
      <div className="flex justify-start">
        <div
          role="tablist"
          aria-label="Inspect API key permissions"
          className="inline-flex items-center rounded-lg border border-[#262626] bg-[#000000] p-1 text-xs font-medium"
        >
          <AnimatedBackground
            defaultValue={activeKey}
            onValueChange={(id) => {
              if (id === "sandbox" || id === "public" || id === "admin") {
                setActiveKey(id);
              }
            }}
            className="rounded-md bg-[#1C1C1C] border border-[#2E2E2E]"
            transition={{
              type: "spring",
              bounce: 0.15,
              duration: reduceMotion ? 0 : 0.28,
            }}
          >
            {(["sandbox", "public", "admin"] as ScopeKey[]).map((keyId) => (
              <button
                key={keyId}
                type="button"
                role="tab"
                data-id={keyId}
                aria-selected={activeKey === keyId}
                className={`px-3 py-1.5 transition-colors cursor-pointer ${
                  activeKey === keyId
                    ? "text-[#F5F5F5]"
                    : "text-[#737373] hover:text-[#F5F5F5]"
                }`}
              >
                {KEY_SPECS[keyId].label}
              </button>
            ))}
          </AnimatedBackground>
        </div>
      </div>

      {/* Crisp Left-to-Right 2D Vector Diagram */}
      <div className="w-full">
        <svg
          viewBox="0 0 680 258"
          className="block w-full h-auto"
          role="img"
          aria-label={`Flat 2D permission diagram showing what ${spec.label} can reach`}
        >
          {/* Smooth 2D Bézier Curves */}
          {SCOPE_TARGETS.map((target) => {
            const allowed = target.allowedFor.includes(activeKey);
            const isCurveHovered =
              hoveredId === target.id || (hoveredId === "key" && allowed);
            const isLit = allowed || isCurveHovered;
            const activeIdx = activeTargetIds.indexOf(target.id);
            return (
              <g key={`curve-${target.id}`}>
                <motion.path
                  key={`path-${target.id}-${activeKey}`}
                  d={`M 188 129 C 264 129, 264 ${target.y}, 338 ${target.y}`}
                  fill="none"
                  stroke={isLit ? "#7950EE" : "#262626"}
                  strokeWidth={isCurveHovered ? 2.1 : allowed ? 1.55 : 1.1}
                  strokeLinecap="round"
                  className="transition-colors duration-200"
                  initial={reduceMotion || !allowed ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.42,
                    delay: reduceMotion ? 0 : Math.max(0, activeIdx) * 0.05,
                    ease: SMOOTH_EASE,
                  }}
                />
              </g>
            );
          })}

          {/* Left: Single Active Key Card */}
          <g
            onMouseEnter={() => setHoveredId("key")}
            onMouseLeave={() =>
              setHoveredId((curr) => (curr === "key" ? null : curr))
            }
            onFocus={() => setHoveredId("key")}
            onBlur={() =>
              setHoveredId((curr) => (curr === "key" ? null : curr))
            }
            tabIndex={0}
            aria-label={spec.label}
            className="cursor-pointer outline-none"
          >
            <rect
              x={16}
              y={84}
              width={172}
              height={90}
              rx={14}
              fill={hoveredId === "key" ? "#111111" : "#0A0A0A"}
              stroke="#7950EE"
              strokeWidth={hoveredId === "key" ? 1.6 : 1.25}
              className="transition-colors duration-200"
            />
            <rect
              x={30}
              y={109}
              width={36}
              height={36}
              rx={9}
              fill="#161616"
              stroke={hoveredId === "key" ? "#7950EE" : "#2E2E2E"}
              strokeWidth={1}
              className="transition-colors duration-200"
            />
            <g
              transform="translate(39, 118)"
              style={{ color: hoveredId === "key" ? "#7950EE" : "#F5F5F5" }}
              className="transition-colors duration-200"
            >
              <KeyRound size={18} strokeWidth={1.75} />
            </g>
            <text
              x={78}
              y={124}
              fontSize={12.5}
              fontWeight={500}
              fill="#F5F5F5"
              style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
            >
              {spec.short}
            </text>
            <text
              x={78}
              y={142}
              fontSize={10.5}
              fill="#737373"
              style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
            >
              {spec.prefix}
            </text>
          </g>

          {/* Right: 4 Clean Target Rows */}
          {SCOPE_TARGETS.map((target) => {
            const allowed = target.allowedFor.includes(activeKey);
            const isRowHovered = hoveredId === target.id;
            return (
              <g
                key={target.id}
                onMouseEnter={() => setHoveredId(target.id)}
                onMouseLeave={() =>
                  setHoveredId((curr) => (curr === target.id ? null : curr))
                }
                onFocus={() => setHoveredId(target.id)}
                onBlur={() =>
                  setHoveredId((curr) => (curr === target.id ? null : curr))
                }
                tabIndex={0}
                aria-label={`${target.label}: ${allowed ? "Allowed" : "Blocked"}`}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={338}
                  y={target.y - 21}
                  width={326}
                  height={42}
                  rx={10}
                  fill={isRowHovered ? "#121212" : allowed ? "#0D0D0D" : "#080808"}
                  stroke={isRowHovered ? "#7950EE" : allowed ? "#262626" : "#1C1C1C"}
                  strokeWidth={isRowHovered ? 1.35 : 1}
                  className="transition-colors duration-200"
                />
                <rect
                  x={348}
                  y={target.y - 14}
                  width={28}
                  height={28}
                  rx={7}
                  fill="#141414"
                  stroke={isRowHovered ? "#7950EE" : "#262626"}
                  strokeWidth={1}
                  className="transition-colors duration-200"
                />
                <g
                  transform={`translate(354.5, ${target.y - 7.5})`}
                  style={{
                    color: isRowHovered
                      ? "#7950EE"
                      : allowed
                        ? "#F5F5F5"
                        : "#525252",
                  }}
                  className="transition-colors duration-200"
                >
                  {target.renderIcon()}
                </g>
                <text
                  x={386}
                  y={target.y + 4}
                  fontSize={12}
                  fontWeight={500}
                  fill={isRowHovered || allowed ? "#F5F5F5" : "#737373"}
                  className="transition-colors duration-200"
                  style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
                >
                  {target.label}
                </text>

                {/* Minimal Right-Aligned Status Text */}
                <text
                  x={648}
                  y={target.y + 3.5}
                  textAnchor="end"
                  fontSize={10.5}
                  fontWeight={500}
                  fill={allowed ? "#6EE7B7" : "#737373"}
                  style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
                >
                  {allowed ? "Allowed" : "Blocked"}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p aria-live="polite" className="text-xs text-[#A3A3A3]">
        {spec.summary}
      </p>
    </div>
  );
}

/* ============================================================================
 * 3. CLEAN CENTERED MODAL PREVIEW — SIGN-IN & OTP | CHECKOUT API
 * ============================================================================ */

type PreviewTab = "login" | "checkout";

export function ArcAuthMinimalPreview() {
  const reduceMotion = Boolean(useReducedMotion());
  const [tab, setTab] = useState<PreviewTab>("login");

  // Login modal state
  const [authMethod, setAuthMethod] = useState<"email" | "mobile">("email");
  const [authSource, setAuthSource] = useState<"otp" | "google" | "github">("otp");
  const [emailInput, setEmailInput] = useState("alex@acme.com");
  const [phoneInput, setPhoneInput] = useState("+1 415 555 0194");
  const [otpStage, setOtpStage] = useState<"idle" | "otp" | "verified" | "blocked">("idle");
  const [otpDigits, setOtpDigits] = useState(["4", "8", "2", "9", "1", "0"]);
  const [blockReason, setBlockReason] = useState("");
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Checkout API modal state (one-time Checkout API only)
  const [gateway, setGateway] = useState<"stripe" | "razorpay">("stripe");
  const [couponApplied, setCouponApplied] = useState(false);
  const [checkoutPaid, setCheckoutPaid] = useState(false);

  const handleContinueAuth = (overrideEmail?: string) => {
    setAuthSource("otp");
    if (authMethod === "mobile") {
      setBlockReason("");
      setOtpStage("otp");
      return;
    }
    const target = overrideEmail ?? emailInput;
    const verdict = checkEmailGuard(target);
    if (!verdict.allowed) {
      setBlockReason(verdict.reason ?? "Blocked by bot defense.");
      setOtpStage("blocked");
      return;
    }
    setBlockReason("");
    setOtpStage("otp");
  };

  const handleOtpChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...otpDigits];
      next[index] = "";
      setOtpDigits(next);
      return;
    }
    const next = [...otpDigits];
    const chars = cleaned.slice(0, 6 - index).split("");
    chars.forEach((ch, offset) => {
      next[index + offset] = ch;
    });
    setOtpDigits(next);
    const focusIdx = Math.min(index + chars.length, 5);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace") {
      if (!otpDigits[index] && index > 0) {
        e.preventDefault();
        const next = [...otpDigits];
        next[index - 1] = "";
        setOtpDigits(next);
        otpInputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      otpInputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      e.preventDefault();
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (
    index: number,
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    e.preventDefault();
    const next = [...otpDigits];
    const start = pasted.length >= 6 ? 0 : index;
    const chars = pasted.slice(0, 6 - start).split("");
    chars.forEach((ch, offset) => {
      next[start + offset] = ch;
    });
    setOtpDigits(next);
    const focusIdx = Math.min(start + chars.length - 1, 5);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const amountLabel =
    gateway === "stripe"
      ? couponApplied
        ? "$39.20"
        : "$49.00"
      : couponApplied
        ? "₹3,920"
        : "₹4,900";

  const inspector = useMemo(() => {
    if (tab === "login") {
      const target = authMethod === "email" ? emailInput.trim() || "you@company.com" : phoneInput.trim() || "+1 415 555 0194";
      const otpCode = otpDigits.join("");

      if (otpStage === "blocked") {
        const atIdx = target.lastIndexOf("@");
        const domain = atIdx > -1 ? target.slice(atIdx + 1) : "unknown";
        const isPlusAlias = atIdx > -1 && target.slice(0, atIdx).includes("+");
        const errorCode = isPlusAlias
          ? "EMAIL_ALIAS_BLOCKED"
          : "DISPOSABLE_EMAIL_BLOCKED";
        return {
          method: "arcauth.otp.send()",
          status: `403 ${errorCode}`,
          tone: "error" as const,
          latency: "11ms",
          sdkCall: `await arcauth.otp.send({\n  channel: "email",\n  to: "${target}",\n  guard: "strict",\n});`,
          payload: JSON.stringify(
            {
              ok: false,
              status: 403,
              error: errorCode,
              domain,
              otp_dispatched: false,
              fee: "$0.00",
            },
            null,
            2
          ),
        };
      }

      if (otpStage === "otp") {
        return {
          method: "arcauth.otp.send()",
          status: "200 OK",
          tone: "ok" as const,
          latency: "42ms",
          sdkCall: `await arcauth.otp.send({\n  channel: "${authMethod === "email" ? "email" : "sms"}",\n  to: "${target}",\n});`,
          payload: JSON.stringify(
            {
              ok: true,
              status: "otp_sent",
              provider: "paperplane",
              channel: authMethod === "email" ? "email" : "sms",
              expires_in: 300,
              fee: "$0.00",
            },
            null,
            2
          ),
        };
      }

      if (otpStage === "verified") {
        if (authSource === "google" || authSource === "github") {
          return {
            method: "arcauth.oauth.signIn()",
            status: "200 OK",
            tone: "ok" as const,
            latency: "38ms",
            sdkCall: `await arcauth.oauth.signIn({\n  provider: "${authSource}",\n  scope: "anon",\n});`,
            payload: JSON.stringify(
              {
                ok: true,
                status: "authenticated",
                provider: authSource,
                session: {
                  key_scope: "anon",
                  token_type: "Bearer",
                },
                fee: "$0.00",
              },
              null,
              2
            ),
          };
        }

        return {
          method: "arcauth.otp.verify()",
          status: "200 OK",
          tone: "ok" as const,
          latency: "29ms",
          sdkCall: `await arcauth.otp.verify({\n  to: "${target}",\n  code: "${otpCode || "482910"}",\n});`,
          payload: JSON.stringify(
            {
              ok: true,
              status: "authenticated",
              provider: "paperplane",
              fee: "$0.00",
              session: {
                key_scope: "anon",
                token_type: "Bearer",
              },
            },
            null,
            2
          ),
        };
      }

      return {
        method: "arcauth.otp.send()",
        status: "READY",
        tone: "idle" as const,
        latency: "0ms",
        sdkCall: `await arcauth.otp.send({\n  channel: "${authMethod === "email" ? "email" : "sms"}",\n  to: "${target}",\n  guard: "strict",\n});`,
        payload: JSON.stringify(
          {
            ready: true,
            provider: "paperplane",
            bot_guard: "disposable + alias filter",
            key_scope: "anon_...",
            fee: "$0.00",
          },
          null,
          2
        ),
      };
    }

    const currency = gateway === "stripe" ? "USD" : "INR";
    const unitAmount =
      gateway === "stripe"
        ? couponApplied
          ? 3920
          : 4900
        : couponApplied
          ? 392000
          : 490000;

    if (checkoutPaid) {
      return {
        method: "arcauth.checkout.verify()",
        status: "200 OK",
        tone: "ok" as const,
        latency: "64ms",
        sdkCall: `await arcauth.checkout.verify({\n  gateway: "${gateway}",\n  sessionId: "chk_live_9f2a",\n});`,
        payload: JSON.stringify(
          {
            ok: true,
            status: "payment_verified",
            gateway,
            currency,
            amount: amountLabel,
            coupon: couponApplied ? "LAUNCH20" : null,
            fee: "$0.00",
          },
          null,
          2
        ),
      };
    }

    return {
      method: "arcauth.checkout.create()",
      status: couponApplied ? "200 COUPON_APPLIED" : "READY",
      tone: couponApplied ? ("ok" as const) : ("idle" as const),
      latency: couponApplied ? "19ms" : "0ms",
      sdkCall: `await arcauth.checkout.create({\n  gateway: "${gateway}",\n  sku: "starter_pack",\n  amount: ${unitAmount},\n  currency: "${currency}",${couponApplied ? '\n  coupon: "LAUNCH20",' : ""}\n});`,
      payload: JSON.stringify(
        {
          mode: "one_time",
          gateway,
          currency,
          total: amountLabel,
          coupon: couponApplied ? { code: "LAUNCH20", discount: "20%" } : null,
          platform_fee: "$0.00",
        },
        null,
        2
      ),
    };
  }, [
    tab,
    authMethod,
    authSource,
    emailInput,
    phoneInput,
    otpStage,
    otpDigits,
    gateway,
    couponApplied,
    checkoutPaid,
    amountLabel,
  ]);

  return (
    <div className="space-y-6">
      {/* Clean Pill Switcher — Only Sign-in & OTP + Checkout API */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="ArcAuth modal preview"
          className="inline-flex items-center rounded-lg border border-[#262626] bg-[#000000] p-1 text-xs font-medium"
        >
          <AnimatedBackground
            defaultValue={tab}
            onValueChange={(id) => {
              if (id === "login" || id === "checkout") setTab(id);
            }}
            className="rounded-md bg-[#1C1C1C] border border-[#2E2E2E]"
            transition={{
              type: "spring",
              bounce: 0.15,
              duration: reduceMotion ? 0 : 0.28,
            }}
          >
            <button
              type="button"
              role="tab"
              data-id="login"
              aria-selected={tab === "login"}
              className={`px-3.5 py-1.5 transition-colors cursor-pointer ${
                tab === "login"
                  ? "text-[#F5F5F5]"
                  : "text-[#737373] hover:text-[#F5F5F5]"
              }`}
            >
              Sign-in &amp; OTP
            </button>
            <button
              type="button"
              role="tab"
              data-id="checkout"
              aria-selected={tab === "checkout"}
              className={`px-3.5 py-1.5 transition-colors cursor-pointer ${
                tab === "checkout"
                  ? "text-[#F5F5F5]"
                  : "text-[#737373] hover:text-[#F5F5F5]"
              }`}
            >
              Checkout API
            </button>
          </AnimatedBackground>
        </div>

        <span className="text-xs text-[#737373]">
          {tab === "login"
            ? "OAuth, Email & Mobile OTPs with burner blocking"
            : "One-time Stripe & Razorpay Checkout API"}
        </span>
      </div>

      {/* 2-Column Interactive Split: Modal on Left + Live SDK & JSON Inspector on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive Modal Canvas */}
        <div className="lg:col-span-6 rounded-xl border border-[#1C1C1C] bg-[#000000] p-5 sm:p-8 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {tab === "login" ? (
              <motion.div
                key="modal-login"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: SMOOTH_EASE }}
                className="w-full max-w-[380px] min-h-[440px] rounded-xl border border-[#262626] bg-[#0A0A0A] p-6 flex flex-col justify-between gap-5"
              >
                {/* Modal Header */}
                <div className="text-center space-y-1">
                  <div className="size-9 mx-auto mb-3 rounded-lg border border-[#262626] bg-[#161616] flex items-center justify-center text-[#F5F5F5]">
                    <ShieldCheck className="size-4" />
                  </div>
                  <div className="text-base font-medium text-[#F5F5F5]">
                    Sign in to Acme
                  </div>
                  <p className="text-xs text-[#737373]">
                    Continue with OAuth or a one-time code
                  </p>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  {otpStage === "otp" ? (
                    <div className="space-y-4">
                      <div className="text-center text-xs text-[#A3A3A3]">
                        Enter the 6-digit code sent to{" "}
                        <span className="text-[#F5F5F5] font-mono">
                          {authMethod === "email" ? emailInput : phoneInput}
                        </span>
                      </div>

                      <div className="grid grid-cols-6 gap-2">
                        {otpDigits.map((digit, i) => (
                          <input
                            key={i}
                            ref={(el) => {
                              otpInputRefs.current[i] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            autoComplete={i === 0 ? "one-time-code" : "off"}
                            maxLength={1}
                            aria-label={`Code digit ${i + 1}`}
                            value={digit}
                            onChange={(e) => handleOtpChange(i, e.target.value)}
                            onKeyDown={(e) => handleOtpKeyDown(i, e)}
                            onPaste={(e) => handleOtpPaste(i, e)}
                            className="h-10 rounded-lg border border-[#262626] bg-[#000000] text-center font-mono text-sm text-[#F5F5F5] focus:outline-none focus:border-[#7950EE]"
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setAuthSource("otp");
                          setOtpStage("verified");
                        }}
                        className="w-full h-10 rounded-lg bg-[#7950EE] hover:bg-[#6940DE] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Verify &amp; sign in
                      </button>

                      <button
                        type="button"
                        onClick={() => setOtpStage("idle")}
                        className="w-full text-center text-xs text-[#737373] hover:text-[#F5F5F5] cursor-pointer"
                      >
                        Change {authMethod}
                      </button>
                    </div>
                  ) : otpStage === "verified" ? (
                    <div className="py-4 text-center space-y-3">
                      <div className="size-10 mx-auto rounded-full border border-[#143629] bg-[#0D2119] flex items-center justify-center text-[#6EE7B7]">
                        <Check className="size-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-[#F5F5F5]">
                          Signed in
                        </div>
                        <p className="text-xs text-[#737373]">
                          Session active · Verified with $0 OTP fee
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOtpStage("idle")}
                        className="text-xs text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 cursor-pointer"
                      >
                        Try again
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* OAuth Row */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setAuthSource("google");
                            setOtpStage("verified");
                          }}
                          className="h-9 rounded-lg border border-[#262626] bg-[#161616] hover:border-[#3A3A3A] text-xs font-medium text-[#F5F5F5] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <SiGoogle className="size-3.5" />
                          <span>Google</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthSource("github");
                            setOtpStage("verified");
                          }}
                          className="h-9 rounded-lg border border-[#262626] bg-[#161616] hover:border-[#3A3A3A] text-xs font-medium text-[#F5F5F5] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <SiGithub className="size-3.5" />
                          <span>GitHub</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-3 text-[11px] text-[#525252]">
                        <span className="h-px flex-1 bg-[#1C1C1C]" />
                        <span>or</span>
                        <span className="h-px flex-1 bg-[#1C1C1C]" />
                      </div>

                      {/* Email / Mobile Channel Switch */}
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 rounded-lg border border-[#1C1C1C] bg-[#000000] p-1 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setAuthMethod("email");
                              setOtpStage("idle");
                            }}
                            className={`py-1.5 rounded-md font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              authMethod === "email"
                                ? "bg-[#1C1C1C] text-[#F5F5F5]"
                                : "text-[#737373] hover:text-[#A3A3A3]"
                            }`}
                          >
                            <Mail className="size-3.5" />
                            <span>Email</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAuthMethod("mobile");
                              setOtpStage("idle");
                            }}
                            className={`py-1.5 rounded-md font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              authMethod === "mobile"
                                ? "bg-[#1C1C1C] text-[#F5F5F5]"
                                : "text-[#737373] hover:text-[#A3A3A3]"
                            }`}
                          >
                            <Smartphone className="size-3.5" />
                            <span>Mobile</span>
                          </button>
                        </div>

                        {authMethod === "email" ? (
                          <input
                            type="email"
                            aria-label="Email address"
                            value={emailInput}
                            onChange={(e) => {
                              setEmailInput(e.target.value);
                              setOtpStage("idle");
                            }}
                            placeholder="you@company.com"
                            className="w-full h-10 px-3 rounded-lg border border-[#262626] bg-[#000000] text-xs text-[#F5F5F5] placeholder:text-[#525252] focus:outline-none focus:border-[#7950EE]"
                          />
                        ) : (
                          <input
                            type="tel"
                            aria-label="Mobile number"
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value)}
                            placeholder="+1 415 555 0194"
                            className="w-full h-10 px-3 rounded-lg border border-[#262626] bg-[#000000] text-xs font-mono text-[#F5F5F5] placeholder:text-[#525252] focus:outline-none focus:border-[#7950EE]"
                          />
                        )}

                        {otpStage === "blocked" && (
                          <div className="flex items-start gap-2 rounded-lg border border-[#381D24] bg-[#1A0F13] px-3 py-2 text-[11px] text-[#FDA4AF]">
                            <XCircle className="size-3.5 shrink-0 mt-0.5" />
                            <span>{blockReason}</span>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => handleContinueAuth()}
                          className="w-full h-10 rounded-lg bg-[#7950EE] hover:bg-[#6940DE] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>Continue</span>
                          <ArrowRight className="size-3.5" />
                        </button>

                        {authMethod === "email" && (
                          <button
                            type="button"
                            onClick={() => {
                              const burner = "bot@mailinator.com";
                              setEmailInput(burner);
                              handleContinueAuth(burner);
                            }}
                            className="w-full text-center text-[11px] text-[#737373] hover:text-[#A3A3A3] cursor-pointer"
                          >
                            Test burner email block
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="modal-checkout"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: SMOOTH_EASE }}
                className="w-full max-w-[380px] min-h-[440px] rounded-xl border border-[#262626] bg-[#0A0A0A] p-6 flex flex-col justify-between gap-5"
              >
                {/* Checkout Header */}
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-base font-medium text-[#F5F5F5]">
                      Checkout
                    </div>
                    <p className="text-xs text-[#737373]">
                      One-time order · Checkout API
                    </p>
                  </div>
                  <div className="inline-flex items-center rounded-lg border border-[#262626] bg-[#000000] p-1 text-xs shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setGateway("stripe");
                        setCheckoutPaid(false);
                      }}
                      className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                        gateway === "stripe"
                          ? "bg-[#1C1C1C] text-[#F5F5F5]"
                          : "text-[#737373] hover:text-[#F5F5F5]"
                      }`}
                    >
                      <SiStripe className="size-3" />
                      <span>Stripe</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGateway("razorpay");
                        setCheckoutPaid(false);
                      }}
                      className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                        gateway === "razorpay"
                          ? "bg-[#1C1C1C] text-[#F5F5F5]"
                          : "text-[#737373] hover:text-[#F5F5F5]"
                      }`}
                    >
                      <SiRazorpay className="size-3" />
                      <span>Razorpay</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  {checkoutPaid ? (
                    <div className="py-5 text-center space-y-3">
                      <div className="size-10 mx-auto rounded-full border border-[#143629] bg-[#0D2119] flex items-center justify-center text-[#6EE7B7]">
                        <Check className="size-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-[#F5F5F5]">
                          Payment verified
                        </div>
                        <p className="text-xs text-[#737373]">
                          {amountLabel} captured via{" "}
                          {gateway === "stripe" ? "Stripe" : "Razorpay"} Checkout API
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCheckoutPaid(false)}
                        className="text-xs text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 cursor-pointer"
                      >
                        Reset demo
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Line Item */}
                      <div className="rounded-lg border border-[#1C1C1C] bg-[#000000] p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#F5F5F5] font-medium">
                            Starter Pack (one-time)
                          </span>
                          <span className="font-mono text-[#D4D4D4]">
                            {gateway === "stripe" ? "$49.00" : "₹4,900"}
                          </span>
                        </div>

                        {couponApplied && (
                          <div className="flex items-center justify-between text-xs text-[#6EE7B7]">
                            <span className="font-mono">Coupon LAUNCH20</span>
                            <span className="font-mono">-20%</span>
                          </div>
                        )}

                        <div className="pt-2.5 border-t border-[#1C1C1C] flex items-center justify-between text-sm font-medium text-[#F5F5F5]">
                          <span>Total</span>
                          <span className="font-mono tabular-nums">{amountLabel}</span>
                        </div>
                      </div>

                      {/* Promo Toggle */}
                      <button
                        type="button"
                        onClick={() => setCouponApplied((prev) => !prev)}
                        className="w-full h-9 px-3 rounded-lg border border-[#262626] bg-[#000000] hover:border-[#3A3A3A] text-xs text-[#A3A3A3] hover:text-[#F5F5F5] flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Tag className="size-3.5 text-[#737373]" />
                          <span>
                            {couponApplied
                              ? "LAUNCH20 applied"
                              : "Apply promo code LAUNCH20"}
                          </span>
                        </span>
                        <span className="font-mono text-[11px] text-[#F5F5F5]">
                          {couponApplied ? "Remove" : "Apply"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCheckoutPaid(true)}
                        className="w-full h-10 rounded-lg bg-[#7950EE] hover:bg-[#6940DE] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>Pay {amountLabel}</span>
                        <ArrowRight className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-[#1C1C1C] flex items-center justify-between text-[11px] text-[#737373]">
                  <span>Arcops Checkout API</span>
                  <span className="font-mono text-[#A3A3A3]">0% platform fee</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Minimal SDK & JSON Event Inspector */}
        <div className="lg:col-span-6 rounded-xl border border-[#262626] bg-[#0A0A0A] flex flex-col min-h-[440px] overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#1C1C1C]">
            <span className="text-xs font-mono text-[#F5F5F5] truncate">
              {inspector.method}
            </span>
            <div className="flex items-center gap-3 text-[11px] font-mono shrink-0">
              {inspector.latency !== "0ms" && (
                <span aria-live="polite" className="text-[#737373] tabular-nums">
                  {inspector.latency}
                </span>
              )}
              <span
                className={
                  inspector.tone === "error"
                    ? "text-[#FDA4AF]"
                    : inspector.tone === "ok"
                      ? "text-[#6EE7B7]"
                      : "text-[#737373]"
                }
              >
                {inspector.status}
              </span>
            </div>
          </div>

          <div className="flex-1 flex flex-col divide-y divide-[#1C1C1C]">
            {/* SDK Request */}
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#737373]">
                <span>Request</span>
                <span className="font-mono text-[11px] text-[#525252]">
                  TypeScript
                </span>
              </div>
              <pre className="text-xs font-mono leading-[1.65] text-[#D4D4D4] overflow-x-auto">
                <code>{inspector.sdkCall}</code>
              </pre>
            </div>

            {/* JSON Event Payload */}
            <div className="p-5 flex-1 flex flex-col space-y-3 bg-[#050505]">
              <div className="flex items-center justify-between text-xs text-[#737373]">
                <span>Response</span>
                <span className="font-mono text-[11px] text-[#525252]">
                  JSON
                </span>
              </div>
              <pre
                className={`flex-1 text-xs font-mono leading-[1.65] overflow-x-auto ${
                  inspector.tone === "error"
                    ? "text-[#FDA4AF]"
                    : inspector.tone === "ok"
                      ? "text-[#D4D4D4]"
                      : "text-[#A3A3A3]"
                }`}
              >
                <code>{inspector.payload}</code>
              </pre>
            </div>
          </div>

          <div className="px-5 py-3 border-t border-[#1C1C1C] flex items-center justify-between gap-3 text-[11px] font-mono text-[#737373]">
            <span>anon_...</span>
            <span>
              {tab === "login"
                ? "Paperplane OTP · $0.00"
                : "Checkout API · 0% fee"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
