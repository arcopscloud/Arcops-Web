"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroGatewayCircuitSVG } from "@/components/landing/hero-gateway-circuit-svg";

export function HeroGatewaySection() {
  return (
    <section className="relative bg-[#000000] overflow-x-clip">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-16 space-y-10">
        {/* Centered Single-Line Header */}
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.04em] leading-[1.06] text-[#F5F5F5] lg:whitespace-nowrap">
            1-Click Cloud for AI agents and humans
          </h1>

          <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#A3A3A3] max-w-[56ch] mx-auto">
            Databases, storage, auth, checkout, and direct production deploys.
            Always-living agent sandboxes, separated purely by API key.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <a
              href="https://oss.arcopscloud.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#262626] hover:border-[#404040] hover:bg-[#0A0A0A] text-sm font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors"
            >
              <span>Open Source</span>
              <ArrowRight
                className="size-4 text-[#A3A3A3] group-hover:text-[#F5F5F5] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Borderless Flat 2D Vector Diagram */}
        <HeroGatewayCircuitSVG />
      </div>
    </section>
  );
}
