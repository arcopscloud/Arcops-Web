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

const CONVERGENCE_PATHS = [
  "M 50 0 V 18 Q 50 22 54 22 H 246 Q 250 22 250 26 V 34",
  "M 150 0 V 18 Q 150 22 154 22 H 246 Q 250 22 250 26 V 34",
  "M 250 0 V 34",
  "M 350 0 V 18 Q 350 22 346 22 H 254 Q 250 22 250 26 V 34",
  "M 450 0 V 18 Q 450 22 446 22 H 254 Q 250 22 250 26 V 34",
] as const;

/* ============================================================================
 * LEFT PANEL: 5 MACHINED CLOUD TILES + 5-TO-1 CONVERGENCE BUS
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
      className="relative isolate overflow-hidden rounded-2xl border border-[#262626] bg-[#000000] p-4 sm:p-7 flex flex-col justify-between min-h-[320px] lg:col-span-6"
    >
      {/* 5 Tactile Dark Brand Tiles */}
      <div className="relative z-10 grid grid-cols-5 gap-1.5 sm:gap-2.5 pt-1">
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
                "flex aspect-square flex-col items-center justify-center rounded-xl border bg-[#0A0A0A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]/70",
                isSelected
                  ? "border-[#7950EE] text-[#F5F5F5]"
                  : "border-[#262626] text-[#A3A3A3] hover:border-[#3A3A3A] hover:text-[#F5F5F5]",
              )}
            >
              <Icon className="size-5 sm:size-7" aria-hidden />
              <span
                className={cn(
                  "mt-1.5 text-[10px] sm:text-[11px] font-medium tabular-nums",
                  isSelected ? "text-[#F5F5F5]" : "text-[#737373]",
                )}
              >
                ${brand.price}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* 5-to-1 Convergence Bus */}
      <div className="relative z-10 my-3 sm:my-4" aria-hidden="true">
        <svg
          viewBox="0 0 500 56"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          className="h-14 w-full"
        >
          {/* Base hairline traces */}
          {CONVERGENCE_PATHS.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="#262626"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Active trace highlighted in brand purple */}
          <motion.path
            key={selected}
            d={CONVERGENCE_PATHS[selected]}
            stroke="#7950EE"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
            }
          />

          {/* Centered Arcops Cloud convergence node */}
          <rect
            x="192"
            y="34"
            width="116"
            height="21"
            rx="6"
            fill="#0A0A0A"
            stroke="#333333"
            strokeWidth="1"
          />
          <text
            x="250"
            y="48"
            textAnchor="middle"
            fill="#F5F5F5"
            fontSize="10.5"
            fontWeight="500"
            fontFamily="ui-sans-serif, system-ui, -apple-system, sans-serif"
          >
            Arcops Cloud
          </text>
        </svg>
      </div>

      {/* Crisp Copy Anchored at Bottom */}
      <div className="relative z-10 space-y-1.5">
        <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.035em] leading-[1.15] text-[#F5F5F5]">
          Replace five clouds with one
        </h3>
        <div className="min-h-[2.5rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active.name}
              initial={reduceMotion ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
              className="text-sm leading-relaxed text-[#9A9A9A]"
            >
              <span className="font-medium text-[#F5F5F5]">
                {active.name} {active.plan} (${active.price}/mo)
              </span>{" "}
              → {active.replaces}.
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * RIGHT PANEL: STACKED RECEIPT DECK ($100/mo -> $19/mo, ALL 5 ROWS VISIBLE)
 * ============================================================================ */

function BillComparisonPanel() {
  const reduceMotion = useReducedMotion();
  const [showArcOps, setShowArcOps] = React.useState(true);
  const [paused, setPaused] = React.useState(false);
  const [timerReset, setTimerReset] = React.useState(0);

  React.useEffect(() => {
    if (reduceMotion || paused) return;
    const interval = setInterval(() => {
      setShowArcOps((prev) => !prev);
    }, 3800);
    return () => clearInterval(interval);
  }, [reduceMotion, paused, timerReset]);

  const handleSelectBill = React.useCallback((nextShowArcOps: boolean) => {
    setShowArcOps(nextShowArcOps);
    setTimerReset((prev) => prev + 1);
  }, []);

  const handleToggleBill = React.useCallback(() => {
    setShowArcOps((prev) => !prev);
    setTimerReset((prev) => prev + 1);
  }, []);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate overflow-hidden rounded-2xl border border-[#262626] bg-[#000000] p-4 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center min-h-[320px] lg:col-span-6"
    >
      {/* Left Copy Column */}
      <div className="relative z-10 sm:col-span-5 flex flex-col justify-between h-full space-y-5">
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-[#737373] tabular-nums">
            Save ${MONTHLY_SAVINGS}/mo · {SAVINGS_PERCENT}% less
          </p>
          <h3 className="text-xl sm:text-[22px] font-semibold tracking-[-0.035em] leading-[1.15] text-[#F5F5F5] tabular-nums">
            ${TOTAL_SEPARATE}/mo down to ${ARCOPS_PRO_ANNUAL}/mo
          </h3>
          <p className="text-[13px] leading-relaxed text-[#9A9A9A]">
            One predictable bill for Pro ($19/mo). Start free on Hobby ($0).
          </p>
        </div>

        <Link
          href="/pricing"
          className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F5] hover:text-white transition-colors self-start rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]/70"
        >
          <span>View pricing</span>
          <ArrowRight
            className="size-3.5 text-[#A3A3A3] group-hover:text-[#F5F5F5] transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </div>

      {/* Right Stacked Receipt Slip */}
      <div className="relative z-10 sm:col-span-7 flex flex-col">
        {/* Stacked Receipt Deck (Zero Blank Flash, Zero Row Clipping) */}
        <div
          onClick={handleToggleBill}
          role="button"
          tabIndex={0}
          aria-label="Click to flip between 5 separate cloud bills ($100/mo) and Arcops Cloud ($19/mo)"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleToggleBill();
            }
          }}
          className="relative min-h-[268px] pt-2 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950EE]"
        >
          {/* Subtle Inactive Card Peeking Behind */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-2 rounded-xl border border-[#262626] bg-[#0A0A0A] scale-95 opacity-35"
          />

          <div className="relative min-h-[260px] overflow-hidden rounded-xl">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={showArcOps ? "arcops" : "separate"}
                initial={
                  reduceMotion
                    ? false
                    : { y: 16, opacity: 0, scale: 0.985 }
                }
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { y: -16, opacity: 0, scale: 0.985 }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                }
                className={cn(
                  "absolute inset-0 rounded-xl border bg-[#0A0A0A] p-4 sm:p-5 flex flex-col justify-between",
                  showArcOps ? "border-[#333333]" : "border-[#262626]",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#9A9A9A] whitespace-nowrap">
                    <span className="font-medium text-[#D4D4D4]">
                      {showArcOps ? "Arcops Cloud · Pro" : "5 Separate Clouds"}
                    </span>
                    <span>{showArcOps ? "1 bill" : "5 bills"}</span>
                  </div>

                  <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
                    <span
                      className={cn(
                        "text-3xl font-semibold tracking-[-0.04em]",
                        showArcOps ? "text-[#F5F5F5]" : "text-[#A3A3A3]",
                      )}
                    >
                      ${showArcOps ? ARCOPS_PRO_ANNUAL : TOTAL_SEPARATE}
                      <span className="text-xs font-normal text-[#737373]">
                        /mo
                      </span>
                    </span>
                    {showArcOps && (
                      <span className="text-sm text-[#737373] line-through">
                        ${TOTAL_SEPARATE}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-white/[0.06] pt-3 text-[11px] sm:text-[11.5px] tabular-nums">
                  {showArcOps ? (
                    <>
                      <div className="flex items-center justify-between gap-2 whitespace-nowrap text-[#D4D4D4]">
                        <span className="truncate">DBMux (6 databases)</span>
                        <span className="shrink-0 text-[#9A9A9A]">
                          Included
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 whitespace-nowrap text-[#D4D4D4]">
                        <span className="truncate">
                          Frontedge + BuckStream
                        </span>
                        <span className="shrink-0 text-[#9A9A9A]">
                          Included
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 whitespace-nowrap text-[#D4D4D4]">
                        <span className="truncate">
                          ArcAuth + Paperplane OTP
                        </span>
                        <span className="shrink-0 text-[#9A9A9A]">
                          Included
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 whitespace-nowrap text-[#D4D4D4]">
                        <span className="truncate">Always-living Sandbox</span>
                        <span className="shrink-0 text-[#9A9A9A]">
                          Included
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 whitespace-nowrap pt-1 text-[#F5F5F5] font-medium">
                        <span>Monthly savings</span>
                        <span className="shrink-0">
                          Save ${MONTHLY_SAVINGS}/mo
                        </span>
                      </div>
                    </>
                  ) : (
                    STACK_BRANDS.map((b) => (
                      <div
                        key={b.name}
                        className="flex items-center justify-between gap-2 whitespace-nowrap text-[#A3A3A3]"
                      >
                        <span className="truncate">
                          {b.name}{" "}
                          <span className="text-[#737373]">{b.plan}</span>
                        </span>
                        <span className="shrink-0 font-medium text-[#D4D4D4]">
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
