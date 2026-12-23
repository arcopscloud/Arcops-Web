"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { executeRazorpayCheckout, applyCouponApi, getAuthToken, CouponResult } from "@/lib/checkout";
import { GATEWAY_URL } from "@/config";
import { cn } from "@/lib/utils";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  Database,
  Globe,
  Cpu,
  HardDrive,
  Zap,
  GitBranch,
  Activity,
  Sliders,
  ShieldCheck,
  Boxes,
  Server,
  Cloud,
  MessageSquare,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Check,
  Minus,
  Tag,
  Loader2,
  X,
  Send,
} from "lucide-react";

import { BiLogoPostgresql } from "react-icons/bi";
import {
  SiMongodb,
  SiMysql,
  SiRedis,
  SiDocker,
  SiNodedotjs,
  SiPython,
} from "react-icons/si";

interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyDisplayPrice: string;
  yearlyDisplayPrice: string;
  periodTextMonthly?: string;
  periodTextYearly?: string;
  subTextMonthly?: string;
  subTextYearly?: string;
  features: string[];
  button: {
    text: string;
    url: string;
  };
  cardStyle?: "default" | "highlighted";
  badge?: string;
}

interface PricingProps {
  heading?: string;
  description?: string;
  plans?: PricingPlan[];
  className?: string;
}

const defaultProps: PricingProps = {
  heading: "Simple, predictable pricing",
  description: "Start free. Scale as you grow.",
  plans: [
    {
      id: "free",
      name: "Hobby",
      description: "Free forever with hard caps.",
      monthlyDisplayPrice: "$0",
      yearlyDisplayPrice: "$0",
      periodTextMonthly: "/forever free",
      periodTextYearly: "/forever free",
      subTextMonthly: "100% free, hard capped",
      subTextYearly: "100% free, hard capped",
      features: [
        "600 MB Postgres Database ($0 hard cap)",
        "300K Edge Requests / mo",
        "100K Node.js Serverless Executions / mo",
        "1 GB BuckStream Storage ($0 hard cap)",
        "100 MB Redis Cache Storage",
        "50 CI/CD Builds / mo",
        "20 Requests / sec Rate Limit",
        "Paperplane Starter OTPs included (100 Email · 25 Mobile/mo)",
        "Standard Support (< 36h SLA)",
      ],
      button: { text: "Get Started Free", url: "/login" },
      cardStyle: "default",
      badge: "Starter Tier",
    },
    {
      id: "pro",
      name: "Pro",
      description: "For growing apps and SaaS teams.",
      monthlyDisplayPrice: "$24",
      yearlyDisplayPrice: "$19",
      periodTextMonthly: "/month",
      periodTextYearly: "/month",
      subTextMonthly: "Billed monthly ($24/mo)",
      subTextYearly: "Billed annually ($19/mo • $228/yr)",
      features: [
        "3 Million Edge Requests / mo",
        "1 Million Node.js Serverless Executions / mo",
        "4 GB PostgreSQL Database Engine",
        "15 GB BuckStream Storage",
        "500 MB Valkey / Redis Cache",
        "300 CI/CD Builds / mo",
        "50 RPS Burst Rate Limit",
        "Built-in Paperplane Email & Mobile OTP routing ($0 verify fee)",
        "Priority Support (< 24h SLA)",
        "Pay-as-you-go Overages",
      ],
      button: { text: "Get Started with Pro", url: "/login" },
      cardStyle: "highlighted",
      badge: "Most Popular",
    },
    {
      id: "premium",
      name: "Premium",
      description: "5x limits with 3-region high availability.",
      monthlyDisplayPrice: "$59",
      yearlyDisplayPrice: "$49",
      periodTextMonthly: "/month",
      periodTextYearly: "/month",
      subTextMonthly: "Billed monthly ($59/mo)",
      subTextYearly: "Billed annually ($49/mo • $588/yr)",
      features: [
        "Dedicated 3-Region Active-Active HA (US, EU, Asia)",
        "15 Million Edge Requests / mo",
        "5 Million Node.js Serverless Executions / mo",
        "20 GB Database Storage Included",
        "Multi-Engine Freedom: PostgreSQL, MongoDB, or MySQL",
        "2.5 GB Dedicated Valkey / Redis Cache",
        "100 GB BuckStream Storage (+3x free egress)",
        "1,000 CI/CD Builds / mo",
        "250 RPS Burst Rate Limit",
        "Paperplane OTP routing + custom BYOP provider support",
        "Expedited Priority Support (< 12h SLA)",
      ],
      button: { text: "Get Started with Premium", url: "/login" },
      cardStyle: "default",
      badge: "5X Pro",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "Isolated workspaces and dedicated SLAs.",
      monthlyDisplayPrice: "Custom",
      yearlyDisplayPrice: "Custom",
      periodTextMonthly: " pricing",
      periodTextYearly: " pricing",
      subTextMonthly: "Starts from $599/mo",
      subTextYearly: "Starts from $599/mo",
      features: [
        "Starts from $599 / month",
        "Per-tenant workspace (isolated DB to bucket folder)",
        "Air-gapped Paperplane / BYOP SMTP & SMPP v3.4 option",
        "Direct Slack Connect with engineering",
        "99.99% uptime SLA",
      ],
      button: {
        text: "Contact Sales",
        url: "mailto:support@arcopscloud.in?subject=ArcOps%20Enterprise%20Inquiry",
      },
      cardStyle: "default",
      badge: "B2B Multi-Tenant",
    },
  ],
};

