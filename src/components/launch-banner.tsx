"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, X, Loader2 } from "lucide-react";
import { executeRazorpayCheckout, getAuthToken } from "@/lib/checkout";

const SESSION_KEY = "arcops_launch_banner_dismissed";

export function LaunchBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isProUser, setIsProUser] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("arcauth_user");
      if (stored) {
        const u = JSON.parse(stored);
        if (u?.plan_tier && u.plan_tier >= 1) {
          setIsProUser(true);
          return;
        }
      }
    } catch {}

    try {
      const dismissed = sessionStorage.getItem(SESSION_KEY);
      if (!dismissed) {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Ignore private browsing / quota errors
    }
  };

  const handlePayNow = async () => {
    const token = getAuthToken();
    if (!token) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }
    setLoading(true);
    try {
      await executeRazorpayCheckout({
        planKey: "launch_3m",
        planName: "Pro Plan (3 Months • Zero AutoPay)",
        onSuccess: () => {
          window.location.href = "/dashboard?payment=success";
        },
        onError: (err) => {
          alert("Payment error: " + err);
          setLoading(false);
        },
        onDismiss: () => {
          setLoading(false);
        },
      });
    } catch (e: any) {
      alert("Checkout error: " + (e.message || e));
      setLoading(false);
    }
  };

  // Never show Founder Launch Pass banner to existing Pro / Premium users
  if (isProUser || !isVisible) return null;

  return (
    <div className="relative z-40 w-full bg-[#7950ee] px-3 sm:px-4 py-2 text-xs sm:text-sm text-white font-medium border-b border-[#9d7cf4]/30 transition-all duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Main Content */}
        <div className="flex items-center gap-2 sm:gap-3 mx-auto text-center justify-center">
          <span>
            Get <strong>3 Months of Pro for $19</strong> • Zero AutoPay
          </span>

          <button
            onClick={handlePayNow}
            disabled={loading}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-white text-[#5b34cb] hover:bg-olive-100 font-semibold text-xs transition-colors cursor-pointer shrink-0 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <>
                <span>Pay ₹1,900</span>
                <ArrowRight className="w-3 h-3" />
              </>
            )}
          </button>
        </div>

        {/* Dismiss button */}
        <button
          onClick={handleDismiss}
          aria-label="Dismiss banner"
          className="text-purple-200 hover:text-white p-1 rounded-md transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
