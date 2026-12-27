"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  BuckStreamDiverterDiagram,
  BuckStreamQuotaCutawayDiagram,
  BuckStreamVaultShowcase,
  type GuardStateId,
} from "@/components/buckstream-visuals";

const GUARD_STATES: {
  id: GuardStateId;
  label: string;
  desc: string;
}[] = [
  {
    id: "normal",
    label: "Normal upload",
    desc: "Writes cleanly into the folder matching your key",
  },
  {
    id: "oversize",
    label: "Oversize blocked",
    desc: "Blocks oversized files before a single byte transfers",
  },
  {
    id: "quota",
    label: "Quota protected",
    desc: "Stops runaway uploads automatically when storage fills",
  },
];

export function BuckStreamPage() {
  const [guardState, setGuardState] = useState<GuardStateId>("normal");

  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased overflow-x-clip">
      {/* SECTION 1: HERO + MINIMALIST MEDIA VAULT ART */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[#737373]">BuckStream</p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.036em] leading-[1.07] text-[#F5F5F5]">
              Private storage for images, videos, and files
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
              Upload images, stream videos, and store private files with one
              API, always private and separated by key.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <Link
                href="/buckstream-console"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
              >
                <span>Open storage console</span>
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

          <div className="lg:col-span-7">
            <BuckStreamDiverterDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 2: KEY-SEPARATED FOLDERS & SIZE GUARD (DIAGRAM-LEFT / COPY-RIGHT ON LG+) */}
      <section className="border-t border-[#1C1C1C] bg-[#000000]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <BuckStreamQuotaCutawayDiagram scenario={guardState} />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5 space-y-7">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#737373]">
                  Folder isolation
                </p>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
                  Separated by key, guarded before bytes write
                </h2>
                <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
                  Sandbox keys write only to sandbox folders. Production stays
                  separate.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Upload guard scenarios"
                className="divide-y divide-[#1C1C1C] border-t border-b border-[#1C1C1C]"
              >
                {GUARD_STATES.map((item) => {
                  const isSel = guardState === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSel}
                      onClick={() => setGuardState(item.id)}
                      className={`w-full text-left py-4 pl-4 border-l-2 transition-colors cursor-pointer space-y-1 ${
                        isSel
                          ? "border-[#7950EE]"
                          : "border-[#1C1C1C] hover:border-[#2E2E2E]"
                      }`}
                    >
                      <div
                        className={`text-sm font-medium ${
                          isSel ? "text-[#F5F5F5]" : "text-[#A3A3A3]"
                        }`}
                      >
                        {item.label}
                      </div>
                      <p className="text-xs text-[#737373] leading-relaxed">
                        {item.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VAULT FILE BROWSER + LIVE SDK SNIPPET + NEXT CTA */}
      <section className="border-t border-[#1C1C1C] bg-[#000000]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24 space-y-12">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-medium text-[#737373]">Files</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
              One workspace with cleanly split folders
            </h2>
          </div>

          <BuckStreamVaultShowcase />

          <div className="pt-6 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#A3A3A3]">
              Ready to ship? Deploy straight to production with Frontedge.
            </p>
            <Link
              href="/frontedge"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors shrink-0"
            >
              <span>Next: Frontedge</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
