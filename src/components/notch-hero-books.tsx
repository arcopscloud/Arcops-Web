"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroGatewaySection } from "@/components/landing/hero-gateway-section";
import { ScrollPipeline } from "@/components/scroll-pipeline";
import { StackBillComparison } from "@/components/landing/stack-bill-comparison";
import { CloudGlueContrastSection } from "@/components/landing/cloud-glue-contrast-section";
import { PaperplaneOrigamiHero } from "@/components/paperplane-diagrams";
import { DeployOptionsBand } from "@/components/landing/deploy-options-band";

export function NotchHeroBooks() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased overflow-x-clip">
      {/* ACT 1: Monumental Hero + Borderless Sculptural Stage */}
      <HeroGatewaySection />

      {/* ACT 1.5: 5-Tool Stack & Monthly Bill Comparison (Single Unified View) */}
      <StackBillComparison />

      {/* ACT 2: Why Long-Lived Sandboxes — 3-Beat Unboxed Scroll Story */}
      <ScrollPipeline />

      {/* ACT 3: The 4 Cloud Primitives — Alternating Full-Width Editorial Bands */}
      <CloudGlueContrastSection />

      {/* ACT 3.5: Paperplane Editorial Band (Matches Frontedge & Primitives Above) */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-20 border-t border-[#1C1C1C]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm font-medium text-[#A3A3A3]">
              Paperplane
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-[#F5F5F5]">
              Email and Mobile OTPs, built in
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#888888] max-w-[42ch]">
              Send and verify Email, WhatsApp, and SMS codes with zero per-verification fees.
            </p>
            <div className="pt-1">
              <Link
                href="/paperplane"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F5] hover:text-white transition-colors"
              >
                <span>Explore Paperplane</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PaperplaneOrigamiHero />
          </div>
        </div>
      </section>

      {/* ACT 4: Clean Monumental Conversion Footer */}
      <DeployOptionsBand />
    </div>
  );
}

export default NotchHeroBooks;
