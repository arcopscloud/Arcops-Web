"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, FileArchive, Layers, Lock, Zap } from "lucide-react";
import { Safari } from "@/components/ui/safari";

type StageKey = "agent_zip" | "key_guard" | "edge_billing";

const STAGES: Record<
  StageKey,
  {
    url: string;
    label: string;
    badge: string;
  }
> = {
  agent_zip: {
    url: "https://my-app.arcopscloud.in",
    label: "AI Agent /deploy-zip",
    badge: "Full-stack JS in one call",
  },
  key_guard: {
    url: "https://my-app.arcopscloud.in/assets/app.js",
    label: "Key sanitization",
    badge: "Auto-swaps sbx_ / admin_ keys",
  },
  edge_billing: {
    url: "https://my-app.arcopscloud.in/api/query",
    label: "Free frontend, metered backend",
    badge: "$0 frontend serving",
  },
};

const FLOW_STEPS = [
  {
    title: "1. Agent builds & zips JS app",
    detail: "Cursor, Claude Code, Windsurf, or Antigravity packages your full-stack, SSR, or static JS app into a ZIP.",
  },
  {
    title: "2. POST /api/frontedge/deploy-zip",
    detail: "Submits the archive with X-Sandbox-Key—no GitHub repository or CI pipeline required.",
  },
  {
    title: "3. Sanitize & go live",
    detail: "Swaps any leaked sbx_ or admin_ keys for anon_ and returns a live production URL.",
  },
];

const CAPABILITIES = [
  {
    name: "Full-stack JS application deployer",
    detail: "Deploy full-stack, SSR, API-backed, or static JS/TS apps (Next.js, React, Vite, Astro, Hono) directly to a live production URL.",
    icon: <Layers className="size-4 text-[#a98ef7]" />,
  },
  {
    name: "POST /api/frontedge/deploy-zip",
    detail: "Any AI coding agent can ship a compiled JS app ZIP directly using X-Sandbox-Key without configuring Git or CI.",
    icon: <Bot className="size-4 text-sky-300" />,
  },
  {
    name: "Free frontend, metered backend",
    detail: "Static frontend assets serve free on Frontedge; edge request charges apply only when traffic hits backend/API routes.",
    icon: <Zap className="size-4 text-emerald-300" />,
  },
  {
    name: "Automatic private-key sanitization",
    detail: "Scans unpacked files (.env*, .js, .ts, .tsx, .html, .json, .css) and replaces any sbx_ or admin_ key with your public anon_ key.",
    icon: <Lock className="size-4 text-amber-300" />,
  },
];

