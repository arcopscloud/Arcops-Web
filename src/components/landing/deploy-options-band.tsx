import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function DeployOptionsBand() {
  return (
    <section className="relative bg-[#000000]">
      <div className="max-w-3xl mx-auto px-6 py-20 lg:py-24 text-center border-t border-[#161616]">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.038em] leading-[1.08] text-[#F5F5F5]">
              Start free, scale on one bill
            </h2>

            <p className="text-sm sm:text-base font-medium text-[#A3A3A3] tabular-nums flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>
                Hobby <span className="font-semibold text-[#F5F5F5]">$0</span>
              </span>
              <span aria-hidden="true" className="text-[#525252]">
                ·
              </span>
              <span>
                Pro{" "}
                <span className="font-semibold text-[#F5F5F5]">$19/mo</span>
              </span>
              <span aria-hidden="true" className="text-[#525252]">
                ·
              </span>
              <span>
                Premium{" "}
                <span className="font-semibold text-[#F5F5F5]">$49/mo</span>
              </span>
            </p>

            <p className="text-[15px] sm:text-base leading-[1.6] text-[#A3A3A3] max-w-[54ch] mx-auto">
              Always-living agent sandboxes and direct production deploys, in
              the cloud or self-hosted in one container.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/get-started"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]/70"
            >
              <span>Get Started</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href="/pricing"
              className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#262626] hover:border-[#404040] hover:bg-[#0A0A0A] text-sm font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]/70"
            >
              <span>View Pricing</span>
              <ArrowRight
                className="size-4 text-[#A3A3A3] group-hover:text-[#F5F5F5] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <p className="pt-4 text-xs text-[#737373]">
            Want to run it on your own server?{" "}
            <a
              href="https://oss.arcopscloud.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#F5F5F5] underline underline-offset-4 decoration-[#2E2E2E] hover:decoration-[#A3A3A3] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]/70"
            >
              <span>Go to Open Source</span>
              <ArrowRight className="size-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
