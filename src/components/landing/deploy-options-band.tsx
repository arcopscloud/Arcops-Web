"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function DeployOptionsBand() {
  return (
    <section className="relative bg-[#000000]">
      <div className="arc-divider max-w-5xl mx-auto" aria-hidden="true" />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20 lg:py-28 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.038em] leading-[1.08] text-[#F4F2F8]">
            Start free, scale on one bill
          </h2>

          <p className="text-sm sm:text-base font-medium text-[#9B93AD] tabular-nums flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>
              Hobby <span className="font-semibold text-[#F4F2F8]">$0</span>
            </span>
            <span aria-hidden="true" className="text-[#3A3050]">
              ·
            </span>
            <span>
              Pro <span className="font-semibold text-[#DCD0FC]">$19/mo</span>
            </span>
            <span aria-hidden="true" className="text-[#3A3050]">
              ·
            </span>
            <span>
              Premium <span className="font-semibold text-[#F4F2F8]">$49/mo</span>
            </span>
          </p>

          <p className="text-[15px] sm:text-base leading-[1.6] text-[#9B93AD] max-w-[54ch] mx-auto">
            Always-living agent sandboxes and direct production deploys, in the
            cloud or self-hosted in one container.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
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

          <Link
            href="/pricing"
            className="group arc-btn-secondary inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B67F2]/60"
          >
            <span>View Pricing</span>
            <ArrowRight
              className="size-4 text-[#9B93AD] group-hover:text-[#DCD0FC] transition-all duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <p className="pt-4 text-xs text-[#7A728B]">
          Want to run it on your own server?{" "}
          <a
            href="https://oss.arcopscloud.in"
            target="_blank"
            rel="noopener noreferrer"
            className="group arc-link inline-flex items-center gap-1 text-[#B99DF7] hover:text-[#DCD0FC]"
          >
            <span>Go to Open Source</span>
            <ArrowRight
              className="size-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </p>
      </div>
    </section>
  );
}
