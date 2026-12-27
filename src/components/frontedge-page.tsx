"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FrontedgeDeploymentViewer,
  FrontedgeMeridianHero,
  FrontedgeXRayBladeSculpture,
  type GateStageId,
} from "@/components/frontedge-visuals";

const GATE_STAGES: {
  id: GateStageId;
  index: string;
  label: string;
  desc: string;
}[] = [
  {
    id: "preview",
    index: "01",
    label: "Agent deploys",
    desc: "Agent triggers Direct deploy or points to your connected GitHub repo",
  },
  {
    id: "swap",
    index: "02",
    label: "Server shifts to prod",
    desc: "Strips .env files and shifts sandbox access to production",
  },
  {
    id: "live",
    index: "03",
    label: "Live in production",
    desc: "Live globally over HTTPS while the agent stays in its sandbox",
  },
];

export function FrontedgePage() {
  const [gateStage, setGateStage] = useState<GateStageId>("swap");

  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased overflow-x-clip">
      {/* SECTION 1: HERO + MINIMALIST DEPLOYMENT RUNWAY */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-20 lg:pb-24 space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="text-xs font-medium text-[#737373]">
            Frontedge
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.036em] leading-[1.07] text-[#F5F5F5]">
            Ship straight to production
          </h1>

          <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch] mx-auto">
            Ship any JavaScript app with Direct deploy or GitHub. The server
            shifts sandbox access to production automatically.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 pt-1">
            <Link
              href="/frontedge-console"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
            >
              <span>Open Frontedge console</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
            >
              View plans &rarr;
            </Link>
          </div>
        </div>

        <FrontedgeMeridianHero />
      </section>

      {/* SECTION 2: AUTOMATIC KEY SWAP & SECRET SCRUBBING */}
      <section className="bg-[#000000] border-t border-[#141414]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <div className="text-xs font-medium text-[#737373]">
                  Production shift and secret scrubbing
                </div>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
                  Sandbox shifted to production, secrets kept out
                </h2>
                <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
                  Agents never see live credentials. Every deploy strips leaked
                  files and shifts access to production automatically.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Promotion pipeline steps"
                className="divide-y divide-[#1C1C1C] border-t border-b border-[#1C1C1C]"
              >
                {GATE_STAGES.map((item) => {
                  const isSel = gateStage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSel}
                      onClick={() => setGateStage(item.id)}
                      onMouseEnter={() => setGateStage(item.id)}
                      className={`w-full text-left py-4 pl-4 border-l-2 transition-colors cursor-pointer space-y-1 ${
                        isSel
                          ? "border-[#7950EE]"
                          : "border-[#1C1C1C] hover:border-[#2E2E2E]"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <span
                          className={`font-mono text-xs ${
                            isSel ? "text-[#F5F5F5]" : "text-[#737373]"
                          }`}
                        >
                          {item.index}
                        </span>
                        <span
                          className={
                            isSel ? "text-[#F5F5F5]" : "text-[#A3A3A3]"
                          }
                        >
                          {item.label}
                        </span>
                      </div>
                      <p className="text-xs text-[#737373] leading-relaxed">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <FrontedgeXRayBladeSculpture
                stage={gateStage}
                onStageChange={setGateStage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DIRECT PRODUCTION DEPLOY VIEWER + NEXT CTA */}
      <section className="bg-[#000000] border-t border-[#141414]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-medium text-[#737373]">
              Direct production deploy
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
              Build in Sandbox, ship straight to prod
            </h2>
          </div>

          <FrontedgeDeploymentViewer />

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#A3A3A3]">
              Next, see how ArcAuth handles login, OTPs, and checkout.
            </p>
            <Link
              href="/arcauth"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors shrink-0"
            >
              <span>Next: ArcAuth</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FrontedgePage;
