"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SiAppwrite, SiRender, SiSupabase, SiUpstash, SiVercel } from "react-icons/si";

import { cn } from "@/lib/utils";

export interface ResearchBentoBrand {
  name: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

export interface ResearchBentoGridCopy {
  showcaseTitle: React.ReactNode;
  showcaseDescription: React.ReactNode;
  pricingTitle: React.ReactNode;
  pricingDescription: React.ReactNode;
  pauseTitle: React.ReactNode;
  activeDescription: React.ReactNode;
  pausedDescription: React.ReactNode;
}

export interface ResearchBentoGridProps
  extends Omit<React.ComponentPropsWithoutRef<"div">, "children"> {
  monthlyPrice?: number;
  previousPrice?: number;
  currency?: string;
  locale?: string;
  paused?: boolean;
  defaultPaused?: boolean;
  selectedBrand?: number;
  defaultSelectedBrand?: number;
  brands?: readonly ResearchBentoBrand[];
  copy?: Partial<ResearchBentoGridCopy>;
  autoPlay?: boolean;
  brandRotationInterval?: number;
  spotlightInterval?: number;
  userLabel?: string;
  collaboratorLabel?: string;
  onPausedChange?: (paused: boolean) => void;
  onSelectedBrandChange?: (index: number) => void;
}

const spring = { type: "spring", stiffness: 230, damping: 24 } as const;
const INVOICE_BARS = [62, 44, 70, 36, 56];
const DEFAULT_COPY: ResearchBentoGridCopy = {
  showcaseTitle: "Every essential developer engine, unified in ArcOps",
  showcaseDescription: "Replace fragmented single-purpose tools with one self-hostable cloud engine: Universal .js deployer, S3 broker, multi-store DB gateway, and Argon2id identity.",
  pricingTitle: <>Zero PaaS markups.<br />$24/mo unified cloud.</>,
  pricingDescription: "Free frontend hosting at the Edge. 3M Edge requests, 1M Serverless calls, 4GB Postgres & 15GB AS3 included in Pro.",
  pauseTitle: <>Always active 24/7.<br />Zero cold starts.</>,
  activeDescription: "Persistent connection pools, private AS3 storage streams, and edge JS runtimes stay warm 24/7 with sub-5ms response times.",
  pausedDescription: "Persistent connection pools, private AS3 storage streams, and edge JS runtimes stay warm 24/7 with sub-5ms response times.",
};

function ArrowCursor({
  className,
  label,
  inverted = false,
  delay = 0,
  active,
  targetLeft,
  targetTop,
}: {
  className?: string;
  label: string;
  inverted?: boolean;
  delay?: number;
  active?: boolean;
  targetLeft?: string;
  targetTop?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={cn("absolute z-30 flex flex-col items-start pointer-events-none select-none", className)}
      animate={reduceMotion
        ? undefined
        : active !== undefined
          ? active
            ? { x: -2, y: -28, rotate: -1.5 }
            : { x: 0, y: 0, rotate: 0 }
          : targetLeft
            ? { left: targetLeft, top: targetTop, x: 0, y: [0, -2, 0], rotate: [0, 1.5, 0] }
            : { x: 0, y: [0, -2, 0], rotate: [0, 1.5, 0] }}
      transition={active !== undefined
        ? {
            duration: active ? 0.68 : 0.82,
            ease: active ? [0.16, 1, 0.3, 1] : [0.22, 1, 0.36, 1],
          }
        : targetLeft
          ? {
              left: spring,
              top: spring,
              y: { duration: 4.6, delay, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 4.6, delay, repeat: Infinity, ease: "easeInOut" },
            }
          : { duration: 4.6, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="20" height="24" viewBox="0 0 26 30" fill="none" className="h-auto w-4 drop-shadow-md">
        <path
          d="M2.2 2.5 22 15.1l-9.4 2.1-4.1 9.1L2.2 2.5Z"
          className="fill-zinc-300 stroke-zinc-950"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          "ml-2 -mt-0.5 px-2 py-0.5 text-[10px] font-mono font-medium tracking-tight rounded border shadow-sm",
          active
            ? "border-zinc-600 bg-zinc-800 text-white"
            : "border-zinc-800 bg-zinc-900 text-zinc-300",
        )}
      >
        {label}
      </span>
    </motion.div>
  );
}

const DEFAULT_BRANDS: readonly ResearchBentoBrand[] = [
  { name: "Vercel", icon: SiVercel },
  { name: "Render", icon: SiRender },
  { name: "Supabase", icon: SiSupabase },
  { name: "Appwrite", icon: SiAppwrite },
  { name: "Upstash", icon: SiUpstash },
];

function BrandMark({ brand }: { brand: ResearchBentoBrand }) {
  const Icon = brand.icon;
  return <Icon className="size-[52%]" aria-hidden />;
}

function Panel({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      {...props}
      className={cn(
        "relative isolate overflow-hidden rounded-xl border border-zinc-800 bg-[#0c0c10] shadow-lg transition-all",
        className,
      )}
    >
      {children}
    </section>
  );
}

function FeatureCopy({
  title,
  children,
  className,
  titleClassName,
  descriptionClassName,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}) {
  return (
    <div className={cn("absolute inset-x-0 bottom-0 z-20 px-4 pb-4 sm:px-5 sm:pb-4.5", className)}>
      <h3 className={cn("text-sm sm:text-base font-semibold leading-snug tracking-tight text-white", titleClassName)}>
        {title}
      </h3>
      <p className={cn("mt-1 w-full max-w-full text-xs leading-relaxed text-zinc-400 font-normal", descriptionClassName)}>
        {children}
      </p>
    </div>
  );
}

interface DesignsPanelProps {
  brands: readonly ResearchBentoBrand[];
  selectedBrand?: number;
  defaultSelectedBrand: number;
  autoPlay: boolean;
  rotationInterval: number;
  userLabel: string;
  collaboratorLabel: string;
  title: React.ReactNode;
  description: React.ReactNode;
  onSelectedBrandChange?: (index: number) => void;
}

function DesignsPanel({
  brands,
  selectedBrand,
  defaultSelectedBrand,
  autoPlay,
  rotationInterval,
  userLabel,
  collaboratorLabel,
  title,
  description,
  onSelectedBrandChange,
}: DesignsPanelProps) {
  const [internalSelected, setInternalSelected] = React.useState(defaultSelectedBrand);
  const reduceMotion = useReducedMotion();
  const isControlled = selectedBrand !== undefined;
  const selected = Math.min(Math.max(isControlled ? selectedBrand : internalSelected, 0), brands.length - 1);

  const selectBrand = React.useCallback((index: number) => {
    if (!isControlled) setInternalSelected(index);
    onSelectedBrandChange?.(index);
  }, [isControlled, onSelectedBrandChange]);

  React.useEffect(() => {
    if (!autoPlay || reduceMotion || brands.length < 2) return;
    const interval = setInterval(() => {
      const next = (selected + 1) % brands.length;
      selectBrand(next);
    }, rotationInterval);
    return () => clearInterval(interval);
  }, [autoPlay, brands.length, reduceMotion, rotationInterval, selectBrand, selected]);

  return (
    <Panel className="min-h-[200px] sm:min-h-[190px] @min-[840px]:col-span-12 @min-[840px]:min-h-[190px] @min-[840px]:row-span-1">
      {/* Brand Selection Cards */}
      <div className="absolute inset-x-4 top-[12%] z-10 mx-auto flex max-w-[460px] items-center gap-2 sm:inset-x-6 sm:top-[14%] sm:gap-2.5">
        {brands.map((brand, index) => (
          <motion.button
            type="button"
            key={brand.name}
            onClick={() => selectBrand(index)}
            aria-label={`Select ${brand.name}`}
            aria-pressed={selected === index}
            className={cn(
              "relative flex h-10 sm:h-11 flex-1 items-center justify-center overflow-hidden rounded-lg border transition-all cursor-pointer",
              selected === index
                ? "border-zinc-500 bg-zinc-800 text-white shadow-md"
                : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-zinc-700 hover:bg-zinc-900",
            )}
            animate={reduceMotion ? undefined : {
              y: selected === index ? -2 : 0,
              scale: selected === index ? 1.02 : 1,
            }}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={spring}
          >
            <motion.span
              className="relative flex size-full items-center justify-center"
              animate={{ scale: selected === index ? 1.05 : 1 }}
              transition={spring}
            >
              <BrandMark brand={brand} />
            </motion.span>
          </motion.button>
        ))}
      </div>

      <FeatureCopy title={title} descriptionClassName="w-full max-w-full text-xs text-zinc-400 font-normal">
        {description}
      </FeatureCopy>
    </Panel>
  );
}

interface InvoicePanelProps {
  monthlyPrice: number;
  previousPrice: number;
  currency: string;
  locale: string;
  autoPlay: boolean;
  title: React.ReactNode;
  description: React.ReactNode;
}

function InvoicePanel({ monthlyPrice, previousPrice, currency, locale, autoPlay, title, description }: InvoicePanelProps) {
  const reduceMotion = useReducedMotion();
  const [invoiceIndex, setInvoiceIndex] = React.useState(0);
  const formatPrice = React.useMemo(
    () => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }),
    [currency, locale],
  );
  const invoices = [
    { label: "Fragmented Stack", price: previousPrice, previousPrice: null, accent: false },
    { label: "ArcOps Pro", price: monthlyPrice, previousPrice, accent: true },
  ];

  React.useEffect(() => {
    if (!autoPlay || reduceMotion) return;
    const interval = setInterval(() => {
      setInvoiceIndex((current) => (current + 1) % invoices.length);
    }, 3900);
    return () => clearInterval(interval);
  }, [autoPlay, invoices.length, reduceMotion]);

  const invoice = invoices[invoiceIndex];

  return (
    <Panel className="min-h-[220px] sm:min-h-[210px] @min-[840px]:col-span-7 @min-[840px]:min-h-[210px] @min-[840px]:row-span-1">
      <div className="absolute inset-x-0 top-0 h-[52%] overflow-hidden sm:inset-y-0 sm:left-auto sm:right-0 sm:h-auto sm:w-[50%]">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={invoiceIndex}
            className="absolute left-[20%] top-3 h-[140px] w-[60%] overflow-hidden rounded-lg border border-zinc-800 bg-[#121218] p-3 shadow-xl sm:left-auto sm:right-3 sm:h-[145px] sm:w-[86%] @min-[520px]:right-4 @min-[520px]:p-3"
            initial={reduceMotion ? false : { y: 160, opacity: 0, rotate: -1 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { y: 170, opacity: 0, rotate: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between text-zinc-500">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">{invoice.label}</span>
              <span className="relative size-3 rounded-full bg-zinc-700">
                <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-l-full bg-zinc-900" />
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-2 whitespace-nowrap">
              <span className="text-xl font-bold font-mono tracking-tight sm:text-2xl text-white">
                {formatPrice.format(invoice.price)}
              </span>
              {invoice.previousPrice && (
                <span className="text-xs text-zinc-500 line-through font-mono">{formatPrice.format(invoice.previousPrice)}</span>
              )}
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-1 w-[42%] rounded-full bg-zinc-800" />
              <div className="h-1 w-[27%] rounded-full bg-zinc-800/60" />
            </div>
            <div className="mt-2.5 space-y-1.5">
              {INVOICE_BARS.map((width, index) => (
                <div key={index} className="flex items-center justify-between gap-3">
                  <motion.span
                    className="h-1.5 rounded-[2px] bg-zinc-800"
                    style={{ width: `${width}%` }}
                    animate={reduceMotion ? undefined : { opacity: [0.35, 0.7, 0.35] }}
                    transition={{ duration: 3.5, delay: index * 0.28, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="h-2 w-[28%] rounded-[2px] bg-zinc-800/60" />
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] bg-[linear-gradient(to_bottom,transparent,rgba(18,18,24,0.7)_50%,#121218_100%)]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Foreground Fog */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[45%] bg-[linear-gradient(to_bottom,transparent_0%,rgba(12,12,16,0.6)_50%,#0c0c10_100%)]"
      />

      <FeatureCopy className="sm:right-1/2 sm:pr-3" title={title}>{description}</FeatureCopy>
    </Panel>
  );
}

interface PausePanelProps {
  paused?: boolean;
  defaultPaused: boolean;
  autoPlay: boolean;
  spotlightInterval: number;
  userLabel: string;
  title: React.ReactNode;
  activeDescription: React.ReactNode;
  pausedDescription: React.ReactNode;
  onPausedChange?: (paused: boolean) => void;
}

function PausePanel({
  paused: controlledPaused,
  defaultPaused,
  autoPlay,
  spotlightInterval,
  userLabel,
  title,
  activeDescription,
  pausedDescription,
  onPausedChange,
}: PausePanelProps) {
  const [internalPaused, setInternalPaused] = React.useState(defaultPaused);
  const [demoLit, setDemoLit] = React.useState(true);
  const reduceMotion = useReducedMotion();
  const isControlled = controlledPaused !== undefined;
  const paused = isControlled ? controlledPaused : internalPaused;
  const arrowLit = autoPlay && demoLit && !reduceMotion;

  React.useEffect(() => {
    if (!autoPlay || reduceMotion) return;

    let offTimer: ReturnType<typeof setTimeout> | undefined;
    const illuminate = () => {
      setDemoLit(true);
      offTimer = setTimeout(() => setDemoLit(false), 1500);
    };

    const firstTimer = setTimeout(() => setDemoLit(false), 1500);
    const loopTimer = setInterval(illuminate, spotlightInterval);

    return () => {
      clearTimeout(firstTimer);
      if (offTimer) clearTimeout(offTimer);
      clearInterval(loopTimer);
    };
  }, [autoPlay, reduceMotion, spotlightInterval]);

  const toggle = () => {
    const next = !paused;
    if (!isControlled) setInternalPaused(next);
    onPausedChange?.(next);
  };

  return (
    <Panel className="min-h-[220px] sm:min-h-[210px] @min-[840px]:col-span-5 @min-[840px]:min-h-[210px] @min-[840px]:row-span-1">
      <div className="absolute inset-x-0 top-0 flex h-[60%] items-center justify-center">
        {[0, 1, 2, 3, 4].map((ring) => (
          <motion.div
            key={ring}
            aria-hidden
            className="absolute border border-zinc-800/60"
            style={{
              width: 140 + ring * 22,
              height: 75 + ring * 14,
              borderRadius: 16 + ring * 3,
              opacity: Math.max(0.12, 0.5 - ring * 0.08),
            }}
            animate={reduceMotion ? undefined : { scale: [0.995, 1.008, 0.995] }}
            transition={{ duration: 5.2, delay: ring * 0.11, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <motion.button
          type="button"
          onClick={toggle}
          whileHover={{ scale: 1.025 }}
          whileTap={{ scale: 0.97 }}
          transition={spring}
          animate={{ scale: arrowLit ? 1.012 : 1 }}
          className={cn(
            "relative z-10 flex h-10 sm:h-11 min-w-[140px] items-center justify-center overflow-hidden rounded-xl border font-sans font-semibold tracking-tight transition-all duration-300 cursor-pointer",
            arrowLit
              ? "border-zinc-500 bg-zinc-800 text-white shadow-md"
              : "border-zinc-800 bg-[#0c0c10] text-zinc-200 hover:border-zinc-700 shadow-sm",
          )}
          aria-pressed={paused}
        >
          <span className="relative flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <span>{paused ? "0 Cold Starts" : "Active 24/7"}</span>
          </span>
        </motion.button>
        <ArrowCursor label={userLabel} className="left-[58%] top-[65%]" delay={0.5} active={arrowLit} />
      </div>

      <FeatureCopy title={title}>{paused ? pausedDescription : activeDescription}</FeatureCopy>
    </Panel>
  );
}

export function ResearchBentoGrid({
  monthlyPrice = 24,
  previousPrice = 180,
  currency = "USD",
  locale = "en-US",
  paused,
  defaultPaused = false,
  selectedBrand,
  defaultSelectedBrand = 1,
  brands = DEFAULT_BRANDS,
  copy,
  autoPlay = true,
  brandRotationInterval = 2600,
  spotlightInterval = 4400,
  userLabel = "ArcOps",
  collaboratorLabel = "Agent",
  className,
  onPausedChange,
  onSelectedBrandChange,
  ...props
}: ResearchBentoGridProps) {
  const content = { ...DEFAULT_COPY, ...copy };

  if (brands.length === 0) {
    throw new Error("ResearchBentoGrid requires at least one brand.");
  }

  return (
    <div
      {...props}
      className={cn(
        "flex h-full w-full bg-transparent text-white [container-type:inline-size]",
        className,
      )}
    >
      <div className="m-auto grid w-full max-w-5xl grid-cols-1 gap-3 sm:gap-3.5 @min-[840px]:h-[430px] @min-[840px]:grid-cols-12 @min-[840px]:grid-rows-2">
        <DesignsPanel
          brands={brands}
          selectedBrand={selectedBrand}
          defaultSelectedBrand={defaultSelectedBrand}
          autoPlay={autoPlay}
          rotationInterval={brandRotationInterval}
          userLabel={userLabel}
          collaboratorLabel={collaboratorLabel}
          title={content.showcaseTitle}
          description={content.showcaseDescription}
          onSelectedBrandChange={onSelectedBrandChange}
        />
        <InvoicePanel
          monthlyPrice={monthlyPrice}
          previousPrice={previousPrice}
          currency={currency}
          locale={locale}
          autoPlay={autoPlay}
          title={content.pricingTitle}
          description={content.pricingDescription}
        />
        <PausePanel
          paused={paused}
          defaultPaused={defaultPaused}
          autoPlay={autoPlay}
          spotlightInterval={spotlightInterval}
          userLabel={userLabel}
          title={content.pauseTitle}
          activeDescription={content.activeDescription}
          pausedDescription={content.pausedDescription}
          onPausedChange={onPausedChange}
        />
      </div>
    </div>
  );
}

export default ResearchBentoGrid;
