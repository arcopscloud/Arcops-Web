"use client";

import React, { useState, useEffect } from "react";
import { X, Sparkles } from "lucide-react";
import { ProtectedRoute } from "@/components/protected-route";
import { DashboardCard05 } from "@/components/dashboard/DashboardCard05";
import { DashboardCard11 } from "@/components/dashboard/DashboardCard11";
import { DashboardCard12 } from "@/components/dashboard/DashboardCard12";
import { DashboardCard07 } from "@/components/dashboard/DashboardCard07";
import { DashboardCard13 } from "@/components/dashboard/DashboardCard13";

export default function Dashboard() {
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("payment") === "success") {
        setShowPaymentSuccess(true);
      }
    }
  }, []);

  return (
    <ProtectedRoute>
      <div className="px-4 sm:px-6 lg:px-8 py-6 w-full max-w-9xl mx-auto space-y-6">
        {showPaymentSuccess && (
          <div className="p-4 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-100 text-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-zinc-800 rounded-md text-zinc-200 font-bold shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <strong className="text-zinc-100 block font-semibold text-sm">Payment Verified &amp; Plan Upgraded</strong>
                <span className="text-zinc-400 text-xs">
                  Your updated plan quotas and isolated endpoints are now active on your account.
                </span>
              </div>
            </div>
            <button
              onClick={() => setShowPaymentSuccess(false)}
              className="text-zinc-400 hover:text-zinc-100 p-1 rounded transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="sm:flex sm:justify-between sm:items-center pb-2 border-b border-zinc-800">
          <div>
            <h1 className="text-xl md:text-2xl text-zinc-100 font-bold tracking-tight">
              Console Overview
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Gateway telemetry, database quotas, Frontedge deployments, BuckStream objects, and API keys.
            </p>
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
