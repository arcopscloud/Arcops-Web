"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  SiClerk,
  SiResend,
  SiSupabase,
  SiUpstash,
  SiVercel,
} from "react-icons/si";
import { cn } from "@/lib/utils";

interface StackBrand {
  name: string;
  plan: string;
  price: number;
  replaces: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const STACK_BRANDS: readonly StackBrand[] = [
  {
    name: "Supabase",
    plan: "Pro",
    price: 25,
    replaces: "DBMux Postgres & BuckStream",
    icon: SiSupabase,
  },
  {
    name: "Vercel",
    plan: "Pro",
    price: 20,
    replaces: "Frontedge direct prod deploys",
    icon: SiVercel,
  },
  {
    name: "Upstash",
    plan: "Fixed 250 MB",
    price: 10,
    replaces: "DBMux managed Redis",
    icon: SiUpstash,
  },
  {
    name: "Clerk",
    plan: "Pro",
    price: 25,
    replaces: "ArcAuth OTP, OAuth & Magic Links",
    icon: SiClerk,
  },
  {
    name: "Resend",
    plan: "Pro",
    price: 20,
    replaces: "Paperplane Email & Mobile OTPs",
    icon: SiResend,
  },
];

const TOTAL_SEPARATE = 100;
const ARCOPS_PRO_ANNUAL = 19;
const MONTHLY_SAVINGS = TOTAL_SEPARATE - ARCOPS_PRO_ANNUAL;
const SAVINGS_PERCENT = Math.round((MONTHLY_SAVINGS / TOTAL_SEPARATE) * 100);

const spring = { type: "spring", stiffness: 260, damping: 26 } as const;

/* ============================================================================
 * LEFT PANEL: 5 MACHINED CLOUD TILES (ONLY WHAT'S NEEDED, ZERO CURSORS/GLOW)
 * ============================================================================ */

function StackTilesPanel() {
  const [selected, setSelected] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (reduceMotion || paused) return;
    const interval = setInterval(() => {
      setSelected((prev) => (prev + 1) % STACK_BRANDS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [reduceMotion, paused]);

  const active = STACK_BRANDS[selected];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="arc-card relative isolate overflow-hidden rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[320px] lg:col-span-6"
    >
      {/* 5 Tactile Dark Brand Tiles */}
      <div className="relative z-10 grid grid-cols-5 gap-2 sm:gap-2.5 pt-2">
        {STACK_BRANDS.map((brand, index) => {
          const Icon = brand.icon;
          const isSelected = selected === index;
          return (
            <motion.button
              key={brand.name}
              type="button"
              onClick={() => setSelected(index)}
              onMouseEnter={() => setSelected(index)}
              aria-label={`${brand.name} ${brand.plan}, $${brand.price}/mo`}
              aria-pressed={isSelected}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              transition={spring}
              className={cn(
                "flex aspect-square flex-col items-center justify-center rounded-xl border bg-[#0A090F] cursor-pointer transition-colors duration-200",
                isSelected
                  ? "border-[#7950EE] bg-[#120E1D] text-[#DCD0FC]"
                  : "border-[#221D2D] text-[#9B93AD] hover:border-[#3B3152] hover:text-[#F4F2F8]",
              )}
            >
              <Icon className="size-5 sm:size-7" aria-hidden />
              <span
                className={cn(
                  "mt-1.5 text-[10px] sm:text-[11px] font-medium tabular-nums transition-colors duration-200",
                  isSelected ? "text-[#B99DF7]" : "text-[#7A728B]",
                )}
              >
                ${brand.price}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Crisp Copy Anchored at Bottom */}
      <div className="relative z-10 pt-8 space-y-2">
        <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.035em] leading-[1.15] text-[#F4F2F8]">
          Replace five clouds with one
        </h3>
        <p aria-live="polite" className="text-sm leading-relaxed text-[#9B93AD]">
          <span className="font-medium text-[#DCD0FC]">
            {active.name} {active.plan} (${active.price}/mo)
          </span>{" "}
          → {active.replaces}.
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
 * RIGHT PANEL: TACTILE SLIDING INVOICE ($100/mo -> $19/mo, ALL 5 ROWS VISIBLE)
 * ============================================================================ */

function BillComparisonPanel() {
  const reduceMotion = useReducedMotion();
  const [showArcOps, setShowArcOps] = React.useState(true);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (reduceMotion || paused) return;
    const interval = setInterval(() => {
      setShowArcOps((prev) => !prev);
    }, 3800);
    return () => clearInterval(interval);
  }, [reduceMotion, paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="arc-card relative isolate overflow-hidden rounded-2xl p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center min-h-[320px] lg:col-span-6"
    >
      {/* Left Copy Column */}
      <div className="relative z-10 sm:col-span-5 flex flex-col justify-between h-full space-y-5">
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-[#A78BFA] tabular-nums">
            Save ${MONTHLY_SAVINGS}/mo · {SAVINGS_PERCENT}% less
          </p>
          <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.035em] leading-[1.15] text-[#F4F2F8] tabular-nums">
            ${TOTAL_SEPARATE}/mo down to ${ARCOPS_PRO_ANNUAL}/mo
          </h3>
          <p className="text-[13px] leading-relaxed text-[#9B93AD]">
            One predictable bill for Pro annual ($24 monthly). Start free on
            Hobby ($0).
          </p>
        </div>

        <Link
          href="/pricing"
          className="group arc-link inline-flex items-center gap-1.5 text-xs font-medium text-[#B99DF7] hover:text-[#DCD0FC] self-start"
        >
          <span>View pricing</span>
          <ArrowRight
            className="size-3.5 text-[#B99DF7] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </div>

      {/* Right Sliding Beveled Invoice Slip (Zero Cropped Lines) */}
      <div
        onClick={() => setShowArcOps((prev) => !prev)}
        role="button"
        tabIndex={0}
        aria-label="Click to flip between 5 separate cloud bills ($100/mo) and ArcOps Cloud ($19/mo)"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setShowArcOps((prev) => !prev);
          }
        }}
        className="relative z-10 sm:col-span-7 h-[256px] overflow-hidden cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8B67F2]/60 rounded-xl"
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={showArcOps ? "arcops" : "separate"}
            initial={
              reduceMotion ? false : { y: 40, opacity: 0, rotate: -0.6 }
            }
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={
              reduceMotion ? { opacity: 0 } : { y: -40, opacity: 0, rotate: 0.6 }
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "h-full w-full rounded-xl border bg-[#0A090F] p-4 sm:p-5 flex flex-col justify-between transition-colors duration-200",
              showArcOps ? "border-[#3B3152]" : "border-[#221D2D]",
            )}
          >
            <div>
              <div className="flex items-center justify-between text-[11px] text-[#9B93AD]">
                <span className={cn("font-medium", showArcOps ? "text-[#DCD0FC]" : "text-[#D1CBE0]")}>
                  {showArcOps ? "ArcOps Cloud · Pro" : "5 Separate Clouds"}
                </span>
                <span>{showArcOps ? "1 bill" : "5 bills"}</span>
              </div>

              <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                <span
                  className={cn(
                    "text-3xl font-semibold tracking-[-0.04em]",
                    showArcOps ? "text-[#F4F2F8]" : "text-[#9B93AD]",
                  )}
                >
                  ${showArcOps ? ARCOPS_PRO_ANNUAL : TOTAL_SEPARATE}
                  <span className="text-xs font-normal text-[#7A728B]">
                    /mo
                  </span>
                </span>
                {showArcOps && (
                  <span className="text-sm text-[#7A728B] line-through">
                    ${TOTAL_SEPARATE}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[#1D1827] pt-3 text-[11.5px] tabular-nums">
              {showArcOps ? (
                <>
                  <div className="flex items-center justify-between text-[#D1CBE0]">
                    <span>DBMux (6 databases)</span>
                    <span className="text-[#9B93AD]">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-[#D1CBE0]">
                    <span>Frontedge + BuckStream</span>
                    <span className="text-[#9B93AD]">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-[#D1CBE0]">
                    <span>ArcAuth + Paperplane OTP</span>
                    <span className="text-[#9B93AD]">Included</span>
                  </div>
                  <div className="flex items-center justify-between text-[#D1CBE0]">
                    <span>Always-living Sandbox</span>
                    <span className="text-[#9B93AD]">Included</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 text-[#DCD0FC] font-medium">
                    <span>Monthly savings</span>
                    <span className="text-[#A78BFA]">Save ${MONTHLY_SAVINGS}/mo</span>
                  </div>
                </>
              ) : (
                STACK_BRANDS.map((b) => (
                  <div
                    key={b.name}
                    className="flex items-center justify-between text-[#9B93AD]"
                  >
                    <span>
                      {b.name}{" "}
                      <span className="text-[#7A728B]">{b.plan}</span>
                    </span>
                    <span className="font-medium text-[#D1CBE0]">
                      ${b.price}
                    </span>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
 * EXPORT: FOCUSED 2-PANEL STACK & BILL BENTO
 * ============================================================================ */

export function StackBillComparison() {
  return (
    <section
      aria-label="Stack and monthly bill comparison"
      className="relative bg-[#000000]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <StackTilesPanel />
          <BillComparisonPanel />
        </div>
      </div>
    </section>
  );
}

export default StackBillComparison;
