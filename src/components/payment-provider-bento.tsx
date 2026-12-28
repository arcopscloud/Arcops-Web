"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  Loader2,
  Save,
  ShieldCheck,
} from "lucide-react";
import { GATEWAY_URL } from "@/config";
import { cn } from "@/lib/utils";

type PaymentProvider = "razorpay" | "stripe";

interface PaymentConfigResponse {
  configured: boolean;
  tenant_id?: string;
  provider?: PaymentProvider;
  public_key?: string;
  masked_secret?: string;
  has_webhook_secret?: boolean;
  currency?: string;
  is_live?: boolean;
  updated_at?: string;
  error?: string;
}

const PROVIDERS: {
  id: PaymentProvider;
  label: string;
  hint: string;
  defaultCurrency: string;
  publicPlaceholderTest: string;
  publicPlaceholderLive: string;
  secretPlaceholderTest: string;
  secretPlaceholderLive: string;
}[] = [
  {
    id: "razorpay",
    label: "Razorpay",
    hint: "UPI, Cards, Netbanking · INR default",
    defaultCurrency: "INR",
    publicPlaceholderTest: "rzp_test_xxxxxxxxxxxxxx",
    publicPlaceholderLive: "rzp_live_xxxxxxxxxxxxxx",
    secretPlaceholderTest: "Razorpay test key secret",
    secretPlaceholderLive: "Razorpay live key secret",
  },
  {
    id: "stripe",
    label: "Stripe",
    hint: "Global cards & checkout · USD default",
    defaultCurrency: "USD",
    publicPlaceholderTest: "pk_test_xxxxxxxxxxxxxx",
    publicPlaceholderLive: "pk_live_xxxxxxxxxxxxxx",
    secretPlaceholderTest: "sk_test_xxxxxxxxxxxxxx",
    secretPlaceholderLive: "sk_live_xxxxxxxxxxxxxx",
  },
];

const CURRENCIES = ["INR", "USD", "EUR", "GBP"];

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
  if (!raw) return null;
  return raw.replace(/^Bearer\s+/i, "").trim();
}

