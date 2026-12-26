"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Download,
  FileCode2,
  KeyRound,
  Loader2,
  LogIn,
} from "lucide-react";
import { arcauth } from "@/lib/arcauth";
import {
  buildAgentsMd,
  buildMcpConfig,
  getRecentSbxKey,
  MCP_URL,
  saveRecentSbxKey,
} from "@/lib/agents-md";
import {
  AgentSandboxWing,
  DeployBridgeVisual,
  DesktopBridgeRow,
  HumanProductionWing,
} from "@/components/get-started-wings";
import { cn } from "@/lib/utils";

type KeyRole = "sbx" | "anon" | "admin";
type Step = 1 | 2 | 3;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

const ROLE_OPTIONS: {
  role: KeyRole;
  label: string;
  hint: string;
  defaultName: string;
}[] = [
  {
    role: "sbx",
    label: "Sandbox",
    hint: "Recommended for dev & AI agents",
    defaultName: "Agent Sandbox Key",
  },
  {
    role: "anon",
    label: "Public (Anon)",
    hint: "Client-safe live app key",
    defaultName: "Production Client Key",
  },
  {
    role: "admin",
    label: "Admin",
    hint: "Server-only prod control",
    defaultName: "Production Admin Key",
  },
];

function isSessionValid(): boolean {
  if (typeof window === "undefined") return false;
  const raw =
    localStorage.getItem("arcauth_token") ||
    localStorage.getItem("authx_token");
  if (!raw) return false;
  const token = raw.replace(/^Bearer\s+/i, "").trim();
  const parts = token.split(".");
  if (parts.length === 3) {
    try {
      const payload = JSON.parse(
        atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")),
      );
      if (payload.exp && Date.now() >= payload.exp * 1000) return false;
    } catch {
      return false;
    }
  }
  return true;
}

