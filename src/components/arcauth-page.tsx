"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cookie, Database, Globe, KeyRound, Mail, ShieldCheck, Smartphone } from "lucide-react";

const INPUT_LANES = [
  {
    title: "Mobile OTP",
    detail: "Twilio, Twilio Verify, Messagebird, Vonage, Textlocal",
    icon: <Smartphone className="size-4 text-[#a98ef7]" />,
  },
  {
    title: "Email & Reset",
    detail: "Resend REST API, SendGrid, SES, Custom SMTP",
    icon: <Mail className="size-4 text-sky-300" />,
  },
  {
    title: "OAuth 2.0",
    detail: "GitHub and Google workspace sign-in",
    icon: <Globe className="size-4 text-emerald-300" />,
  },
];

const OUTPUT_TARGETS = [
  {
    title: "HttpOnly Sessions",
    detail: "Secure, SameSite=Lax cookies cached in Redis",
    icon: <Cookie className="size-4 text-amber-300" />,
  },
  {
    title: "Scoped API Keys",
    detail: "SHA-256 hashed arc_live_ tokens for CLI and SDKs",
    icon: <KeyRound className="size-4 text-[#a98ef7]" />,
  },
  {
    title: "Multi-DB Persistence",
    detail: "PostgreSQL, MySQL, and embedded SQLite",
    icon: <Database className="size-4 text-sky-300" />,
  },
];

const CAPABILITIES = [
  {
    title: "Five Mobile OTP adapters",
    body: "Switch SMS providers between Twilio, Twilio Verify, Messagebird, Vonage, and Textlocal through environment config without touching application code.",
  },
  {
    title: "Sessions and machine tokens",
    body: "Browser users stay inside HttpOnly cookies with Redis TTL caching while CLIs and backend workers authenticate with SHA-256 hashed Bearer keys.",
  },
  {
    title: "Postgres, MySQL, or SQLite",
    body: "Compiled as an ~8 MB static Go binary that persists identities in PostgreSQL, MySQL, or zero-config embedded SQLite.",
  },
];

export function ArcAuthPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-olive-950 text-zinc-100 font-sans antialiased selection:bg-[#7950ee] selection:text-white">
      {/* Screen 1: Full-Viewport Hero + 3-Lane Flow Diagram */}
      <section className="min-h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-white leading-[1.05]">
              Authentication built for multi-tenant apps.
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
              Mobile OTP across five SMS adapters, Email OTP, GitHub and Google OAuth, HttpOnly session cookies, and scoped Bearer tokens in a single Go service.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 active:scale-[0.98] text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee]"
              >
                <span>Open sign-in</span>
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

          {/* 3-Lane Input -> Core -> Output Flow Diagram */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-white/[0.03] to-[#0c0c10] p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {INPUT_LANES.map((lane) => (
                  <div
                    key={lane.title}
                    className="rounded-xl border border-zinc-800/80 bg-[#0c0c10] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      {lane.icon}
                      <span>{lane.title}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug">{lane.detail}</p>
                  </div>
                ))}
              </div>

              {/* Animated Pulse Connector */}
              <div className="relative flex items-center justify-center py-2">
                <div className="h-px w-full bg-zinc-800" />
                <motion.div
                  aria-hidden="true"
                  className="absolute left-0 h-0.5 w-16 bg-gradient-to-r from-transparent via-[#7950ee] to-transparent"
                  animate={{ x: ["0%", "420%"] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                />
                <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#7950ee]/50 bg-[#0c0c10] text-xs font-semibold text-white shadow-lg">
                  <ShieldCheck className="size-3.5 text-[#a98ef7]" />
                  <span>ArcAuth Core</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {OUTPUT_TARGETS.map((out) => (
                  <div
                    key={out.title}
                    className="rounded-xl border border-zinc-800/80 bg-[#0c0c10] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      {out.icon}
                      <span>{out.title}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug">{out.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Screen 2: Three-Column Specification */}
      <section className="border-t border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="rounded-2xl border border-zinc-800/80 bg-[#0c0c10] p-7 space-y-3 hover:-translate-y-0.5 transition-transform"
            >
              <h2 className="text-lg font-semibold text-white">{cap.title}</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">{cap.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
