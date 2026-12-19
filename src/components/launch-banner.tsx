"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AlertCircle, ArrowRight, X, Loader2 } from "lucide-react";
import { executeRazorpayCheckout, getAuthToken } from "@/lib/checkout";

const SESSION_KEY = "arcops_launch_banner_dismissed";

export function LaunchBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isProUser, setIsProUser] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const syncBannerState = useCallback(() => {
    try {
      const stored =
        localStorage.getItem("arcauth_user") || localStorage.getItem("authx_user");
      if (stored) {
        const u = JSON.parse(stored);
        if (u?.plan_tier && u.plan_tier >= 1) {
          setIsProUser(true);
          setIsVisible(false);
          return;
        }
      }
      setIsProUser(false);
    } catch {
      setIsProUser(false);
    }

    try {
      const dismissed = sessionStorage.getItem(SESSION_KEY);
      setIsVisible(!dismissed);
    } catch {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) syncBannerState();
    });

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === "arcauth_user" ||
        event.key === "authx_user"
      ) {
        syncBannerState();
      }
    };

    window.addEventListener("arcauth_login_success", syncBannerState);
    window.addEventListener("authx_login_success", syncBannerState);
    window.addEventListener("storage", handleStorage);

    return () => {
      active = false;
      window.removeEventListener("arcauth_login_success", syncBannerState);
      window.removeEventListener("authx_login_success", syncBannerState);
      window.removeEventListener("storage", handleStorage);
    };
  }, [syncBannerState]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
    setErrorMsg(null);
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
    setErrorMsg(null);
    setLoading(true);
    try {
      await executeRazorpayCheckout({
        planKey: "launch_3m",
        planName: "Pro Plan (3 Months • Zero AutoPay)",
        onSuccess: () => {
          window.location.href = "/dashboard?payment=success";
        },
        onError: (err) => {
          setErrorMsg("Payment error: " + err);
          setLoading(false);
        },
        onDismiss: () => {
          setLoading(false);
        },
      });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      setErrorMsg("Checkout error: " + msg);
      setLoading(false);
    }
  };

  // Never show Founder Launch Pass banner to existing Pro / Premium users
  if (isProUser || !isVisible) return null;

  return (
    <div className="relative z-40 w-full bg-[#000000] px-4 py-2 text-xs text-[#A3A3A3] border-b border-[#1C1C1C]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 mx-auto text-center justify-center flex-wrap">
          <span>
            Launch pass:{" "}
            <span className="text-[#F5F5F5] font-medium">
              3 months of Pro for ₹1,900
            </span>{" "}
            ($19), one-time with no AutoPay
          </span>

          <button
            onClick={handlePayNow}
            disabled={loading}
            className="inline-flex items-center gap-1 text-[#F5F5F5] hover:text-white underline underline-offset-4 decoration-[#3F3F3F] hover:decoration-[#F5F5F5] font-medium text-xs transition-colors cursor-pointer shrink-0 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <>
                <span>Claim pass</span>
                <ArrowRight className="w-3 h-3" />
              </>
            )}
          </button>
        </div>

        {/* Dismiss button */}
        <button
          onClick={handleDismiss}
          aria-label="Dismiss banner"
          className="text-[#737373] hover:text-[#F5F5F5] p-1 rounded-md transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="max-w-6xl mx-auto mt-1.5 flex items-center justify-center gap-2 rounded-md border border-rose-500/30 bg-[#000000] px-3 py-1 text-[11px] text-rose-400"
        >
          <AlertCircle className="size-3.5 shrink-0" />
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            aria-label="Dismiss error"
            className="ml-1 text-[#A3A3A3] hover:text-[#F5F5F5] cursor-pointer"
          >
            <X className="size-3" />
          </button>
        </div>
      )}
    </div>
  );
}
