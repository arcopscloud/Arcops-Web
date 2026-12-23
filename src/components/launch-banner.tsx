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
    <div className="relative z-40 w-full bg-[#050408] px-4 py-2 text-xs text-[#9B93AD] border-b border-[#181421] transition-colors duration-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 mx-auto text-center justify-center flex-wrap">
          <span
            aria-hidden="true"
            className="inline-block size-1.5 rounded-full bg-gradient-to-r from-[#B99DF7] to-[#D884B8]"
          />
          <span>
            Launch pass:{" "}
            <span className="text-[#F4F2F8] font-medium">
              3 months of Pro for ₹1,900
            </span>{" "}
            ($19), one-time with no AutoPay
          </span>

          <button
            onClick={handlePayNow}
            disabled={loading}
            className="group inline-flex items-center gap-1 text-[#DCD0FC] hover:text-white underline underline-offset-4 decoration-[#7950EE]/60 hover:decoration-[#D884B8] font-medium text-xs transition-colors duration-200 cursor-pointer shrink-0 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <>
                <span>Claim pass</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </div>

        {/* Dismiss button */}
        <button
          onClick={handleDismiss}
          aria-label="Dismiss banner"
          className="text-[#7A728B] hover:text-[#F4F2F8] p-1 rounded-md transition-colors duration-200 shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="max-w-6xl mx-auto mt-1.5 flex items-center justify-center gap-2 rounded-md border border-[#D884B8]/30 bg-[#0A080E] px-3 py-1 text-[11px] text-[#F0B4D6]"
        >
          <AlertCircle className="size-3.5 shrink-0" />
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            aria-label="Dismiss error"
            className="ml-1 text-[#9B93AD] hover:text-[#F4F2F8] cursor-pointer"
          >
            <X className="size-3" />
          </button>
        </div>
      )}
    </div>
  );
}