export function FrontedgePage() {
  const [stage, setStage] = useState<StageKey>("agent_zip");
  const current = STAGES[stage];

  return (
    <div className="min-h-screen overflow-x-clip bg-olive-950 text-zinc-100 font-sans antialiased selection:bg-[#7950ee] selection:text-white">
      {/* Screen 1: Full-Viewport Hero + /deploy-zip Pipeline Diagram */}
      <section className="min-h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-white leading-[1.05]">
              Deploy full-stack JS apps from any AI agent in one call.
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
              Frontedge deploys full-stack, SSR, and static JavaScript apps via POST /api/frontedge/deploy-zip. Static frontend serving is free, while backend and API requests are metered per edge request.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/frontedge-console"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 active:scale-[0.98] text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee]"
              >
                <span>Open Frontedge console</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-medium text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee] rounded"
              >
                Compare plans
              </Link>
            </div>
          </div>

          {/* Animated /deploy-zip Pipeline Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-white/[0.03] to-[#0c0c10] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="flex items-center gap-2 text-white font-semibold">
                  <FileArchive className="size-3.5 text-[#a98ef7]" />
                  <span>/api/frontedge/deploy-zip</span>
                </span>
                <span className="text-emerald-400">Full-Stack JS</span>
              </div>

              <div className="space-y-3">
                {FLOW_STEPS.map((step, idx) => (
                  <div
                    key={step.title}
                    className="relative rounded-xl border border-zinc-800/80 bg-[#0c0c10] p-4 overflow-hidden"
                  >
                    <motion.div
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-px w-20 bg-gradient-to-r from-transparent via-[#7950ee] to-transparent"
                      animate={{ x: ["-20%", "420%"] }}
                      transition={{
                        duration: 2.6,
                        delay: idx * 0.55,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <div className="text-xs font-semibold text-white">{step.title}</div>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Screen 2: Live Browser Stage */}
      <section className="border-t border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Frontedge capabilities">
              {(Object.keys(STAGES) as StageKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={stage === key}
                  onClick={() => setStage(key)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee] ${
                    stage === key
                      ? "bg-white text-zinc-950"
                      : "border border-zinc-800 text-zinc-400 hover:text-white"
                  }`}
                >
                  {STAGES[key].label}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium text-[#c4b5fd]">{current.badge}</span>
          </div>

          <Safari url={current.url} className="w-full text-zinc-300">
            <div className="h-full w-full p-6 sm:p-10 flex flex-col justify-center bg-[#0c0c10] text-left">
              {stage === "agent_zip" && (
                <div className="space-y-6 max-w-3xl">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div>
                      <div className="text-xs text-zinc-400">Deployment ready</div>
                      <div className="text-xl sm:text-2xl font-semibold text-white mt-0.5">
                        my-app.arcopscloud.in
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium">
                      Live
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                    <div className="space-y-1">
                      <div className="text-xs text-zinc-400">Runtime</div>
                      <div className="font-mono text-white">Full-Stack JS / SSR</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-zinc-400">Auth header</div>
                      <div className="font-mono text-white">X-Sandbox-Key</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-zinc-400">Endpoint</div>
                      <div className="font-mono text-[#c4b5fd]">/api/frontedge/deploy-zip</div>
                    </div>
                  </div>
                </div>
              )}

              {stage === "key_guard" && (
                <div className="space-y-6 max-w-3xl">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div>
                      <div className="text-xs text-zinc-400">Bundle inspection</div>
                      <div className="text-xl sm:text-2xl font-semibold text-white mt-0.5">
                        Private keys stripped before publish
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#7950ee]/20 text-[#c4b5fd] text-xs font-medium">
                      Sanitized
                    </span>
                  </div>
                  <div className="divide-y divide-zinc-800 border-y border-zinc-800 text-xs sm:text-sm">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-zinc-300">assets/app.js</span>
                      <span className="text-zinc-400">sbx_ swapped to anon_ public key</span>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-zinc-300">package.json</span>
                      <span className="text-zinc-400">JS application manifest verified</span>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-zinc-300">ZIP entries</span>
                      <span className="text-zinc-400">Zip Slip path-traversal check passed</span>
                    </div>
                  </div>
                </div>
              )}

              {stage === "edge_billing" && (
                <div className="space-y-6 max-w-3xl">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div>
                      <div className="text-xs text-zinc-400">Edge traffic split</div>
                      <div className="text-xl sm:text-2xl font-semibold text-white mt-0.5">
                        Free static frontend, metered backend
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium">
                      $0 Frontend
                    </span>
                  </div>
                  <div className="divide-y divide-zinc-800 border-y border-zinc-800 text-xs sm:text-sm">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-white">GET /index.html, /assets/*</span>
                      <span className="text-emerald-400 font-medium">Free on Frontedge</span>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-white">POST /api/* &amp; SSR handlers</span>
                      <span className="text-zinc-300">Metered per edge request</span>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-white">POST /rpc/dbmux.v1.DBMuxService/Query</span>
                      <span className="text-zinc-300">Metered per edge request</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Safari>
        </div>
      </section>

      {/* Screen 3: Capability Grid */}
      <section className="border-t border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.name}
              className="rounded-2xl border border-zinc-800/80 bg-[#0c0c10] p-7 space-y-2.5 hover:-translate-y-0.5 transition-transform"
            >
              <div className="flex items-center gap-2.5 text-base font-semibold text-white">
                {cap.icon}
                <span>{cap.name}</span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{cap.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
