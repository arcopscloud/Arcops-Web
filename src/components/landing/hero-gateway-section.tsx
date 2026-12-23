"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroGatewayCircuitSVG } from "@/components/landing/hero-gateway-circuit-svg";

export function HeroGatewaySection() {
  return (
    <section className="relative bg-[#000000] overflow-x-clip">
      {/* Whisper-subtle top obsidian-violet / rose ambient depth; canvas remains true black */}
      <div
        aria-hidden="true"
        className="arc-hero-wash pointer-events-none absolute inset-x-0 top-0 h-[520px]"
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-16 space-y-10">
        {/* Centered Single-Line Header */}
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <h1 className="arc-reveal text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.04em] leading-[1.06] text-[#F4F2F8] lg:whitespace-nowrap">
            1-Click Cloud for AI agents and humans
          </h1>

          <p className="arc-reveal arc-reveal-delay-1 text-[15px] sm:text-[17px] leading-[1.6] text-[#9B93AD] max-w-[56ch] mx-auto">
            Databases, storage, auth, checkout, and direct production deploys.
            Always-living agent sandboxes, separated purely by API key.
          </p>

          <div className="arc-reveal arc-reveal-delay-2 flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/get-started"
              className="group arc-btn-primary inline-flex items-center gap-2 h-10 px-5 rounded-lg text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B67F2]/60"
            >
              <span>Get Started</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href="https://oss.arcopscloud.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group arc-btn-secondary inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B67F2]/60"
            >
              <span>Open Source</span>
              <ArrowRight
                className="size-4 text-[#9B93AD] group-hover:text-[#DCD0FC] transition-all duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Borderless Flat 2D Vector Diagram */}
        <div className="arc-reveal arc-reveal-delay-3">
          <HeroGatewayCircuitSVG />
        </div>
      </div>
    </section>
  );
}
