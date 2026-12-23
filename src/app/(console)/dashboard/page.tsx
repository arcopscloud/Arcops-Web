"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  HardDrive,
  KeyRound,
  Table2,
  X,
  Zap,
} from "lucide-react";
import { ProtectedRoute } from "@/components/protected-route";
import { DashboardCard05 } from "@/components/dashboard/DashboardCard05";
import { DashboardCard11 } from "@/components/dashboard/DashboardCard11";
import { DashboardCard12 } from "@/components/dashboard/DashboardCard12";
import { DashboardCard07 } from "@/components/dashboard/DashboardCard07";
import { DashboardCard13 } from "@/components/dashboard/DashboardCard13";

interface StoredUser {
  name?: string;
  email?: string;
  plan_tier?: number;
}

const QUICK_ACTIONS = [
  {
    title: "Tables & SQL",
    description: "Browse schemas & query data",
    href: "/tables",
    Icon: Table2,
  },
  {
    title: "Frontedge Deploys",
    description: "Builds, repos & live logs",
    href: "/frontedge-console",
    Icon: Zap,
  },
  {
    title: "BuckStream Storage",
    description: "Private files & uploads",
    href: "/buckstream-console",
    Icon: HardDrive,
  },
  {
    title: "Settings & Keys",
    description: "API keys & OTP routing",
    href: "/settings",
    Icon: KeyRound,
  },
] as const;

function getPlanLabel(tier?: number): string {
  if (typeof tier === "number" && tier >= 3) return "Enterprise";
  if (tier === 2) return "Premium";
  if (tier === 1) return "Pro";
  return "Hobby";
}

export default function Dashboard() {
  const [dismissedPayment, setDismissedPayment] = useState(false);
  const [paymentFromUrl, setPaymentFromUrl] = useState(false);
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = requestAnimationFrame(() => {
      if (params.get("payment") === "success") {
        setPaymentFromUrl(true);
      }
      try {
        const raw =
          localStorage.getItem("arcauth_user") ||
          localStorage.getItem("authx_user");
        if (raw) setUser(JSON.parse(raw) as StoredUser);
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const showPaymentSuccess = paymentFromUrl && !dismissedPayment;
  const displayName =
    user?.name?.split(" ")[0] || user?.email?.split("@")[0] || null;
  const planLabel = getPlanLabel(user?.plan_tier);

  return (
    <ProtectedRoute>
      <div className="relative min-h-full bg-[#000000]">
        {/* Whisper-subtle obsidian-violet top wash; canvas stays true black */}
        <div
          aria-hidden="true"
          className="arc-hero-wash pointer-events-none absolute inset-x-0 top-0 h-[340px]"
        />

        <div className="relative px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto space-y-7">
          {showPaymentSuccess && (
            <div className="arc-reveal p-4 rounded-xl bg-[#0A0810] border border-[#3B3152] text-[#F4F2F8] text-sm flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-[#141020] border border-[#342B47] rounded-lg text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <strong className="text-[#F4F2F8] block font-semibold text-sm">
                    Payment Verified &amp; Plan Upgraded
                  </strong>
                  <span className="text-[#9B93AD] text-xs">
                    Your updated plan quotas and isolated endpoints are now active on your account.
                  </span>
                </div>
              </div>
              <button
                onClick={() => setDismissedPayment(true)}
                aria-label="Dismiss payment notification"
                className="text-[#7A728B] hover:text-[#F4F2F8] p-1 rounded transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Crafted Console Hero Header */}
          <header className="arc-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-6 border-b border-[#181421]">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#9B93AD]">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-gradient-to-r from-[#B99DF7] to-[#D884B8]"
                  />
                  <span>{displayName ? `Welcome back, ${displayName}` : "Workspace"}</span>
                </span>
                <span aria-hidden="true" className="text-[#3A3050]">
                  ·
                </span>
                <span className="px-2 py-0.5 rounded-md border border-[#342B47] bg-[#141020] text-[#DCD0FC] text-[10.5px] font-medium font-mono">
                  {planLabel}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[2.1rem] text-[#F4F2F8] font-semibold tracking-[-0.035em] leading-[1.1]">
                Console Overview
              </h1>
              <p className="text-sm text-[#9B93AD] leading-relaxed max-w-[58ch]">
                Real-time gateway telemetry, database connection quotas, Frontedge deployments, BuckStream storage, and scoped API keys.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/settings"
                className="group arc-btn-secondary inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-medium"
              >
                <KeyRound className="size-3.5 text-[#9B93AD] group-hover:text-[#B99DF7] transition-colors duration-200" />
                <span>API Keys</span>
              </Link>
              <Link
                href="/get-started"
                className="group arc-btn-primary inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-semibold"
              >
                <span>Get Started</span>
                <ArrowRight className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </Link>
            </div>
          </header>

          {/* Subtle Quick-Action Navigation Row */}
          <nav
            aria-label="Quick console actions"
            className="arc-reveal arc-reveal-delay-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {QUICK_ACTIONS.map(({ title, description, href, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-3 rounded-xl border border-[#221D2D] bg-[#07060A] hover:bg-[#0D0B14] hover:border-[#3B3152] px-4 py-3.5 transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-0.5"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#241F30] bg-[#100D18] text-[#9B93AD] group-hover:text-[#B99DF7] group-hover:border-[#4A3B6E] group-hover:bg-[#171224] transition-colors duration-200">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium text-[#F4F2F8] group-hover:text-white transition-colors truncate">
                    {title}
                  </span>
                  <span className="block text-[11px] text-[#7A728B] truncate mt-0.5">
                    {description}
                  </span>
                </span>
                <ArrowRight
                  className="size-3.5 shrink-0 text-[#4A4160] group-hover:text-[#DCD0FC] group-hover:translate-x-0.5 transition-all duration-200 ease-out"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          {/* Telemetry & Workspace Bento Grid */}
          <div className="arc-reveal arc-reveal-delay-2 grid grid-cols-12 gap-5">
            <DashboardCard05 />
            <DashboardCard11 />
            <DashboardCard12 />
            <DashboardCard07 />
            <DashboardCard13 />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
