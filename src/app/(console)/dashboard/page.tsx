"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, KeyRound, X } from "lucide-react";
import { ProtectedRoute } from "@/components/protected-route";
import { DashboardCard05 } from "@/components/dashboard/DashboardCard05";
import { DashboardCard11 } from "@/components/dashboard/DashboardCard11";
import { DashboardCard12 } from "@/components/dashboard/DashboardCard12";
import { DashboardCard07 } from "@/components/dashboard/DashboardCard07";
import { DashboardCard13 } from "@/components/dashboard/DashboardCard13";

export default function Dashboard() {
  const [dismissedPayment, setDismissedPayment] = useState(false);
  const [paymentFromUrl, setPaymentFromUrl] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("payment") === "success") {
      const id = requestAnimationFrame(() => setPaymentFromUrl(true));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const showPaymentSuccess = paymentFromUrl && !dismissedPayment;

  return (
    <ProtectedRoute>
      <div className="px-4 sm:px-6 lg:px-8 py-6 w-full max-w-9xl mx-auto space-y-6">
        {showPaymentSuccess && (
          <div className="p-4 rounded-xl bg-[#0A0A0A] border border-[#2E2E2E] text-[#F5F5F5] text-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-[#141414] border border-[#262626] rounded-lg text-emerald-400 shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </span>
              <div>
                <strong className="text-[#F5F5F5] block font-semibold text-sm">
                  Payment Verified &amp; Plan Upgraded
                </strong>
                <span className="text-[#A3A3A3] text-xs">
                  Your updated plan quotas and isolated endpoints are now active on your account.
                </span>
              </div>
            </div>
            <button
              onClick={() => setDismissedPayment(true)}
              className="text-[#737373] hover:text-[#F5F5F5] p-1 rounded transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 pb-4 border-b border-[#222222]">
          <div>
            <h1 className="text-xl md:text-2xl text-[#F5F5F5] font-semibold tracking-tight">
              Console Overview
            </h1>
            <p className="text-xs text-[#A3A3A3] mt-1">
              Gateway telemetry, database quotas, Frontedge deployments, BuckStream storage, and API keys.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/settings"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-xs font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors"
            >
              <KeyRound className="size-3.5 text-[#A3A3A3]" />
              <span>API Keys</span>
            </Link>
            <Link
              href="/get-started"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-xs font-medium transition-colors"
            >
              <span>Get Started</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-5">
          <DashboardCard05 />
          <DashboardCard11 />
          <DashboardCard12 />
          <DashboardCard07 />
          <DashboardCard13 />
        </div>
      </div>
    </ProtectedRoute>
  );
}