export default function GetStartedPage() {
  const reduceMotion = Boolean(useReducedMotion());
  const [authChecked, setAuthChecked] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [step, setStep] = useState<Step>(1);

  const [role, setRole] = useState<KeyRole>("sbx");
  const [keyName, setKeyName] = useState("Agent Sandbox Key");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdKey, setCreatedKey] = useState<{
    rawKey: string;
    role: KeyRole;
  } | null>(null);

  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedMcp, setCopiedMcp] = useState(false);
  const [recentSbxKey, setRecentSbxKey] = useState<string | null>(null);

  useEffect(() => {
    setRecentSbxKey(getRecentSbxKey());
  }, [step]);

  useEffect(() => {
    const sync = () => {
      const authed = isSessionValid();
      setSignedIn(authed);
      setAuthChecked(true);
      setStep((prev) => (authed && prev === 1 ? 2 : !authed ? 1 : prev));
    };

    const id = requestAnimationFrame(sync);
    window.addEventListener("arcauth_login_success", sync);
    window.addEventListener("storage", sync);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("arcauth_login_success", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const effectiveKey = createdKey?.rawKey ?? recentSbxKey;
  const effectiveRole: KeyRole = createdKey?.role ?? (recentSbxKey ? "sbx" : role);

  const mcpConfig = useMemo(
    () =>
      buildMcpConfig({
        apiKey: effectiveKey,
        role: effectiveRole,
      }),
    [effectiveKey, effectiveRole],
  );

  const agentsMd = useMemo(
    () =>
      buildAgentsMd({
        apiKey: effectiveKey,
        role: effectiveRole,
      }),
    [effectiveKey, effectiveRole],
  );

  const selectRole = (next: KeyRole) => {
    setRole(next);
    const opt = ROLE_OPTIONS.find((o) => o.role === next);
    if (opt) setKeyName(opt.defaultName);
    setError(null);
  };

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating || !keyName.trim()) return;
    setCreating(true);
    setError(null);
    try {
      const res = await arcauth.createAPIKey(
        keyName.trim(),
        role as unknown as "anon" | "admin",
      );
      const rawKey = res.raw_key || res.key;
      if (!rawKey) {
        throw new Error("Key created, but secret value was not returned.");
      }
      const createdRole = (res.role as KeyRole) ?? role;
      setCreatedKey({
        rawKey,
        role: createdRole,
      });
      if (createdRole === "sbx") {
        saveRecentSbxKey(rawKey);
        setRecentSbxKey(rawKey);
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create API key. Check your session.",
      );
    } finally {
      setCreating(false);
    }
  };

  const copyKey = () => {
    if (!createdKey) return;
    navigator.clipboard.writeText(createdKey.rawKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 1800);
  };

  const copyMcpConfig = () => {
    navigator.clipboard.writeText(mcpConfig);
    setCopiedMcp(true);
    setTimeout(() => setCopiedMcp(false), 1800);
  };

  const downloadAgentsMd = () => {
    const blob = new Blob([agentsMd], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AGENTS.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const stepsMeta: { id: Step; label: string }[] = [
    { id: 1, label: "Sign in" },
    { id: 2, label: "Create key" },
    { id: 3, label: "Connect MCP" },
  ];

  const activeSideRole: KeyRole | null =
    step === 1 ? null : step === 2 ? role : effectiveRole;
  const agentFocused: boolean | null =
    activeSideRole === null ? null : activeSideRole === "sbx";
  const humanFocused: boolean | null =
    activeSideRole === null ? null : activeSideRole !== "sbx";

  return (
    <div className="min-h-[calc(100vh-140px)] bg-[#000000] text-[#F5F5F5] flex items-center justify-center px-6 py-10 lg:py-12">
      <div className="w-full max-w-[1400px] mx-auto space-y-4 xl:space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,32rem)_1fr] items-center gap-6 xl:gap-14 2xl:gap-20">
          {/* Visual 1 (Left, Desktop): AI Agents · Sandbox — centered in col 1 to meet bridge elbow */}
          <div className="hidden lg:flex justify-center">
            <AgentSandboxWing focused={agentFocused} />
          </div>

          {/* Center Onboarding Column */}
          <div className="w-full max-w-lg mx-auto space-y-6">
        {/* Compact Animated 3-Step Indicator */}
        <div className="flex items-center justify-between gap-2">
          {stepsMeta.map((s, idx) => {
            const done =
              (s.id === 1 && signedIn) ||
              (s.id === 2 && (Boolean(createdKey) || step > 2));
            const active = step === s.id;
            const canClick =
              s.id === 1
                ? !signedIn
                : signedIn && (s.id === 2 || s.id === 3);

            return (
              <React.Fragment key={s.id}>
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && setStep(s.id)}
                  className={cn(
                    "inline-flex items-center gap-2 text-xs font-medium transition-colors",
                    canClick ? "cursor-pointer" : "cursor-default",
                    active
                      ? "text-[#F5F5F5]"
                      : done
                        ? "text-[#A3A3A3]"
                        : "text-[#525252]",
                  )}
                >
                  <span
                    className={cn(
                      "size-5 rounded-full border flex items-center justify-center text-[10px] font-mono transition-colors",
                      done
                        ? "border-[#2E2E2E] bg-[#141414] text-[#D4D4D4]"
                        : active
                          ? "border-[#7950EE] bg-[#0A0A0A] text-[#F5F5F5]"
                          : "border-[#222222] bg-[#000000] text-[#525252]",
                    )}
                  >
                    {done ? <Check className="size-3" /> : s.id}
                  </span>
                  <span>{s.label}</span>
                </button>
                {idx < stepsMeta.length - 1 && (
                  <div className="h-px flex-1 bg-[#1C1C1C] overflow-hidden">
                    <motion.div
                      className="h-full bg-[#7950EE]"
                      initial={false}
                      animate={{
                        width:
                          (idx === 0 && signedIn) || (idx === 1 && step === 3)
                            ? "100%"
                            : "0%",
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.35,
                        ease: SMOOTH_EASE,
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Compact Animated Step Card */}
        <div className="rounded-2xl border border-[#1C1C1C] bg-[#050505] px-6 py-8 sm:px-8 sm:py-10 overflow-hidden">
          {!authChecked ? (
            <div className="py-10 flex items-center justify-center gap-2 text-xs text-[#737373]">
              <Loader2 className="size-4 animate-spin" />
              <span>Checking workspace session...</span>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: SMOOTH_EASE }}
                  className="space-y-7"
                >
                  <div className="space-y-2.5">
                    <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
                      Sign in to set up your cloud
                    </h1>
                    <p className="text-sm text-[#A3A3A3] leading-relaxed">
                      Sign in first, then create a Sandbox key and connect{" "}
                      <code className="font-mono text-[#D4D4D4]">MCP</code>{" "}
                      in under 30 seconds.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/login?redirect=%2Fget-started"
                      className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
                    >
                      <LogIn className="size-4" />
                      <span>Continue to sign in</span>
                    </Link>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center h-10 px-4 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                    >
                      Free tier
                    </Link>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: SMOOTH_EASE }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h1 className="text-xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
                      Create your Sandbox key
                    </h1>
                    <p className="text-xs text-[#A3A3A3] leading-relaxed">
                      Use Sandbox for all dev and AI agent tasks, or switch to
                      Public / Admin for direct production work.
                    </p>
                  </div>

                  {/* Compact 3-Option Role Selector */}
                  <div className="grid grid-cols-3 gap-2">
                    {ROLE_OPTIONS.map((opt) => {
                      const active = role === opt.role;
                      return (
                        <button
                          key={opt.role}
                          type="button"
                          onClick={() => selectRole(opt.role)}
                          className={cn(
                            "rounded-xl border p-3 text-left transition-colors cursor-pointer space-y-1",
                            active
                              ? "border-[#7950EE] bg-[#0A0A0A]"
                              : "border-[#222222] bg-[#000000] hover:border-[#3A3A3A]",
                          )}
                        >
                          <div className="text-xs font-semibold text-[#F5F5F5]">
                            {opt.label}
                          </div>
                          <div className="text-[11px] text-[#737373] leading-snug">
                            {opt.hint}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {createdKey ? (
                    <div className="space-y-4">
                      <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#F5F5F5]">
                            <Check className="size-3.5 text-[#D4D4D4]" />
                            <span>Key created ({createdKey.role})</span>
                          </span>
                          <span className="text-[11px] text-[#737373]">
                            Shown once
                          </span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg border border-[#222222] bg-[#000000] px-3 py-2">
                          <code className="flex-1 font-mono text-xs text-[#F5F5F5] truncate select-all">
                            {createdKey.rawKey}
                          </code>
                          <button
                            type="button"
                            onClick={copyKey}
                            className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md bg-[#F5F5F5] hover:bg-white text-[#000000] text-[11px] font-medium transition-colors cursor-pointer shrink-0"
                          >
                            {copiedKey ? (
                              <>
                                <Check className="size-3" />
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

                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setCreatedKey(null)}
                          className="text-xs text-[#737373] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                        >
                          Create another
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-xs font-medium transition-colors cursor-pointer"
                        >
                          <span>Next: Connect MCP</span>
                          <ArrowRight className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleCreateKey} className="space-y-3">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="get-started-key-name"
                          className="block text-[11px] font-medium text-[#737373]"
                        >
                          Key name
                        </label>
                        <div className="relative">
                          <KeyRound className="size-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="get-started-key-name"
                            type="text"
                            value={keyName}
                            onChange={(e) => setKeyName(e.target.value)}
                            placeholder="e.g. Cursor Sandbox Key"
                            required
                            className="w-full h-10 pl-10 pr-3.5 rounded-lg border border-[#262626] bg-[#0A0A0A] text-sm text-[#F5F5F5] placeholder-[#737373] focus:outline-none focus:border-[#525252] transition-colors"
                          />
                        </div>
                      </div>

                      {error && (
                        <div className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                          <AlertCircle className="size-3.5 shrink-0 mt-0.5" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="text-xs text-[#737373] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                        >
                          Skip, I already have a key
                        </button>
                        <button
                          type="submit"
                          disabled={creating || !keyName.trim()}
                          className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white disabled:opacity-50 text-[#000000] text-sm font-medium transition-colors cursor-pointer"
                        >
                          {creating ? (
                            <>
                              <Loader2 className="size-4 animate-spin" />
                              <span>Creating...</span>
                            </>
                          ) : (
                            <>
                              <span>Create key</span>
                              <ArrowRight className="size-4" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: SMOOTH_EASE }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <h1 className="text-xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
                      Connect Arcops MCP
                    </h1>
                    <p className="text-xs text-[#737373]">
                      Paste into Cursor, Antigravity, Claude Code, or Codex MCP settings.
                    </p>
                  </div>

                  {/* Compact MCP row — no full JSON wall */}
                  <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="size-9 rounded-lg border border-[#262626] bg-[#000000] flex items-center justify-center text-[#D4D4D4] shrink-0">
                          <FileCode2 className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-medium text-[#F5F5F5] font-mono truncate">
                            {MCP_URL.replace("https://", "")}
                          </div>
                          <div className="text-[11px] text-[#737373] truncate">
                            {effectiveKey
                              ? `Includes your ${effectiveRole} key`
                              : "Replace placeholder with your sbx key"}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={copyMcpConfig}
                        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-xs font-medium transition-colors cursor-pointer shrink-0"
                      >
                        {copiedMcp ? (
                          <>
                            <Check className="size-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" />
                            <span>Copy config</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#1A1A1A] text-[11px] text-[#737373]">
                      <span>No MCP support?</span>
                      <button
                        type="button"
                        onClick={downloadAgentsMd}
                        className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        <Download className="size-3" />
                        <span>AGENTS.md</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs text-[#737373] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                    >
                      Back to keys
                    </button>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-xs font-medium text-[#F5F5F5] transition-colors"
                    >
                      <span>Open Dashboard</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
        <div className="mt-5 flex items-center justify-center gap-5">
          {step === 2 && (
            <Link
              href="/dashboard"
              className="text-xs text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 transition-colors"
            >
              Go to dashboard
            </Link>
          )}
          <Link
            href="/docs"
            className="text-xs text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 transition-colors"
          >
            Go to docs
          </Link>
        </div>

        {/* Mobile / Tablet 3-Visual Connected Stack Below Modal */}
        <div className="flex flex-col items-center gap-2 pt-6 lg:hidden">
          <AgentSandboxWing focused={agentFocused} className="[&_svg]:w-[240px]" />
          <div className="h-7 border-l border-dashed border-[#2E2E2E]" aria-hidden="true" />
          <DeployBridgeVisual />
          <div className="h-7 border-l border-[#383838]" aria-hidden="true" />
          <HumanProductionWing focused={humanFocused} className="[&_svg]:w-[240px]" />
        </div>
        </div>

          {/* Visual 3 (Right, Desktop): Humans & Apps · Production — centered in col 3 to meet bridge elbow */}
          <div className="hidden lg:flex justify-center">
            <HumanProductionWing focused={humanFocused} />
          </div>
        </div>

        {/* Visual 2 (Desktop Bridge Row): Dashed Left Elbow -> Isometric Deploy Bridge -> Solid Right Elbow */}
        <DesktopBridgeRow />
      </div>
    </div>
  );
}

