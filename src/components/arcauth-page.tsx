"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  ArcAuthBoundaryCutaway,
  ArcAuthMinimalPreview,
  ArcAuthOpticalPrismHero,
} from "@/components/arcauth-diagrams";

const KEY_ROLES = [
  {
    name: "Sandbox key",
    prefix: "sbx_...",
    detail: "Always-living agent workspace plus Direct or GitHub deploys",
    accent: "text-[#B99DF7] bg-[#141020] border-[#342B47]",
  },
  {
    name: "Public (Anon) key",
    prefix: "anon_...",
    detail: "Safe for browser & mobile sign-in, OTPs, and checkout",
    accent: "text-[#DCD0FC] bg-[#141020] border-[#342B47]",
  },
  {
    name: "Admin key",
    prefix: "admin_...",
    detail: "Server-only key for full production control",
    accent: "text-[#F0B4D6] bg-[#1A1018] border-[#D884B8]/35",
  },
] as const;

export function ArcAuthPage() {
  return (
    <div className="relative min-h-screen bg-[#000000] text-[#F4F2F8] font-sans antialiased overflow-x-clip">
      {/* Whisper-subtle obsidian-violet top wash; canvas stays true black */}
      <div
        aria-hidden="true"
        className="arc-hero-wash pointer-events-none absolute inset-x-0 top-0 h-[520px]"
      />

      {/* SECTION 1: HERO + MINIMALIST UPRIGHT-ICON HEXAGONAL HUB */}
      <section className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="arc-reveal inline-flex items-center gap-2 text-xs font-medium text-[#B99DF7]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-gradient-to-r from-[#B99DF7] to-[#D884B8]"
              />
              <span>ArcAuth</span>
            </div>

            <h1 className="arc-reveal arc-reveal-delay-1 text-4xl sm:text-5xl lg:text-[3.1rem] font-semibold tracking-[-0.038em] leading-[1.06] text-[#F4F2F8]">
              Auth and checkout in one key
            </h1>

            <p className="arc-reveal arc-reveal-delay-2 text-[15px] sm:text-base leading-[1.65] text-[#9B93AD] max-w-[54ch]">
              OAuth, Email and Mobile OTPs, and Stripe or Razorpay Checkout API,
              separated between sandbox and production by API key.
            </p>

            <div className="arc-reveal arc-reveal-delay-2 flex flex-wrap items-center gap-5 pt-1">
              <Link
                href="/login"
                className="group arc-btn-primary inline-flex items-center gap-2 h-10 px-5 rounded-lg text-sm font-semibold"
              >
                <span>Open console</span>
                <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/paperplane"
                className="group arc-link inline-flex items-center gap-1.5 text-sm font-medium text-[#B99DF7] hover:text-[#DCD0FC]"
              >
                <span>Paperplane OTP</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="arc-reveal arc-reveal-delay-3 grid grid-cols-3 gap-4 pt-6 border-t border-[#181421] text-xs">
              <div>
                <div className="font-medium text-[#F4F2F8]">Sign-in &amp; OTP</div>
                <div className="text-[#7A728B] mt-1">OAuth + bot defense</div>
              </div>
              <div>
                <div className="font-medium text-[#F4F2F8]">Checkout API</div>
                <div className="text-[#7A728B] mt-1">Stripe &amp; Razorpay</div>
              </div>
              <div>
                <div className="font-medium text-[#F4F2F8]">API keys</div>
                <div className="text-[#7A728B] mt-1">3 isolated scopes</div>
              </div>
            </div>
          </div>

          <div className="arc-reveal arc-reveal-delay-2 lg:col-span-7">
            <ArcAuthOpticalPrismHero />
          </div>
        </div>
      </section>

      <div className="arc-divider max-w-5xl mx-auto" aria-hidden="true" />

      {/* SECTION 2: ONE CLOUD, SEPARATED PURELY BY API KEY */}
      <section>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-[#B99DF7]">
                API-key isolation
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.032em] leading-[1.1] text-[#F4F2F8]">
                One cloud, separated purely by API key
              </h2>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#9B93AD] max-w-[54ch]">
                Switch any key to see what it reaches. Sandbox and production
                stay strictly separated.
              </p>
            </div>

            <div className="divide-y divide-[#181421] border-t border-b border-[#181421]">
              {KEY_ROLES.map((item) => (
                <div
                  key={item.name}
                  className="py-4 px-2 -mx-2 rounded-lg space-y-1 hover:bg-[#0B0911] transition-colors duration-200"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#F4F2F8]">
                      {item.name}
                    </span>
                    <span
                      className={`text-[10.5px] font-mono px-2 py-0.5 rounded border ${item.accent}`}
                    >
                      {item.prefix}
                    </span>
                  </div>
                  <p className="text-xs text-[#9B93AD] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ArcAuthBoundaryCutaway />
          </div>
        </div>
      </section>

      <div className="arc-divider max-w-5xl mx-auto" aria-hidden="true" />

      {/* SECTION 3: COMPACT INTERACTIVE PREVIEW + QUIET 1-LINE PAPERPLANE NOTE */}
      <section>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-medium text-[#B99DF7]">
              Interactive preview
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.032em] leading-[1.1] text-[#F4F2F8]">
              Sign-in and checkout out of the box
            </h2>
          </div>

          <ArcAuthMinimalPreview />

          {/* Quiet 1-Line Paperplane Note */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#9B93AD]">
            <span>
              Email &amp; Mobile OTPs are powered out of the box by{" "}
              <span className="text-[#DCD0FC] font-medium">Paperplane</span> ($0 verification fees).
            </span>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <a
                href="https://usepaperplane.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="arc-link inline-flex items-center gap-1.5 font-medium text-[#F4F2F8] hover:text-[#DCD0FC]"
              >
                <span>Explore Paperplane</span>
                <ExternalLink className="size-3.5" />
              </a>
              <Link
                href="/settings"
                className="group arc-link inline-flex items-center gap-1 text-[#7A728B] hover:text-[#DCD0FC]"
              >
                <span>Custom providers in Settings</span>
                <ArrowRight className="size-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="pt-8 border-t border-[#181421] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#9B93AD]">
              Start building with ArcAuth in one click.
            </p>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <Link
                href="/login"
                className="group arc-btn-primary inline-flex items-center gap-2 h-10 px-5 rounded-lg text-sm font-semibold"
              >
                <span>Open console</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/buckstream"
                className="group arc-link inline-flex items-center gap-1.5 text-sm font-medium text-[#9B93AD] hover:text-[#DCD0FC]"
              >
                <span>Explore BuckStream</span>
                <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArcAuthPage;
