"use client";

import { GATEWAY_URL } from "@/config";

declare global {
  interface Window {
    Razorpay: any;
  }
}

let rzpPromise: Promise<void> | null = null;
export function loadRazorpayScript(): Promise<void> {
  if (typeof window !== "undefined" && (window as any).Razorpay) return Promise.resolve();
  if (rzpPromise) return rzpPromise;
  rzpPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay SDK"));
    document.body.appendChild(script);
  });
  return rzpPromise;
}

export function getAuthToken(): string {
  if (typeof window === "undefined") return "";
  return (
    localStorage.getItem("arcauth_token") ||
    localStorage.getItem("authx_token") ||
    localStorage.getItem("token") ||
    sessionStorage.getItem("arcauth_token") ||
    sessionStorage.getItem("token") ||
    ""
  );
}

export interface CouponResult {
  valid: boolean;
  code?: string;
  discount_percent?: number;
  discounted_paise?: number;
  instant_upgrade?: boolean;
  error?: string;
}

export async function applyCouponApi(planKey: string, code: string): Promise<CouponResult> {
  const token = getAuthToken();
  if (!token) {
    return { valid: false, error: "Please log in first to apply coupons" };
  }
  try {
    const res = await fetch(`${GATEWAY_URL}/api/billing/coupons/apply`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ code: code.trim(), plan_id: planKey }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.valid) {
      return { valid: false, error: data.error || "Invalid coupon code" };
    }
    return data;
  } catch (err: any) {
    return { valid: false, error: err.message || "Failed to verify coupon" };
  }
}

export async function executeRazorpayCheckout({
  planKey,
  planName,
  couponCode,
  onSuccess,
  onError,
  onDismiss,
}: {
  planKey: string;
  planName: string;
  couponCode?: string;
  onSuccess?: () => void;
  onError?: (err: string) => void;
  onDismiss?: () => void;
}) {
  const token = getAuthToken();
  if (!token) {
    window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
    return;
  }

  await loadRazorpayScript();

  const orderRes = await fetch(`${GATEWAY_URL}/api/billing/razorpay/create-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      plan_id: planKey,
      coupon_code: couponCode ? couponCode.trim() : "",
    }),
  });

  const order = await orderRes.json().catch(() => ({}));
  if (!orderRes.ok || order.error) {
    throw new Error(order.error || "Failed to create payment order");
  }

  const rzp = new window.Razorpay({
    key: order.key_id,
    amount: order.amount_paise,
    currency: order.currency || "INR",
    name: "ArcOps Cloud",
    description: planName,
    order_id: order.order_id,
    prefill: {
      name: order.user_name || "",
      email: order.user_email || "",
    },
    theme: {
      color: "#9333ea",
      backdrop_color: "rgba(0, 0, 0, 0.85)",
    },
    modal: {
      backdropclose: false,
      ondismiss: () => onDismiss?.(),
    },
    handler: async (res: any) => {
      try {
        const vRes = await fetch(`${GATEWAY_URL}/api/billing/razorpay/verify-payment`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            razorpay_payment_id: res.razorpay_payment_id,
            razorpay_order_id: res.razorpay_order_id,
            razorpay_signature: res.razorpay_signature,
            plan_id: planKey,
            coupon_code: couponCode ? couponCode.trim() : "",
          }),
        });
        const vd = await vRes.json().catch(() => ({}));
        if (vRes.ok && vd.success) {
          try {
            const meRes = await fetch(`${GATEWAY_URL}/api/auth/me`, {
              headers: { Authorization: `Bearer ${token}` },
            });
            if (meRes.ok) {
              const freshUser = await meRes.json();
              localStorage.setItem("arcauth_user", JSON.stringify(freshUser));
            }
          } catch {}
          onSuccess ? onSuccess() : (window.location.href = "/dashboard?payment=success");
        } else {
          onError?.(vd.error || "Payment verification failed");
        }
      } catch (e: any) {
        onError?.(e.message || "Verification error");
      }
    },
  });

  rzp.on("payment.failed", (res: any) => {
    onError?.(res.error?.description || "Payment failed");
  });

  rzp.open();
}

