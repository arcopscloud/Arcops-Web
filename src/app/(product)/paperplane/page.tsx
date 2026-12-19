"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PaperplaneOrigamiHero } from "@/components/paperplane-diagrams";

export default function PaperplanePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased overflow-x-clip flex flex-col justify-center">
      <section className="max-w-6xl w-full mx-auto px-6 lg:px-8 py-16 sm:py-20 space-y-12">
        {/* Main 1-Screen Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.1rem] font-medium tracking-[-0.036em] leading-[1.08] text-[#F5F5F5]">
              Email and Mobile OTPs, built in
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
              Fast Email and Mobile OTPs built into every ArcOps workspace with $0 verification fees.
            </p>

            <div className="pt-1">
              <a
                href="https://usepaperplane.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
              >
                <span>Explore Paperplane</span>
                <ExternalLink className="size-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PaperplaneOrigamiHero />
          </div>
        </div>

        {/* Tiny 1-Line Footer Links */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#737373]">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://usepaperplane.tech/#pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#F5F5F5] hover:text-white transition-colors"
            >
              <span>Paperplane pricing</span>
              <ArrowRight className="size-3" />
            </a>
            <span className="text-[#2E2E2E]" aria-hidden="true">·</span>
            <span>
              Prefer Resend, SMTP, or Twilio? Configure in{" "}
              <Link
                href="/settings"
                className="text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 transition-colors"
              >
                Console Settings
              </Link>
              .
            </span>
          </div>
          <Link
            href="/arcauth"
            className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors shrink-0"
          >
            <span>Back to ArcAuth</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