const comparisonCategories = [
  {
    name: "Fullstack Hosting (Frontedge 2-Tier)",
    features: [
      { name: "Edge Requests / mo", free: "300K / mo", pro: "3 Million / mo", premium: "15 Million / mo", enterprise: "Unlimited / Custom" },
      { name: "Edge Request Overages", free: "Hard Capped", pro: "+$0.50 / 1M reqs", premium: "+$0.50 / 1M reqs", enterprise: "Volume Custom" },
      { name: "Serverless Executions / mo (Edge → Lambda)", free: "100K / mo", pro: "1 Million / mo", premium: "5 Million / mo", enterprise: "Custom Dedicated" },
      { name: "Serverless Execution Overages", free: "Hard Capped", pro: "+$2.50 / 1M calls", premium: "+$2.50 / 1M calls", enterprise: "Volume Custom" },
      { name: "CI/CD Monthly Builds", free: "50 builds / mo", pro: "300 builds / mo", premium: "1,000 builds / mo", enterprise: "Unlimited Dedicated" },
      { name: "Global Edge Network", free: "Cloudflare Anycast", free_note: "", pro: "Cloudflare Anycast + Custom SSL", premium: "3-Region HA Anycast Edge", enterprise: "Dedicated Edge Mesh" },
    ],
  },
  {
    name: "Database & Multi-Region",
    features: [
      { name: "Global Active-Active HA", free: "Single Region", pro: "Single Region (Auto-Failover)", premium: "3-Region (US, EU, Asia)", enterprise: "Custom Multi-Region Mesh" },
      { name: "Database Storage (PostgreSQL)", free: "600 MB", pro: "4 GB", premium: "20 GB", enterprise: "Custom Dedicated" },
      { name: "Database Engine Freedom", free: "PostgreSQL only", pro: "PostgreSQL only", premium: "Postgres, MongoDB, or MySQL Included", enterprise: "All Engines Included" },
    ],
  },
  {
    name: "Storage & Network Performance",
    features: [
      { name: "BuckStream Storage", free: "1 GB", pro: "15 GB", premium: "100 GB", enterprise: "Unlimited / Custom" },
      { name: "BuckStream Egress Bandwidth", free: "3 GB (3x free)", pro: "45 GB (3x free)", premium: "300 GB (3x free)", enterprise: "Custom / 3x+" },
      { name: "Valkey / Redis Cache Storage", free: "100 MB", pro: "500 MB", premium: "2.5 GB", enterprise: "Custom In-Memory" },
      { name: "API Burst Rate Limit", free: "20 RPS", pro: "50 RPS", premium: "250 RPS", enterprise: "500+ RPS / Custom" },
    ],
  },
  {
    name: "OTP & Messaging (Paperplane)",
    features: [
      { name: "Built-in Email & Mobile OTP Router", free: "Paperplane Starter", pro: "Paperplane Included", premium: "Paperplane + BYOP", enterprise: "Dedicated / Air-Gapped" },
      { name: "OTP Verification Fee", free: "$0.00 Free", pro: "$0.00 Free", premium: "$0.00 Free", enterprise: "$0.00 Free" },
      { name: "Custom Provider (BYOP) Routing", free: "Console /settings", pro: "Console /settings", premium: "Console /settings", enterprise: "Custom URL / SMPP" },
    ],
  },
  {
    name: "Security & Support SLAs",
    features: [
      { name: "SSL & Custom Domains", free: true, pro: true, premium: true, enterprise: true },
      { name: "High Availability SLA", free: "99.9%", pro: "99.95%", premium: "99.99% (3-Region)", enterprise: "99.99% SLA" },
      { name: "VPC Peering & Dedicated IPs", free: false, pro: false, premium: false, enterprise: true },
      { name: "HIPAA & SOC-2 Ready (Signed BAA)", free: false, pro: false, premium: false, enterprise: true },
      { name: "Support Level & SLA", free: "Standard (< 36h)", pro: "Priority (< 24h)", premium: "Expedited (< 12h)", enterprise: "24/7 Slack Connect (< 1h)" },
    ],
  },
];

const overageItems = [
  { resource: "Edge Requests", included: "3M (Pro) / 15M (Prem)", rate: "+$0.50 / extra 1 Million requests" },
  { resource: "Node.js Serverless Executions", included: "1M (Pro) / 5M (Prem)", rate: "+$2.50 / extra 1 Million calls" },
  { resource: "Database Storage", included: "4GB (Pro) / 20GB (Prem)", rate: "+$1.00 / extra 5 GB" },
  { resource: "BuckStream Storage", included: "15GB (Pro) / 100GB (Prem)", rate: "+$0.50 / extra 20 GB (+3x free egress)" },
  { resource: "BuckStream Egress Bandwidth", included: "3x Stored Volume Free", rate: "+$0.015 / extra 1 GB (after 3x storage)" },
  { resource: "Redis Cache Storage", included: "500MB (Pro) / 2.5GB (Prem)", rate: "+$4.00 / extra 1 GB" },
  { resource: "API Rate Limit Burst", included: "50 RPS (Pro) / 250 RPS (Prem)", rate: "+$0.50 / extra 15 RPS" },
];

const addons = [
  {
    id: "addon_database",
    icon: Database,
    engines: [BiLogoPostgresql, SiMongodb, SiMysql],
    title: "Multi-Engine Database Pass",
    desc: "Deploy dedicated MongoDB 8.0, MySQL 8.4, or PostgreSQL 18 with automatic daily backups.",
    price: "$10",
    monthlyPrice: "$10 / month",
    yearlyPrice: "$120 / year",
    perks: ["Hybrid DB mode (PG + Mongo)", "Zero connection throttling"],
    cta: "Add Database Pass",
    planName: "Multi-Engine Database & Hybrid Pass",
  },
  {
    id: "addon_hosting",
    icon: Server,
    engines: [SiNodedotjs, SiPython, SiDocker],
    title: "Serverless Container Grid",
    desc: "Run AI agents, long-running backend services, and background workers with zero hassle.",
    price: "$15",
    monthlyPrice: "$15 / month",
    yearlyPrice: "$180 / year",
    perks: ["Run persistent AI agents & long-term backends", "Zero-hassle dedicated container isolation"],
    cta: "Add Container Grid",
    planName: "Serverless Container Grid Pass",
  },
  {
    id: "addon_cache",
    icon: Zap,
    engines: [SiRedis],
    title: "High-RPS Burst & Valkey Cache",
    desc: "Upgrade API rate limits up to 200+ RPS burst throughput with 1GB dedicated Valkey 8 cache.",
    price: "$10",
    monthlyPrice: "$10 / month",
    yearlyPrice: "$120 / year",
    perks: ["+150 RPS rate limit burst", "1GB dedicated Valkey cache"],
    cta: "Add Speed Pass",
    planName: "High-RPS Burst & Valkey Cache Pass",
  },
];

