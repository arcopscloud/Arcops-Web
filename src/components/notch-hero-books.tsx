"use client";

import React from "react";
import { HeroGatewaySection } from "@/components/landing/hero-gateway-section";
import { ScrollPipeline } from "@/components/scroll-pipeline";
import { StackBillComparison } from "@/components/landing/stack-bill-comparison";
import { CloudGlueContrastSection } from "@/components/landing/cloud-glue-contrast-section";
import { DeployOptionsBand } from "@/components/landing/deploy-options-band";

export function NotchHeroBooks() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F4F2F8] font-sans antialiased overflow-x-clip">
      {/* ACT 1: Monumental Hero + Borderless Sculptural Stage */}
      <HeroGatewaySection />

      {/* ACT 1.5: 5-Tool Stack & Monthly Bill Comparison (Single Unified View) */}
      <StackBillComparison />

      {/* ACT 2: Why Long-Lived Sandboxes — 3-Beat Unboxed Scroll Story */}
      <ScrollPipeline />

      {/* ACT 3: The 4 Cloud Primitives — Alternating Full-Width Editorial Bands */}
      <CloudGlueContrastSection />

      {/* ACT 4: Clean Monumental Conversion Footer */}
      <DeployOptionsBand />
    </div>
  );
}

export default NotchHeroBooks;
