import React from "react";
import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import MegaMenuNavbar from "@/components/ui/mega-menu-navbar";
import { Footer } from "@/components/footer";
import { NotFoundSchematicSVG } from "@/components/not-found-schematic";

const RECOVERY_ROUTES = [
  { label: "DBMux", href: "/dbmux" },
  { label: "BuckStream", href: "/buckstream" },
  { label: "Frontedge", href: "/frontedge" },
  { label: "ArcAuth", href: "/arcauth" },
  { label: "Paperplane", href: "/paperplane" },
  { label: "Pricing", href: "/pricing" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] font-sans antialiased selection:bg-[#7950EE]/30 selection:text-white">
      <MegaMenuNavbar />

      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto w-full px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Clean Status & Recovery Actions */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[#737373]">
              HTTP 404 · Route unbound
            </p>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.036em] text-[#F5F5F5] leading-[1.06]">
                Page not found
              </h1>
              <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed max-w-md">
                This route is not registered on the ArcOps Cloud gateway. Head
                back home or jump straight to a service below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
              >
                <span>Back to Home</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-[#D4D4D4] hover:text-[#F5F5F5] text-sm font-medium transition-colors"
              >
                <Terminal className="size-4 text-[#A3A3A3]" />
                <span>Open Console</span>
              </Link>
            </div>

            <div className="border-t border-[#1C1C1C] pt-6 space-y-3">
              <div className="text-xs font-medium text-[#737373]">
                Jump to a service
              </div>
              <div className="flex flex-wrap gap-2">
                {RECOVERY_ROUTES.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="inline-flex items-center rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 text-xs font-medium text-[#A3A3A3] hover:border-[#404040] hover:text-[#F5F5F5] transition-colors"
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean 2D Interactive Gateway Route Schematic */}
          <div className="lg:col-span-7">
            <NotFoundSchematicSVG />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
