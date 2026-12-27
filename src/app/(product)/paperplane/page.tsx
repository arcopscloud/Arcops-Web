"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PaperplaneArchitectureDiagram,
  PaperplaneInteractivePreview,
  PaperplaneOrigamiHero,
} from "@/components/paperplane-diagrams";

export default function PaperplanePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased">
      {/* SECTION 1: HERO + FLOATING DISPATCH ILLUSTRATION */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
              Paperplane · $0 Verify Fees
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.15rem] font-medium tracking-[-0.036em] leading-[1.07] text-[#F5F5F5]">
              Email and Mobile OTPs, built in
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[46ch]">
              Send and verify Email, WhatsApp, and SMS codes in two calls —
              managed in Arcops or self-hosted in your AWS account.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://usepaperplane.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
              >
                <span>Explore Paperplane</span>
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href="https://github.com/arcopscloud/paperplane"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-[#F5F5F5] text-sm font-medium transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="size-4 text-[#A3A3A3]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PaperplaneOrigamiHero />
          </div>
        </div>
      </section>

      {/* SECTION 2: VISUAL ARCHITECTURE (MANAGED OR YOUR AWS) */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-14 lg:py-20 border-t border-[#1C1C1C]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
                Routing &amp; Self-Hosting
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
                Managed by default, or run in your AWS
              </h2>
            </div>

            <ul className="space-y-3 text-sm text-[#A3A3A3]">
              <li className="border-l border-[#262626] pl-3.5">
                <span className="text-[#F5F5F5] font-medium">$0 verification fees</span>{" "}
                — pay nothing on <code className="font-mono text-xs text-[#D4D4D4]">pp.verify()</code>, 300s single-use TTL.
              </li>
              <li className="border-l border-[#262626] pl-3.5">
                <span className="text-[#F5F5F5] font-medium">1-click AWS VPC</span>{" "}
                — deploy Lambda, SQS, DynamoDB &amp; SES on your own AWS credits.
              </li>
              <li className="border-l border-[#262626] pl-3.5">
                <span className="text-[#F5F5F5] font-medium">Drop-in webhooks</span>{" "}
                — built into ArcAuth, plus Supabase, Clerk, Better Auth &amp; Auth0.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <PaperplaneArchitectureDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 3: REAL PAPERPLANE-SDK INTERACTIVE PREVIEW */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-14 lg:py-20 border-t border-[#1C1C1C] space-y-8">
        <div className="max-w-xl space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
            paperplane-sdk
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
            Two calls for Email and Mobile
          </h2>
        </div>

        <PaperplaneInteractivePreview />
      </section>

      {/* SECTION 4: COMPACT CLOSING CTA */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-4 pb-20 lg:pb-24 space-y-4">
        <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5]">
              Ship OTPs without per-verification fees
            </h2>
            <p className="text-sm text-[#A3A3A3]">
              Built into every Arcops workspace, or standalone via{" "}
              <code className="font-mono text-xs text-[#D4D4D4]">paperplane-sdk</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://usepaperplane.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
            >
              <span>Explore Paperplane</span>
              <ArrowUpRight className="size-4" />
            </a>
            <Link
              href="/arcauth"
              className="inline-flex items-center gap-1.5 h-10 px-3 text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
            >
              <span>Back to ArcAuth</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <p className="text-xs text-[#737373]">
          Bring your own Resend, SMTP, or Twilio keys anytime in{" "}
          <Link
            href="/settings"
            className="text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 transition-colors"
          >
            Console Settings
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