function SecretField({
  id,
  label,
  value,
  onChange,
  placeholder,
  savedHint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  savedHint?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-[#D4D4D4]">
          {label}
        </label>
        {savedHint && (
          <span className="text-[11px] font-mono text-[#A3A3A3]">{savedHint}</span>
        )}
      </div>
      <div className="relative flex items-center">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full h-9 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 pr-10 text-xs font-mono text-[#F5F5F5] placeholder:text-[#525252] focus:outline-none focus:border-[#525252] transition-colors"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide secret" : "Show secret"}
          className="absolute right-2.5 text-[#737373] hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          {visible ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
        </button>
      </div>
    </div>
  );
}

export function PaymentProviderBento() {
  const [provider, setProvider] = useState<PaymentProvider>("razorpay");
  const [isLive, setIsLive] = useState(false);
  const [publicKey, setPublicKey] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [webhookSecret, setWebhookSecret] = useState("");
  const [currency, setCurrency] = useState("INR");

  const [savedMeta, setSavedMeta] = useState<PaymentConfigResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const activeProvider = PROVIDERS.find((p) => p.id === provider) || PROVIDERS[0];

  useEffect(() => {
    let cancelled = false;

    async function loadConfig() {
      const token = getAuthToken();
      if (!token) {
        if (!cancelled) setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${GATEWAY_URL}/api/v1/tenant/payments/config`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = (await res.json().catch(() => ({}))) as PaymentConfigResponse;
        if (!res.ok) {
          throw new Error(data.error || "Failed to load payment configuration.");
        }
        if (cancelled) return;

        setSavedMeta(data);
        if (data.configured) {
          const nextProvider: PaymentProvider =
            data.provider === "stripe" ? "stripe" : "razorpay";
          setProvider(nextProvider);
          setIsLive(Boolean(data.is_live));
          setPublicKey(data.public_key || "");
          setCurrency(
            data.currency || (nextProvider === "stripe" ? "USD" : "INR"),
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load payment configuration.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadConfig();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelectProvider = (next: PaymentProvider) => {
    setProvider(next);
    setError(null);
    setSuccess(null);
    if (!savedMeta?.configured || savedMeta.provider !== next) {
      setCurrency(next === "stripe" ? "USD" : "INR");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const token = getAuthToken();
    if (!token) {
      setError("Please sign in again to save payment settings.");
      return;
    }

    if (!publicKey.trim() || !secretKey.trim()) {
      setError("Both public key and secret key are required.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`${GATEWAY_URL}/api/v1/tenant/payments/config`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          provider,
          public_key: publicKey.trim(),
          secret_key: secretKey.trim(),
          webhook_secret: webhookSecret.trim(),
          currency,
          is_live: isLive,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        masked_secret?: string;
        provider?: PaymentProvider;
        public_key?: string;
        currency?: string;
        is_live?: boolean;
      };

      if (!res.ok) {
        throw new Error(data.error || "Failed to save payment configuration.");
      }

      setSavedMeta({
        configured: true,
        provider: data.provider || provider,
        public_key: data.public_key || publicKey.trim(),
        masked_secret: data.masked_secret,
        has_webhook_secret: Boolean(webhookSecret.trim()),
        currency: data.currency || currency,
        is_live: Boolean(data.is_live ?? isLive),
      });
      setSecretKey("");
      setWebhookSecret("");
      setSuccess(
        data.message ||
          `${activeProvider.label} ${isLive ? "live" : "test"} keys saved securely.`,
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save payment keys.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-[#262626] bg-[#000000] p-8 flex items-center justify-center gap-2 text-xs text-[#737373]">
        <Loader2 className="size-4 animate-spin" />
        <span>Loading payment configuration...</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSave}
      className="rounded-xl border border-[#262626] bg-[#000000] overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-[#1F1F1F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="size-9 rounded-lg border border-[#262626] bg-[#0A0A0A] flex items-center justify-center text-[#D4D4D4] shrink-0">
            <CreditCard className="size-4" />
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm font-semibold text-[#F5F5F5]">
                Payment Gateway (BYOP)
              </h2>
              {savedMeta?.configured && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#262626] bg-[#0A0A0A] text-[10px] font-mono text-[#D4D4D4]">
                  {savedMeta.provider === "stripe" ? "Stripe" : "Razorpay"} ·{" "}
                  {savedMeta.is_live ? "LIVE" : "TEST"}
                </span>
              )}
            </div>
            <p className="text-xs text-[#737373] mt-0.5">
              Connect your own Razorpay or Stripe test/live keys for your apps.
              Secrets are encrypted at rest and never fall back to Arcops keys.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[11px] text-[#A3A3A3] shrink-0">
          <ShieldCheck className="size-3.5 text-[#D4D4D4]" />
          <span>0% platform fee</span>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Provider Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROVIDERS.map((item) => {
            const active = provider === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectProvider(item.id)}
                className={cn(
                  "text-left rounded-lg border p-3.5 transition-colors cursor-pointer",
                  active
                    ? "border-[#525252] bg-[#0F0F0F]"
                    : "border-[#222222] bg-[#050505] hover:border-[#333333]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F5F5F5]">
                    {item.label}
                  </span>
                  {active && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#F5F5F5]">
                      <Check className="size-3" /> Selected
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#737373] mt-1">{item.hint}</p>
              </button>
            );
          })}
        </div>

        {/* Mode & Currency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[#D4D4D4] block">
              Mode
            </span>
            <div className="inline-flex items-center gap-1 rounded-lg border border-[#222222] bg-[#0A0A0A] p-1 w-full">
              <button
                type="button"
                onClick={() => setIsLive(false)}
                className={cn(
                  "flex-1 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer",
                  !isLive
                    ? "bg-[#1A1A1A] text-[#F5F5F5] border border-[#2E2E2E]"
                    : "text-[#737373] hover:text-[#F5F5F5] border border-transparent",
                )}
              >
                Test Mode
              </button>
              <button
                type="button"
                onClick={() => setIsLive(true)}
                className={cn(
                  "flex-1 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer",
                  isLive
                    ? "bg-[#1A1A1A] text-[#F5F5F5] border border-[#2E2E2E]"
                    : "text-[#737373] hover:text-[#F5F5F5] border border-transparent",
                )}
              >
                Live Mode
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="payment-currency"
              className="text-xs font-medium text-[#D4D4D4] block"
            >
              Default Currency
            </label>
            <select
              id="payment-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full h-9 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 text-xs font-mono text-[#F5F5F5] focus:outline-none focus:border-[#525252] transition-colors"
            >
              {CURRENCIES.map((code) => (
                <option key={code} value={code} className="bg-[#0A0A0A]">
                  {code}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Keys */}
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="payment-public-key"
              className="text-xs font-medium text-[#D4D4D4] block"
            >
              {activeProvider.label} {isLive ? "Live" : "Test"} Key ID / Publishable Key
            </label>
            <input
              id="payment-public-key"
              type="text"
              value={publicKey}
              onChange={(e) => setPublicKey(e.target.value)}
              placeholder={
                isLive
                  ? activeProvider.publicPlaceholderLive
                  : activeProvider.publicPlaceholderTest
              }
              autoComplete="off"
              className="w-full h-9 rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 text-xs font-mono text-[#F5F5F5] placeholder:text-[#525252] focus:outline-none focus:border-[#525252] transition-colors"
            />
          </div>

          <SecretField
            id="payment-secret-key"
            label={`${activeProvider.label} ${isLive ? "Live" : "Test"} Secret Key`}
            value={secretKey}
            onChange={setSecretKey}
            placeholder={
              isLive
                ? activeProvider.secretPlaceholderLive
                : activeProvider.secretPlaceholderTest
            }
            savedHint={
              savedMeta?.configured && savedMeta.provider === provider && savedMeta.masked_secret
                ? `Saved (${savedMeta.masked_secret})`
                : undefined
            }
          />

          <SecretField
            id="payment-webhook-secret"
            label="Webhook Secret (optional)"
            value={webhookSecret}
            onChange={setWebhookSecret}
            placeholder="whsec_... or Razorpay webhook secret"
            savedHint={
              savedMeta?.configured &&
              savedMeta.provider === provider &&
              savedMeta.has_webhook_secret
                ? "Saved"
                : undefined
            }
          />
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-red-900/60 bg-red-950/30 px-3.5 py-2.5 text-xs text-red-300">
            <AlertCircle className="size-3.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2 rounded-lg border border-[#2E2E2E] bg-[#0F0F0F] px-3.5 py-2.5 text-xs text-[#F5F5F5]">
            <Check className="size-3.5 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#1F1F1F]">
          <p className="text-[11px] text-[#737373]">
            Used by{" "}
            <span className="font-mono text-[#A3A3A3]">
              POST /api/v1/payments/checkout
            </span>{" "}
            and{" "}
            <span className="font-mono text-[#A3A3A3]">
              POST /api/v1/payments/verify
            </span>
            .
          </p>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white disabled:opacity-60 text-[#000000] text-xs font-medium transition-colors cursor-pointer shrink-0"
          >
            {saving ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="size-3.5" />
                <span>Save keys</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

