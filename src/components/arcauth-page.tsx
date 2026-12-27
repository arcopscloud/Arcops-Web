"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  ArcAuthBoundaryCutaway,
  ArcAuthMinimalPreview,
  ArcAuthOpticalPrismHero,
  type ScopeKey,
} from "@/components/arcauth-diagrams";

const KEY_ROLES: {
  id: ScopeKey;
  name: string;
  prefix: string;
  detail: string;
}[] = [
  {
    id: "sandbox",
    name: "Sandbox key",
    prefix: "sbx_...",
    detail: "Always-living agent workspace plus Direct or GitHub deploys",
  },
  {
    id: "public",
    name: "Public (Anon) key",
    prefix: "anon_...",
    detail: "Safe for browser & mobile sign-in, OTPs, and checkout",
  },
  {
    id: "admin",
    name: "Admin key",
    prefix: "admin_...",
    detail: "Server-only key for full production control",
  },
];

export function ArcAuthPage() {
  const [activeKey, setActiveKey] = useState<ScopeKey>("sandbox");

  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased overflow-x-clip">
      {/* SECTION 1: HERO + MINIMALIST UPRIGHT-ICON HEXAGONAL HUB */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-medium text-[#737373]">
              ArcAuth
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.1rem] font-medium tracking-[-0.036em] leading-[1.08] text-[#F5F5F5]">
              Auth and checkout in one key
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
              OAuth, Email and Mobile OTPs, and Stripe or Razorpay Checkout API,
              separated between sandbox and production by API key.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
              >
                <span>Open console</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/paperplane"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                <span>Paperplane OTP</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1C1C1C] text-xs">
              <div>
                <div className="font-medium text-[#F5F5F5]">Sign-in &amp; OTP</div>
                <div className="text-[#737373] mt-1">OAuth + bot defense</div>
              </div>
              <div>
                <div className="font-medium text-[#F5F5F5]">Checkout API</div>
                <div className="text-[#737373] mt-1">Stripe &amp; Razorpay</div>
              </div>
              <div>
                <div className="font-medium text-[#F5F5F5]">API keys</div>
                <div className="text-[#737373] mt-1">3 isolated scopes</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ArcAuthOpticalPrismHero />
          </div>
        </div>
      </section>

      {/* SECTION 2: ONE CLOUD, SEPARATED PURELY BY API KEY */}
      <section className="border-t border-[#1C1C1C]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-[#737373]">
                API-key isolation
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
                One cloud, separated purely by API key
              </h2>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
                Switch any key to see what it reaches. Sandbox and production
                stay strictly separated.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="API key roles"
              className="divide-y divide-[#1C1C1C] border-t border-b border-[#1C1C1C]"
            >
              {KEY_ROLES.map((item) => {
                const isSelected = activeKey === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveKey(item.id)}
                    onMouseEnter={() => setActiveKey(item.id)}
                    className={`w-full text-left py-4 pl-4 border-l-2 transition-colors cursor-pointer space-y-1 ${
                      isSelected
                        ? "border-[#7950EE]"
                        : "border-[#1C1C1C] hover:border-[#2E2E2E]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-medium transition-colors ${
                          isSelected ? "text-[#F5F5F5]" : "text-[#A3A3A3]"
                        }`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`font-mono text-[11px] transition-colors ${
                          isSelected ? "text-[#A3A3A3]" : "text-[#525252]"
                        }`}
                      >
                        {item.prefix}
                      </span>
                    </div>
                    <p
                      className={`text-xs leading-relaxed transition-colors ${
                        isSelected ? "text-[#A3A3A3]" : "text-[#737373]"
                      }`}
                    >
                      {item.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ArcAuthBoundaryCutaway
              activeKey={activeKey}
              onActiveKeyChange={setActiveKey}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: COMPACT INTERACTIVE PREVIEW + QUIET 1-LINE PAPERPLANE NOTE */}
      <section className="border-t border-[#1C1C1C]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-medium text-[#737373]">
              Interactive preview
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
              Sign-in and checkout out of the box
            </h2>
          </div>

          <ArcAuthMinimalPreview />

          {/* Quiet 1-Line Paperplane Note */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#A3A3A3]">
            <span>
              Email &amp; Mobile OTPs are powered out of the box by{" "}
              <span className="text-[#F5F5F5] font-medium">Paperplane</span> ($0 verification fees).
            </span>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <a
                href="https://usepaperplane.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#F5F5F5] hover:text-white transition-colors"
              >
                <span>Explore Paperplane</span>
                <ExternalLink className="size-3.5" />
              </a>
              <Link
                href="/settings"
                className="inline-flex items-center gap-1 text-[#737373] hover:text-[#F5F5F5] transition-colors"
              >
                <span>Custom providers in Settings</span>
                <ArrowRight className="size-3" />
              </Link>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="pt-8 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#A3A3A3]">
              Start building with ArcAuth in one click.
            </p>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-sm font-medium text-[#000000] transition-colors"
              >
                <span>Open console</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/buckstream"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                <span>Explore BuckStream</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArcAuthPage;