function RollingValue({ amount, currency = "USD" }: { amount: number; currency?: "INR" | "USD" }) {
  const reduceMotion = useReducedMotion();
  const [previous, setPrevious] = useState(amount);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (amount !== previous) {
      setDirection(amount > previous ? 1 : -1);
      setPrevious(amount);
    }
  }, [amount, previous]);

  const offset = reduceMotion ? 0 : direction;
  const formatted =
    currency === "INR"
      ? `₹${(amount * 100).toLocaleString("en-IN")}`
      : `$${amount.toLocaleString("en-US")}`;

  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false} custom={offset}>
        <motion.span
          key={`${currency}-${amount}`}
          custom={offset}
          variants={{
            enter: (dir: number) => ({
              y: dir * 18,
              opacity: 0,
              filter: dir ? "blur(3px)" : "blur(0px)",
            }),
            center: { y: 0, opacity: 1, filter: "blur(0px)" },
            exit: (dir: number) => ({
              y: dir * -18,
              opacity: 0,
              filter: dir ? "blur(3px)" : "blur(0px)",
            }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {formatted}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function DottedRule({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={cn("block h-0.5 w-full overflow-visible", className)} fill="none">
      <line
        x1="0.75"
        x2="100%"
        y1="1.25"
        y2="1.25"
        stroke="currentColor"
        strokeDasharray="0.01 6"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

const parseNumericPrice = (priceStr: string): number | null => {
  const match = priceStr.replace(/[^0-9]/g, "");
  return match ? parseInt(match, 10) : null;
};

const getFeatureIcon = (feature: string) => {
  const f = feature.toLowerCase();
  const iconClass =
    "size-[18px] shrink-0 mt-0.5 text-[#6D6580] transition-colors duration-200 group-hover/row:text-[#B99DF7]";

  if (f.includes("database") || f.includes("postgres")) return <Database className={iconClass} />;
  if (f.includes("frontend") || f.includes("edge") || f.includes("ha") || f.includes("3-region")) return <Globe className={iconClass} />;
  if (f.includes("serverless") || f.includes("execution") || f.includes("compute")) return <Cpu className={iconClass} />;
  if (f.includes("buckstream") || f.includes("storage") || f.includes("s3")) return <HardDrive className={iconClass} />;
  if (f.includes("paperplane") || f.includes("otp") || f.includes("smpp")) return <Send className={iconClass} />;
  if (f.includes("cache") || f.includes("redis") || f.includes("valkey")) return <Zap className={iconClass} />;
  if (f.includes("build") || f.includes("ci/cd")) return <GitBranch className={iconClass} />;
  if (f.includes("rate limit") || f.includes("rps")) return <Activity className={iconClass} />;
  if (f.includes("overage")) return <Sliders className={iconClass} />;
  if (f.includes("engine") || f.includes("freedom")) return <Boxes className={iconClass} />;
  if (f.includes("single-tenant") || f.includes("hardware") || f.includes("vpc")) return <Server className={iconClass} />;
  if (f.includes("byoc") || f.includes("cloud")) return <Cloud className={iconClass} />;
  if (f.includes("hipaa") || f.includes("soc-2")) return <ShieldCheck className={iconClass} />;
  if (f.includes("slack") || f.includes("support")) return <MessageSquare className={iconClass} />;
  if (f.includes("sla")) return <CheckCircle2 className={iconClass} />;

  return <Check className={iconClass} />;
};

const renderFeatureText = (text: string) => {
  const match = text.match(
    /^([\d.,]+(?:\s*[A-Za-z/]+)?|Dedicated(?:\s+[^\s]+)?|Multi-Engine:?|Self-Hosted(?:\s+[^\s]+)?|HIPAA\s*&\s*SOC-2(?:\s+[^\s]+)?|Pay-as-you-go|Standard(?:\s+Support)?|Priority(?:\s+Support)?|Expedited(?:\s+[^\s]+)?)\s*(.*)$/i
  );
  if (match) {
    return (
      <span>
        <strong className="font-medium text-zinc-200">{match[1]}</strong>{" "}
        <span className="text-zinc-400">{match[2]}</span>
      </span>
    );
  }
  return <span className="text-zinc-400">{text}</span>;
};

const Pricing = (props: PricingProps) => {
  const { heading, description, plans, className } = {
    ...defaultProps,
    ...props,
  };

  const [isYearly, setIsYearly] = useState(true);
  const [currency, setCurrency] = useState<"INR" | "USD">("USD");
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") {
        setCurrency("INR");
      }
    } catch { }

    try {
      const saved = localStorage.getItem("arcauth_user") || localStorage.getItem("authx_user");
      if (saved) setCurrentUser(JSON.parse(saved));
    } catch { }

    const token = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
    if (token) {
      fetch(`${GATEWAY_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((user) => {
          if (user) {
            localStorage.setItem("arcauth_user", JSON.stringify(user));
            setCurrentUser(user);
          }
        })
        .catch(() => { });
    }
  }, []);

  const [activeCheckoutPlan, setActiveCheckoutPlan] = useState<string | null>(null);
  const [cardCouponInput, setCardCouponInput] = useState("");
  const [cardCoupon, setCardCoupon] = useState<CouponResult | null>(null);
  const [cardCouponLoading, setCardCouponLoading] = useState(false);
  const [cardCouponError, setCardCouponError] = useState("");
  const [payLoading, setPayLoading] = useState(false);

  const getPlanPriceINR = (planId: string, yearly: boolean) => {
    if (planId === "launch_3m") return 1900;
    if (planId === "pro") return yearly ? 22800 : 2400;
    if (planId === "premium") return yearly ? 58800 : 5900;
    if (planId === "addon_database") return 1000;
    if (planId === "addon_hosting") return 1500;
    if (planId === "addon_cache") return 1000;
    return 0;
  };

  const getDisplayPayAmount = (planId: string) => {
    const baseINR = getPlanPriceINR(planId, isYearly);
    const finalINR =
      cardCoupon && cardCoupon.discount_percent && planId !== "launch_3m"
        ? Math.round(baseINR * (1 - cardCoupon.discount_percent / 100))
        : baseINR;

    if (currency === "INR") {
      return `₹${finalINR.toLocaleString("en-IN")}`;
    }
    const usd = finalINR / 100;
    return Number.isInteger(usd)
      ? `$${usd.toLocaleString("en-US")}`
      : `$${usd.toFixed(2)}`;
  };

  const handleApplyCouponInCard = async (planId: string) => {
    if (!cardCouponInput.trim()) return;
    const token = getAuthToken();
    if (!token) {
      setCardCouponError("Please log in first to apply promo codes.");
      return;
    }
    setCardCouponLoading(true);
    setCardCouponError("");
    const planKey = planId === "launch_3m" ? "launch_3m" : `${planId}_${isYearly ? "yearly" : "monthly"}`;
    const res = await applyCouponApi(planKey, cardCouponInput.trim().toUpperCase());
    setCardCouponLoading(false);
    if (!res.valid) {
      setCardCouponError(res.error || "Invalid promo code");
    } else {
      if (res.instant_upgrade) {
        try {
          const meRes = await fetch(`${GATEWAY_URL}/api/auth/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (meRes.ok) {
            const freshUser = await meRes.json();
            localStorage.setItem("arcauth_user", JSON.stringify(freshUser));
          }
        } catch {}
        window.location.href = "/dashboard?payment=success";
        return;
      }
      setCardCoupon(res);
      setCardCouponInput("");
    }
  };

  const handlePayInCard = async (planId: string) => {
    const token = getAuthToken();
    if (!token) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }
    setPayLoading(true);
    setCardCouponError("");
    const isLaunch = planId === "launch_3m";
    const planKey = isLaunch ? "launch_3m" : `${planId}_${isYearly ? "yearly" : "monthly"}`;
    const planName = isLaunch
      ? "Pro Plan (3 Months • Zero AutoPay)"
      : `${planId.toUpperCase()} Plan (${isYearly ? "Yearly" : "Monthly"})`;

    try {
      await executeRazorpayCheckout({
        planKey,
        planName,
        couponCode: isLaunch ? undefined : cardCoupon?.code,
        onSuccess: () => {
          window.location.href = "/dashboard?payment=success";
        },
        onError: (err) => {
          setCardCouponError(err);
          setPayLoading(false);
        },
        onDismiss: () => {
          setPayLoading(false);
        },
      });
    } catch (err: any) {
      setCardCouponError(err.message || "Failed to initialize payment");
      setPayLoading(false);
    }
  };

  const displayedPlans = plans ?? [];
  const primaryPlans = displayedPlans.filter((p) => p.id !== "enterprise");
  const enterprisePlan = displayedPlans.find((p) => p.id === "enterprise") || defaultProps.plans![3];

  const renderCellValue = (val: string | boolean) => {
    if (typeof val === "boolean") {
      return val ? (
        <Check className="size-4 text-[#D4D4D4] mx-auto" />
      ) : (
        <Minus className="size-3.5 text-[#3F3F3F] mx-auto" />
      );
    }
    return <span className="text-[#D4D4D4] font-mono text-xs">{val}</span>;
  };

  // Renders the CTA area for a plan card with live auth status and BillingModal integration
  const renderPlanCTA = (plan: PricingPlan) => {
    const userTier = currentUser?.plan_tier ?? -1;

    if (plan.id === "enterprise") {
      if (userTier >= 3) {
        return (
          <div className="w-full sm:w-auto px-7 h-11 flex items-center justify-center gap-2 border border-[#2A2A2A] bg-[#161616] rounded-lg text-[#D4D4D4] font-medium text-sm">
            Current plan <Check className="size-4 text-[#A3A3A3]" />
          </div>
        );
      }
      const enterpriseUrl =
        plan.button.url ||
        "mailto:support@arcopscloud.in?subject=ArcOps%20Enterprise%20%26%20Custom%20Cloud%20Inquiry";
      return (
        <a href={enterpriseUrl} className="w-full sm:w-auto block no-underline">
          <Button className="w-full sm:w-auto px-7 bg-white hover:bg-zinc-200 text-black font-semibold text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5">
            {plan.button.text || "Contact Sales"}
          </Button>
        </a>
      );
    }

    if (plan.id === "free") {
      if (!currentUser) {
        return (
          <a href="/login?redirect=/pricing" className="w-full block no-underline">
            <Button className="w-full bg-[#0A0A0A] hover:bg-zinc-800 text-white border border-[#262626] font-medium text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5">
              Get Started Free
            </Button>
          </a>
        );
      }
      if (userTier === 0) {
        return (
          <div className="w-full h-11 flex items-center justify-center gap-2 border border-[#2A2A2A] bg-[#161616] rounded-lg text-[#D4D4D4] font-medium text-sm">
            Current plan <Check className="size-4 text-[#A3A3A3]" />
          </div>
        );
      }
      return (
        <div
          aria-disabled="true"
          className="w-full h-11 flex items-center justify-center border border-[#262626] bg-[#0A0A0A]/60 rounded-lg text-zinc-500 font-medium text-sm select-none"
        >
          Included in Higher Tier
        </div>
      );
    }

    if (plan.id === "pro") {
      if (userTier === 1) {
        return (
          <div className="w-full h-11 flex items-center justify-center gap-2 border border-[#2A2A2A] bg-[#161616] rounded-lg text-[#D4D4D4] font-medium text-sm">
            Current plan <Check className="size-4 text-[#A3A3A3]" />
          </div>
        );
      }
      if (userTier >= 2) {
        return (
          <div
            aria-disabled="true"
            className="w-full h-11 flex items-center justify-center border border-[#262626] bg-[#0A0A0A]/60 rounded-lg text-zinc-500 font-medium text-sm select-none"
          >
            {userTier >= 3 ? "Included in Enterprise" : "Included in Higher Tier"}
          </div>
        );
      }

      // If in Launch Pass mode on Pro card
      if (activeCheckoutPlan === "launch_3m") {
        return (
          <div className="space-y-2 w-full">
            <Button
              onClick={() => handlePayInCard("launch_3m")}
              disabled={payLoading}
              className="w-full bg-[#7950EE] hover:bg-[#6940DE] text-white font-semibold text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              {payLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Pay {currency === "INR" ? "₹1,900" : "$19"} (3 Months • Zero AutoPay)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </Button>

            <button
              onClick={() => {
                setActiveCheckoutPlan(null);
                setCardCoupon(null);
                setCardCouponError("");
              }}
              className="w-full text-center text-[11px] text-zinc-400 hover:text-zinc-200 cursor-pointer py-0.5"
            >
              Cancel
            </button>
          </div>
        );
      }

      // If in Pro in-card checkout mode
      if (activeCheckoutPlan === "pro") {
        return (
          <div className="space-y-2.5 w-full">
            {/* Promo Code Pill directly in card */}
            {cardCoupon ? (
              <div className="flex items-center justify-between px-3.5 py-1.5 rounded-lg bg-[#161616] border border-[#2E2E2E] text-[#F5F5F5] text-xs font-mono">
                <span className="flex items-center gap-1.5 truncate">
                  <Check className="size-3.5 text-[#10B981] shrink-0" />
                  <strong>{cardCoupon.code}</strong> applied ({cardCoupon.discount_percent}% OFF)
                </span>
                <button
                  onClick={() => setCardCoupon(null)}
                  className="text-[#A3A3A3] hover:text-white ml-1.5 cursor-pointer p-0.5"
                  title="Remove promo code"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              <div className="relative flex items-center bg-[#000000] border border-[#2A2A2A] rounded-lg p-1 pl-3 text-xs focus-within:border-[#525252] transition-colors">
                <Tag className="w-3.5 h-3.5 text-zinc-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Promo code"
                  value={cardCouponInput}
                  onChange={(e) => {
                    setCardCouponInput(e.target.value.toUpperCase());
                    setCardCouponError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleApplyCouponInCard("pro")}
                  className="bg-transparent text-white placeholder-zinc-500 outline-none w-full font-mono uppercase text-xs"
                />
                <button
                  onClick={() => handleApplyCouponInCard("pro")}
                  disabled={cardCouponLoading}
                  className="px-3 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium cursor-pointer transition-colors shrink-0 disabled:opacity-60"
                >
                  {cardCouponLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Apply"}
                </button>
              </div>
            )}

            {cardCouponError && (
              <p className="text-[11px] text-rose-400 text-center font-medium leading-tight">
                {cardCouponError}
              </p>
            )}

            <Button
              onClick={() => handlePayInCard("pro")}
              disabled={payLoading}
              className="w-full bg-[#7950EE] hover:bg-[#6940DE] text-white font-semibold text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              {payLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Pay {getDisplayPayAmount("pro")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </Button>

            <button
              onClick={() => {
                setActiveCheckoutPlan(null);
                setCardCoupon(null);
                setCardCouponError("");
              }}
              className="w-full text-center text-[11px] text-zinc-500 hover:text-zinc-300 cursor-pointer py-0.5"
            >
              Cancel
            </button>
          </div>
        );
      }

      // Default Pro state
      if (!currentUser) {
        return (
          <div className="space-y-2 w-full">
            <a href="/login?redirect=/pricing" className="w-full block no-underline">
              <Button className="w-full bg-[#7950EE] hover:bg-[#6940DE] text-white font-semibold text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5">
                Get Started with Pro
              </Button>
            </a>
            <button
              onClick={() => {
                setActiveCheckoutPlan("launch_3m");
                setCardCoupon(null);
                setCardCouponError("");
              }}
              className="w-full text-center text-xs text-[#A3A3A3] hover:text-[#F5F5F5] font-medium py-1 cursor-pointer transition-colors flex items-center justify-center gap-1 group"
            >
              <span>Or get 3 Months for {currency === "INR" ? "₹1,900" : "$19"} (one-time)</span>
              <ChevronRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        );
      }

      return (
        <div className="space-y-2 w-full">
          <Button
            onClick={() => {
              setActiveCheckoutPlan("pro");
              setCardCoupon(null);
              setCardCouponError("");
            }}
            className="w-full bg-[#7950EE] hover:bg-[#6940DE] text-white font-semibold text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            Upgrade to Pro
          </Button>
          <button
            onClick={() => {
              setActiveCheckoutPlan("launch_3m");
              setCardCoupon(null);
              setCardCouponError("");
            }}
            className="w-full text-center text-xs text-[#A3A3A3] hover:text-[#F5F5F5] font-medium py-1 cursor-pointer transition-colors flex items-center justify-center gap-1 group"
          >
            <span>Or get 3 Months for {currency === "INR" ? "₹1,900" : "$19"} (one-time)</span>
            <ChevronRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      );
    }

    if (plan.id === "premium") {
      if (userTier === 2) {
        return (
          <div className="w-full h-11 flex items-center justify-center gap-2 border border-[#2A2A2A] bg-[#161616] rounded-lg text-[#D4D4D4] font-medium text-sm">
            Current plan <Check className="size-4 text-[#A3A3A3]" />
          </div>
        );
      }
      if (userTier >= 3) {
        return (
          <div
            aria-disabled="true"
            className="w-full h-11 flex items-center justify-center border border-[#262626] bg-[#0A0A0A]/60 rounded-lg text-zinc-500 font-medium text-sm select-none"
          >
            Included in Enterprise
          </div>
        );
      }

      // If in Premium in-card checkout mode
      if (activeCheckoutPlan === "premium") {
        return (
          <div className="space-y-2.5 w-full">
            {/* Promo Code Pill directly in card */}
            {cardCoupon ? (
              <div className="flex items-center justify-between px-3.5 py-1.5 rounded-lg bg-[#161616] border border-[#2E2E2E] text-[#F5F5F5] text-xs font-mono">
                <span className="flex items-center gap-1.5 truncate">
                  <Check className="size-3.5 text-[#10B981] shrink-0" />
                  <strong>{cardCoupon.code}</strong> applied ({cardCoupon.discount_percent}% OFF)
                </span>
                <button
                  onClick={() => setCardCoupon(null)}
                  className="text-[#A3A3A3] hover:text-white ml-1.5 cursor-pointer p-0.5"
                  title="Remove promo code"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              <div className="relative flex items-center bg-[#000000] border border-[#2A2A2A] rounded-lg p-1 pl-3 text-xs focus-within:border-[#525252] transition-colors">
                <Tag className="w-3.5 h-3.5 text-zinc-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Promo code"
                  value={cardCouponInput}
                  onChange={(e) => {
                    setCardCouponInput(e.target.value.toUpperCase());
                    setCardCouponError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleApplyCouponInCard("premium")}
                  className="bg-transparent text-white placeholder-zinc-500 outline-none w-full font-mono uppercase text-xs"
                />
                <button
                  onClick={() => handleApplyCouponInCard("premium")}
                  disabled={cardCouponLoading}
                  className="px-3 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium cursor-pointer transition-colors shrink-0 disabled:opacity-60"
                >
                  {cardCouponLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Apply"}
                </button>
              </div>
            )}

            {cardCouponError && (
              <p className="text-[11px] text-rose-400 text-center font-medium leading-tight">
                {cardCouponError}
              </p>
            )}

            <Button
              onClick={() => handlePayInCard("premium")}
              disabled={payLoading}
              className="w-full bg-[#7950EE] hover:bg-[#6940DE] text-white font-semibold text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              {payLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Pay {getDisplayPayAmount("premium")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </Button>

            <button
              onClick={() => {
                setActiveCheckoutPlan(null);
                setCardCoupon(null);
                setCardCouponError("");
              }}
              className="w-full text-center text-[11px] text-zinc-500 hover:text-zinc-300 cursor-pointer py-0.5"
            >
              Cancel
            </button>
          </div>
        );
      }

      // Default Premium state
      if (!currentUser) {
        return (
          <a href="/login?redirect=/pricing" className="w-full block no-underline">
            <Button className="w-full bg-[#0A0A0A] hover:bg-zinc-800 text-white border border-[#262626] font-medium text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5">
              Get Started with Premium
            </Button>
          </a>
        );
      }

      return (
        <Button
          onClick={() => {
            setActiveCheckoutPlan("premium");
            setCardCoupon(null);
            setCardCouponError("");
          }}
          className="w-full bg-[#0A0A0A] hover:bg-zinc-800 text-white border border-[#262626] font-medium text-sm h-11 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          Upgrade to Premium
        </Button>
      );
    }

    return null;
  };

  return (
    <section className={cn("relative pt-24 sm:pt-28 pb-20 sm:pb-24 bg-[#000000] text-[#F4F2F8] min-h-screen overflow-hidden", className)}>
      <div className="container mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Clean Minimal Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.036em] leading-[1.08] text-[#F4F2F8]">
            {heading}
          </h1>
          <p className="text-[#9B93AD] text-[15px] sm:text-base max-w-[54ch] mx-auto leading-[1.65]">
            {description}
          </p>
        </div>

        <div className="flex flex-col items-center">
          {/* Quiet Launch Pass Option (hidden for existing Pro / Premium users) */}
          {(!currentUser || (currentUser.plan_tier !== undefined && currentUser.plan_tier < 1)) && (
            <button
              onClick={() => {
                setActiveCheckoutPlan("launch_3m");
                setCardCoupon(null);
                setCardCouponError("");
              }}
              className="group mb-7 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#08070B] border border-[#221D2D] hover:border-[#4C3C70] hover:bg-[#0E0B16] text-xs text-[#D1CBE0] hover:text-[#F4F2F8] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="inline-block size-1.5 rounded-full bg-gradient-to-r from-[#B99DF7] to-[#D884B8]"
              />
              <span>3 months of Pro for {currency === "INR" ? "₹1,900" : "$19"} · One-time, no AutoPay</span>
              <ChevronRight className="size-3.5 text-[#7A728B] group-hover:text-[#DCD0FC] group-hover:translate-x-0.5 transition-all duration-200 ease-out" />
            </button>
          )}

          {/* Controls: Billing & Currency Switches */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12 w-full max-w-2xl">
            <div className="relative inline-flex items-center p-1 rounded-lg bg-[#050408] border border-[#221D2D] text-xs shrink-0">
              <button
                onClick={() => setIsYearly(false)}
                className={cn(
                  "px-4 py-2 font-medium rounded-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none",
                  !isYearly
                    ? "bg-[#1A1526] text-[#F4F2F8]"
                    : "text-[#7A728B] hover:text-[#D1CBE0] hover:bg-[#100D18] bg-transparent"
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 font-medium rounded-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none",
                  isYearly
                    ? "bg-[#1A1526] text-[#F4F2F8]"
                    : "text-[#7A728B] hover:text-[#D1CBE0] hover:bg-[#100D18] bg-transparent"
                )}
              >
                <span>Yearly</span>
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-[#141020] text-[#DCD0FC] border border-[#342B47]">
                  -20%
                </span>
              </button>
            </div>

            <div className="relative inline-flex items-center p-1 rounded-lg bg-[#050408] border border-[#221D2D] text-xs font-mono shrink-0">
              <button
                onClick={() => setCurrency("INR")}
                className={cn(
                  "px-3.5 py-2 font-medium rounded-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none",
                  currency === "INR"
                    ? "bg-[#1A1526] text-[#F4F2F8]"
                    : "text-[#7A728B] hover:text-[#D1CBE0] hover:bg-[#100D18] bg-transparent"
                )}
              >
                INR (₹)
              </button>
              <button
                onClick={() => setCurrency("USD")}
                className={cn(
                  "px-3.5 py-2 font-medium rounded-md transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none",
                  currency === "USD"
                    ? "bg-[#1A1526] text-[#F4F2F8]"
                    : "text-[#7A728B] hover:text-[#D1CBE0] hover:bg-[#100D18] bg-transparent"
                )}
              >
                USD ($)
              </button>
            </div>
          </div>

          {/* Top 3 Tiers Grid — Clean Single-Layer Cards with Subtle Hover */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full items-stretch">
            {primaryPlans.map((plan) => {
              const numPrice = isYearly ? parseNumericPrice(plan.yearlyDisplayPrice) : parseNumericPrice(plan.monthlyDisplayPrice);
              const isHighlighted = plan.cardStyle === "highlighted" || plan.id === "pro";
              const featuresLabel =
                plan.id === "free"
                  ? "Hobby includes"
                  : plan.id === "pro"
                    ? "Everything in Hobby, plus"
                    : "Everything in Pro, plus";

              const billingSubtext =
                plan.id === "free"
                  ? "Free forever, hard capped"
                  : plan.id === "pro"
                    ? isYearly
                      ? currency === "INR"
                        ? "Billed annually (₹1,900/mo · ₹22,800/yr)"
                        : "Billed annually ($19/mo · $228/yr)"
                      : currency === "INR"
                        ? "Billed monthly (₹2,400/mo)"
                        : "Billed monthly ($24/mo)"
                    : plan.id === "premium"
                      ? isYearly
                        ? currency === "INR"
                          ? "Billed annually (₹4,900/mo · ₹58,800/yr)"
                          : "Billed annually ($49/mo · $588/yr)"
                        : currency === "INR"
                          ? "Billed monthly (₹5,900/mo)"
                          : "Billed monthly ($59/mo)"
                      : isYearly
                        ? plan.subTextYearly
                        : plan.subTextMonthly;

              return (
                <div
                  key={plan.id}
                  className={cn(
                    "group/card relative flex flex-col justify-between rounded-xl p-6 sm:p-7 transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-0.5",
                    isHighlighted
                      ? "bg-[#09080E] border border-[#3B3152] hover:border-[#7950EE]/70 hover:bg-[#0D0A14] hover:shadow-[0_14px_34px_-22px_rgba(121,80,238,0.5)]"
                      : "bg-[#000000] border border-[#221D2D] hover:border-[#3B3152] hover:bg-[#08070C]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h2 className="text-xl font-medium tracking-[-0.02em] text-[#F4F2F8] transition-colors duration-200 group-hover/card:text-white">
                        {plan.name}
                      </h2>
                      {plan.badge && (
                        <span
                          className={cn(
                            "text-[11px] font-medium px-2 py-0.5 rounded-md border transition-colors duration-200",
                            isHighlighted
                              ? "border-[#4A3B6E] bg-[#161124] text-[#DCD0FC] group-hover/card:border-[#7950EE]/60"
                              : "border-[#241F30] bg-[#110E18] text-[#B9B1C9] group-hover/card:border-[#3B3152] group-hover/card:text-[#F4F2F8]"
                          )}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-[#9B93AD] leading-relaxed min-h-[42px] mb-6">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-1.5 tabular-nums">
                        <span className="text-4xl sm:text-[44px] font-medium tracking-[-0.03em] text-[#F4F2F8] leading-none">
                          {numPrice !== null ? (
                            <RollingValue amount={numPrice} currency={currency} />
                          ) : (
                            isYearly ? plan.yearlyDisplayPrice : plan.monthlyDisplayPrice
                          )}
                        </span>
                        <span className="text-xs text-[#7A728B]">
                          / month
                        </span>
                      </div>
                      {billingSubtext && (
                        <div className="mt-2 text-xs text-[#7A728B]">
                          {billingSubtext}
                        </div>
                      )}
                    </div>

                    <div className="mb-7">
                      {renderPlanCTA(plan)}
                    </div>

                    <div className="pt-6 border-t border-[#1C1826] transition-colors duration-200 group-hover/card:border-[#262033]">
                      <div className="text-xs font-medium text-[#7A728B] mb-4">
                        {featuresLabel}
                      </div>

                      <ul className="space-y-3 text-sm">
                        {plan.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="group/row flex items-start gap-2.5 transition-colors duration-150"
                          >
                            {getFeatureIcon(feature)}
                            <span className="leading-snug text-[#D1CBE0] transition-colors duration-150 group-hover/row:text-[#F4F2F8]">
                              {renderFeatureText(feature)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full-Width Enterprise Row — Clean Single-Layer Card */}
          {enterprisePlan && (
            <div className="group/card w-full mt-5 rounded-xl bg-[#000000] border border-[#221D2D] hover:border-[#3B3152] hover:bg-[#08070C] transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-0.5 p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#F4F2F8] transition-colors duration-200 group-hover/card:text-white">
                      {enterprisePlan.name}
                    </h2>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-[#241F30] bg-[#110E18] text-[#B9B1C9] transition-colors duration-200 group-hover/card:border-[#3B3152] group-hover/card:text-[#DCD0FC]">
                      {enterprisePlan.badge || "Custom"}
                    </span>
                  </div>
                  <p className="text-sm text-[#9B93AD] leading-relaxed max-w-[44ch]">
                    {enterprisePlan.description}
                  </p>
                  <div className="pt-1">
                    {renderPlanCTA(enterprisePlan)}
                  </div>
                </div>

                <div className="lg:col-span-7 lg:pl-6 lg:border-l lg:border-[#1C1826] transition-colors duration-200 group-hover/card:border-[#2A233A]">
                  <div className="text-xs font-medium text-[#7A728B] mb-4">
                    Enterprise capabilities &amp; SLAs
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                    {enterprisePlan.features.map((feat, idx) => (
                      <li key={idx} className="group/row flex items-start gap-2.5">
                        {getFeatureIcon(feat)}
                        <span className="leading-snug text-[#D1CBE0] transition-colors duration-150 group-hover/row:text-[#F4F2F8]">
                          {renderFeatureText(feat)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Pay-As-You-Go Overages (No Full-Width Section Line) */}
          <div className="w-full max-w-4xl mx-auto mt-24">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl font-medium text-[#F4F2F8] tracking-[-0.025em] flex items-center gap-2.5">
                  <Sliders className="size-4 text-[#9B93AD]" />
                  <span>Pay-as-you-go overages</span>
                </h2>
                <p className="text-sm text-[#9B93AD] mt-1.5 max-w-[58ch]">
                  2-tier fullstack scaling: Edge requests (+$0.50/1M) cover incoming routing, and Serverless executions (+$2.50/1M) apply when backend compute runs.
                </p>
              </div>
              <span className="text-xs text-[#7A728B]">
                Pro &amp; Premium plans
              </span>
            </div>

            <div className="rounded-xl bg-[#000000] border border-[#221D2D] divide-y divide-[#181421] overflow-hidden">
              {overageItems.map((item, index) => (
                <div
                  key={index}
                  className="group/overage py-4 px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 text-xs hover:bg-[#0B0911] transition-colors duration-200"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-medium text-sm text-[#F4F2F8] transition-colors duration-150 group-hover/overage:text-white">
                      {item.resource}
                    </span>
                    <span className="text-xs font-mono text-[#7A728B]">({item.included})</span>
                  </div>
                  <div className="font-mono text-xs text-[#D1CBE0] bg-[#100D18] border border-[#221D2D] group-hover/overage:border-[#3B3152] group-hover/overage:text-[#DCD0FC] px-3 py-1 rounded-md shrink-0 w-fit transition-colors duration-200">
                    {item.rate}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add-ons — Clean Single-Layer Cards (No Full-Width Section Line) */}
          <div className="w-full max-w-[1160px] mx-auto mt-24 text-left">
            <div className="mb-8">
              <h2 className="text-2xl font-medium text-[#F4F2F8] tracking-[-0.025em] flex items-center gap-2.5">
                <Boxes className="size-4 text-[#9B93AD]" />
                <span>Modular add-ons</span>
              </h2>
              <p className="text-sm text-[#9B93AD] mt-1.5">
                Add specialized database engines or worker runtimes independently.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
              {addons.map((addon) => {
                const Icon = addon.icon;
                return (
                  <div
                    key={addon.id}
                    className="group/addon flex flex-col justify-between rounded-xl p-6 bg-[#000000] border border-[#221D2D] hover:border-[#3B3152] hover:bg-[#08070C] transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex size-9 items-center justify-center bg-[#100D18] border border-[#241F30] text-[#B99DF7] group-hover/addon:border-[#4A3B6E] group-hover/addon:bg-[#171224] rounded-lg transition-colors duration-200">
                          <Icon className="size-4" />
                        </div>
                        <div className="flex items-center gap-1.5 bg-[#100D18] border border-[#221D2D] group-hover/addon:border-[#342B47] px-2.5 py-1 text-[10px] font-mono text-[#9B93AD] rounded-md transition-colors duration-200">
                          {addon.engines.map((Eng, i) => (
                            <Eng key={i} className="size-3 text-[#9B93AD] group-hover/addon:text-[#DCD0FC] transition-colors duration-200" />
                          ))}
                        </div>
                      </div>

                      <h3 className="text-lg font-medium text-[#F4F2F8] tracking-[-0.02em] mb-1.5">
                        {addon.title}
                      </h3>
                      <p className="text-sm text-[#9B93AD] leading-relaxed min-h-[42px] mb-5">
                        {addon.desc}
                      </p>

                      <div className="flex items-baseline gap-1.5 mb-5 tabular-nums">
                        <span className="text-3xl font-medium tracking-[-0.03em] text-[#F4F2F8]">
                          {(() => {
                            const addonUsd = parseNumericPrice(addon.price);
                            if (currency === "INR" && addonUsd !== null) {
                              return `₹${(addonUsd * 100).toLocaleString("en-IN")}`;
                            }
                            return addon.price;
                          })()}
                        </span>
                        <span className="text-xs text-[#7A728B]">/ month</span>
                      </div>

                      <ul className="space-y-2.5 text-sm pt-5 border-t border-[#1C1826] mb-6">
                        {addon.perks.map((perk, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <Check className="size-4 text-[#9B93AD] group-hover/addon:text-[#B99DF7] shrink-0 mt-0.5 transition-colors duration-200" />
                            <span className="text-[#D1CBE0] text-xs sm:text-sm leading-snug">{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      onClick={() => handlePayInCard(addon.id)}
                      disabled={payLoading}
                      className="group/btn w-full bg-[#100D18] hover:bg-[#191426] text-[#F4F2F8] border border-[#241F30] hover:border-[#4A3B6E] font-medium text-sm h-10 rounded-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      {payLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <span>{addon.cta}</span>
                          <ChevronRight className="size-4 text-[#7A728B] group-hover/btn:text-[#DCD0FC] group-hover/btn:translate-x-0.5 transition-all duration-200 ease-out" />
                        </>
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feature Comparison Table (No Full-Width Section Line) */}
          <div className="w-full max-w-[1160px] mt-20 flex flex-col items-center">
            <Button
              variant="outline"
              onClick={() => setShowComparison(!showComparison)}
              className="group px-6 h-10 rounded-lg border border-[#221D2D] bg-[#08070B] hover:bg-[#141020] hover:border-[#3B3152] text-[#D1CBE0] hover:text-[#F4F2F8] text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <span>{showComparison ? "Hide feature comparison" : "Compare all features"}</span>
              {showComparison ? (
                <ChevronUp className="size-4 text-[#9B93AD] group-hover:text-[#DCD0FC] transition-colors duration-200" />
              ) : (
                <ChevronDown className="size-4 text-[#9B93AD] group-hover:text-[#DCD0FC] transition-colors duration-200" />
              )}
            </Button>

            {showComparison && (
              <div className="w-full mt-8 rounded-xl border border-[#221D2D] bg-[#000000] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[760px]">
                    <thead>
                      <tr className="border-b border-[#221D2D] bg-[#08070B] text-xs text-[#9B93AD]">
                        <th className="py-3.5 px-6 font-medium w-[36%]">Feature</th>
                        <th className="py-3.5 px-4 text-center font-medium w-[16%]">Hobby</th>
                        <th className="py-3.5 px-4 text-center font-medium w-[16%] text-[#DCD0FC] bg-[#141020] border-x border-[#221D2D]">
                          Pro
                        </th>
                        <th className="py-3.5 px-4 text-center font-medium w-[16%]">Premium</th>
                        <th className="py-3.5 px-4 text-center font-medium w-[16%]">Enterprise</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#181421] text-xs">
                      {comparisonCategories.map((cat, catIdx) => (
                        <React.Fragment key={catIdx}>
                          <tr className="bg-[#08070B]">
                            <td
                              colSpan={5}
                              className="py-2.5 px-6 font-medium text-xs text-[#9B93AD]"
                            >
                              {cat.name}
                            </td>
                          </tr>
                          {cat.features.map((feat, featIdx) => (
                            <tr key={featIdx} className="hover:bg-[#0C0A12] transition-colors duration-150">
                              <td className="py-3.5 px-6 text-[#D1CBE0]">{feat.name}</td>
                              <td className="py-3.5 px-4 text-center">{renderCellValue(feat.free)}</td>
                              <td className="py-3.5 px-4 text-center bg-[#141020]/55 border-x border-[#221D2D] font-medium">
                                {renderCellValue(feat.pro)}
                              </td>
                              <td className="py-3.5 px-4 text-center">{renderCellValue(feat.premium)}</td>
                              <td className="py-3.5 px-4 text-center">{renderCellValue(feat.enterprise)}</td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Tiny Paperplane Pricing Redirect Line */}
          <div className="w-full max-w-[1160px] mx-auto mt-10 text-center">
            <a
              href="https://usepaperplane.tech/#pricing"
              target="_blank"
              rel="noopener noreferrer"
              className="group arc-link inline-flex items-center gap-1 text-xs text-[#9B93AD] hover:text-[#DCD0FC]"
            >
              <span>Paperplane pricing</span>
              <ArrowRight className="size-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Pricing, Pricing as Pricing2 };