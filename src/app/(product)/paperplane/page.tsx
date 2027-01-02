"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PaperplaneOrigamiHero } from "@/components/paperplane-diagrams";

const PRIMITIVES = [
  {
    title: "Send OTP",
    desc: "Email, WhatsApp, or SMS.",
    code: 'pp.send("a@b.com")',
  },
  {
    title: "Verify OTP",
    desc: "$0 verify fee. 5 min TTL.",
    code: 'pp.verify("a@b.com", "482910")',
  },
  {
    title: "Logs",
    desc: "Live delivery status.",
    code: "pp.logs({ limit: 20 })",
  },
] as const;

export default function PaperplanePage() {
  return (
    <div className="bg-[#000000] text-[#F5F5F5] font-sans antialiased pb-12">
      {/* Compact Hero with Nested 3-Column Flow Diagram */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#737373]">
              Paperplane
            </p>

            <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.036em] leading-[1.06] text-[#F5F5F5]">
              Email and Mobile OTPs, built in
            </h1>

            <p className="text-[15px] leading-[1.6] text-[#A3A3A3] max-w-[44ch]">
              Send, verify, and trace Email, WhatsApp, and SMS codes — managed inside Arcops or self-hosted in your own AWS account.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://usepaperplane.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
              >
                <span>Open Paperplane</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/arcopscloud/paperplane"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#262626] hover:border-[#404040] text-[#D4D4D4] hover:text-[#F5F5F5] text-sm font-medium transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="size-4 text-[#737373]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PaperplaneOrigamiHero />
          </div>
        </div>
      </section>

      {/* Send / Verify / Logs Compact Visual Strip */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-10 border-t border-[#1C1C1C] space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1C1C1C] border-y border-[#1C1C1C]">
          {PRIMITIVES.map((item) => (
            <div
              key={item.title}
              className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-5"
            >
              <div className="space-y-1">
                <h2 className="text-sm font-medium text-[#EDEDED]">
                  {item.title}
                </h2>
                <p className="text-[13px] text-[#737373]">
                  {item.desc}
                </p>
              </div>

              <code className="text-[12px] font-mono text-[#D4D4D4]">
                {item.code}
              </code>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#161616] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px]">
          <a
            href="https://usepaperplane.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#EDEDED] hover:text-white transition-colors"
          >
            <span>Full docs, pricing, and 1-click AWS deploy at usepaperplane.tech</span>
            <ArrowUpRight className="size-3.5 text-[#737373]" aria-hidden="true" />
          </a>

          <Link
            href="/delivery"
            className="text-[#737373] hover:text-[#EDEDED] transition-colors"
          >
            Configure providers in Console
          </Link>
        </div>
      </section>
    </div>
  );
}
