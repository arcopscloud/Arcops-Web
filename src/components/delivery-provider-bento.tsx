"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  MessageSquare,
  RotateCcw,
  Save,
  Send,
  ShieldCheck,
} from "lucide-react";
import { GATEWAY_URL } from "@/config";
import { cn } from "@/lib/utils";

type EmailProvider = "paperplane" | "paperplane_custom" | "resend" | "smtp";
type SMSProvider =
  | "paperplane"
  | "paperplane_custom"
  | "twilio"
  | "twilio_verify"
  | "messagebird"
  | "vonage"
  | "textlocal";

interface DeliveryConfigState {
  email_provider: EmailProvider;
  sms_provider: SMSProvider;
  resend_api_key: string;
  resend_from_address: string;
  smtp_host: string;
  smtp_port: number;
  smtp_username: string;
  smtp_password: string;
  smtp_from_address: string;
  paperplane_url: string;
  paperplane_secret: string;
  paperplane_from_email: string;
  paperplane_from_phone: string;
  twilio_account_sid: string;
  twilio_auth_token: string;
  twilio_from_phone: string;
  twilio_service_sid: string;
  messagebird_access_key: string;
  messagebird_originator: string;
  vonage_api_key: string;
  vonage_api_secret: string;
  vonage_from: string;
  textlocal_api_key: string;
  textlocal_sender: string;
  mock_otp_enabled: boolean;
}

interface MaskedSecretMeta {
  has_resend_key?: boolean;
  resend_key_masked?: string;
  has_smtp_password?: boolean;
  smtp_password_masked?: string;
  has_paperplane_secret?: boolean;
  paperplane_secret_masked?: string;
  has_twilio_token?: boolean;
  twilio_token_masked?: string;
  has_messagebird_key?: boolean;
  messagebird_key_masked?: string;
  has_vonage_secret?: boolean;
  vonage_secret_masked?: string;
  has_textlocal_key?: boolean;
  textlocal_key_masked?: string;
}

const INITIAL_CONFIG: DeliveryConfigState = {
  email_provider: "paperplane",
  sms_provider: "paperplane",
  resend_api_key: "",
  resend_from_address: "",
  smtp_host: "",
  smtp_port: 587,
  smtp_username: "",
  smtp_password: "",
  smtp_from_address: "",
  paperplane_url: "",
  paperplane_secret: "",
  paperplane_from_email: "",
  paperplane_from_phone: "",
  twilio_account_sid: "",
  twilio_auth_token: "",
  twilio_from_phone: "",
  twilio_service_sid: "",
  messagebird_access_key: "",
  messagebird_originator: "",
  vonage_api_key: "",
  vonage_api_secret: "",
  vonage_from: "",
  textlocal_api_key: "",
  textlocal_sender: "",
  mock_otp_enabled: false,
};

const EMAIL_OPTIONS: { id: EmailProvider; label: string; hint: string }[] = [
  { id: "paperplane", label: "Paperplane Managed", hint: "Default · AWS SES · $0 verify fee" },
  { id: "paperplane_custom", label: "Custom Paperplane URL", hint: "Self-hosted AWS / Air-gapped" },
  { id: "resend", label: "Resend", hint: "Bring your own Resend API key" },
  { id: "smtp", label: "Custom SMTP", hint: "SES SMTP, Postmark, or relay" },
];

const SMS_OPTIONS: { id: SMSProvider; label: string; hint: string }[] = [
  { id: "paperplane", label: "Paperplane Managed", hint: "Default · Meta WhatsApp & SMS" },
  { id: "paperplane_custom", label: "Custom Paperplane URL", hint: "Self-hosted AWS / Air-gapped" },
  { id: "twilio", label: "Twilio SMS", hint: "Programmable SMS API" },
  { id: "twilio_verify", label: "Twilio Verify", hint: "Managed Verify Service SID" },
  { id: "messagebird", label: "MessageBird", hint: "Access key + originator" },
  { id: "vonage", label: "Vonage", hint: "API key + secret (Nexmo)" },
  { id: "textlocal", label: "Textlocal", hint: "India DLT SMS gateway" },
];

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
  if (!raw) return null;
  return raw.replace(/^Bearer\s+/i, "").trim();
}

function SecretInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  isSaved,
  maskedValue,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  isSaved?: boolean;
  maskedValue?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-zinc-300">
          {label}
        </label>
        {isSaved && (
          <span className="text-[10px] font-mono text-[#D4D4D4]">
            Saved ({maskedValue || "••••••••"})
          </span>
        )}
      </div>
      <div className="relative flex items-center">
        <input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isSaved ? "Leave blank to keep saved secret" : placeholder}
          className="w-full px-3 py-2 pr-9 rounded-lg bg-[#000000] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE] transition-colors"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          className="absolute right-2.5 text-zinc-500 hover:text-zinc-200 cursor-pointer"
        >
          {visible ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
        </button>
      </div>
    </div>
  );
}

export function DeliveryProviderBento({ className }: { className?: string }) {
  const [config, setConfig] = useState<DeliveryConfigState>(INITIAL_CONFIG);
  const [savedMeta, setSavedMeta] = useState<MaskedSecretMeta>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [endpointNotice, setEndpointNotice] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const loadConfig = async () => {
    setLoading(true);
    setError(null);
    setEndpointNotice(null);
    const token = getAuthToken();
    try {
      const res = await fetch(`${GATEWAY_URL}/api/auth/tenant/delivery-config`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });
      if (res.status === 404) {
        setConfig(INITIAL_CONFIG);
        setEndpointNotice(
          "Managed Paperplane routing is active by default. Custom provider overrides require the latest ArcAuth gateway build.",
        );
        return;
      }
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Failed to load delivery settings (${res.status})`);
      }
      const data = await res.json();
      setConfig((prev) => ({
        ...prev,
        email_provider: (data.email_provider || "paperplane") as EmailProvider,
        sms_provider: (data.sms_provider || "paperplane") as SMSProvider,
        resend_api_key: "",
        resend_from_address: data.resend_from_address || "",
        smtp_host: data.smtp_host || "",
        smtp_port: Number(data.smtp_port) || 587,
        smtp_username: data.smtp_username || "",
        smtp_password: "",
        smtp_from_address: data.smtp_from_address || "",
        paperplane_url: data.paperplane_url || "",
        paperplane_secret: "",
        paperplane_from_email: data.paperplane_from_email || "",
        paperplane_from_phone: data.paperplane_from_phone || "",
        twilio_account_sid: data.twilio_account_sid || "",
        twilio_auth_token: "",
        twilio_from_phone: data.twilio_from_phone || "",
        twilio_service_sid: data.twilio_service_sid || "",
        messagebird_access_key: "",
        messagebird_originator: data.messagebird_originator || "",
        vonage_api_key: data.vonage_api_key || "",
        vonage_api_secret: "",
        vonage_from: data.vonage_from || "",
        textlocal_api_key: "",
        textlocal_sender: data.textlocal_sender || "",
        mock_otp_enabled: Boolean(data.mock_otp_enabled),
      }));
      setSavedMeta({
        has_resend_key: Boolean(data.has_resend_key),
        resend_key_masked: data.resend_key_masked,
        has_smtp_password: Boolean(data.has_smtp_password),
        smtp_password_masked: data.smtp_password_masked,
        has_paperplane_secret: Boolean(data.has_paperplane_secret),
        paperplane_secret_masked: data.paperplane_secret_masked,
        has_twilio_token: Boolean(data.has_twilio_token),
        twilio_token_masked: data.twilio_token_masked,
        has_messagebird_key: Boolean(data.has_messagebird_key),
        messagebird_key_masked: data.messagebird_key_masked,
        has_vonage_secret: Boolean(data.has_vonage_secret),
        vonage_secret_masked: data.vonage_secret_masked,
        has_textlocal_key: Boolean(data.has_textlocal_key),
        textlocal_key_masked: data.textlocal_key_masked,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to fetch delivery provider configuration.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      void loadConfig();
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const persistConfig = async (nextConfig: DeliveryConfigState, successMsg: string) => {
    setSaving(true);
    setError(null);
    setStatusMessage(null);
    const token = getAuthToken();

    try {
      const res = await fetch(`${GATEWAY_URL}/api/auth/tenant/delivery-config`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify(nextConfig),
      });
      const text = await res.text();
      if (!res.ok) {
        let message = text;
        try {
          const parsed = JSON.parse(text);
          message = parsed.error || parsed.message || text;
        } catch {
          // keep plain text error
        }
        throw new Error(message || `Save failed (${res.status})`);
      }

      setStatusMessage(successMsg);
      await loadConfig();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update delivery configuration.");
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await persistConfig(
      config,
      "OTP delivery providers saved. Active tenant routing updated immediately."
    );
  };

  const handleResetToPaperplane = async () => {
    const resetState: DeliveryConfigState = {
      ...config,
      email_provider: "paperplane",
      sms_provider: "paperplane",
    };
    setConfig(resetState);
    await persistConfig(
      resetState,
      "Reset to managed Paperplane routing for Email & Mobile OTPs."
    );
  };

  const usesCustomPaperplane =
    config.email_provider === "paperplane_custom" ||
    config.sms_provider === "paperplane_custom";

  const isCustomRouting =
    config.email_provider !== "paperplane" || config.sms_provider !== "paperplane";

  return (
    <section
      aria-labelledby="delivery-providers-heading"
      className={cn(
        "rounded-xl border border-[#262626] bg-[#000000] p-5 sm:p-6 space-y-6",
        className
      )}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1C1C1C]">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#0A0A0A] border border-[#262626] text-[#D4D4D4] shrink-0">
            <Send className="size-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="delivery-providers-heading"
                className="text-base font-semibold text-[#F5F5F5] tracking-tight"
              >
                OTP &amp; Delivery Providers
              </h2>
              <span
                className={cn(
                  "px-2 py-0.5 rounded text-[11px] font-medium border",
                  isCustomRouting
                    ? "bg-[#161616] border-[#3A3A3A] text-[#F5F5F5]"
                    : "bg-[#0A0A0A] border-[#262626] text-[#A3A3A3]"
                )}
              >
                {isCustomRouting ? "Custom BYOP active" : "Paperplane managed"}
              </span>
            </div>
            <p className="text-xs text-[#A3A3A3] mt-1">
              Paperplane handles Email &amp; Mobile OTPs automatically by default. Override per channel anytime with your own Paperplane AWS URL or external provider keys.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/paperplane"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-xs font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors"
          >
            <span>Paperplane overview</span>
            <ArrowUpRight className="size-3.5 text-[#A3A3A3]" />
          </Link>
          {isCustomRouting && (
            <button
              type="button"
              onClick={handleResetToPaperplane}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#262626] bg-[#000000] hover:border-zinc-700 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="size-3.5" />
              <span>Use Managed Paperplane</span>
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="py-10 flex items-center justify-center gap-2 text-xs text-zinc-400 font-mono">
          <Loader2 className="size-4 animate-spin text-[#D4D4D4]" />
          <span>Loading tenant delivery configuration...</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Shared Custom Paperplane Endpoint (shown whenever Email or Mobile selects paperplane_custom) */}
          {usesCustomPaperplane && (
            <div className="rounded-xl border border-[#2E2E2E] bg-[#000000] p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#D4D4D4]" />
                  <h3 className="text-sm font-semibold text-white">
                    Custom Paperplane Endpoint (AWS CloudFormation / Air-Gapped)
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-[#D4D4D4] uppercase tracking-wider">
                  Overrides Global Paperplane
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="pp-custom-url" className="text-xs font-medium text-zinc-300">
                    Paperplane Base URL
                  </label>
                  <input
                    id="pp-custom-url"
                    type="url"
                    required={usesCustomPaperplane}
                    placeholder="https://xxxxx.lambda-url.us-east-1.on.aws"
                    value={config.paperplane_url}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, paperplane_url: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE] transition-colors"
                  />
                </div>

                <SecretInput
                  id="pp-custom-secret"
                  label="Paperplane Secret Key"
                  value={config.paperplane_secret}
                  onChange={(val) =>
                    setConfig((prev) => ({ ...prev, paperplane_secret: val }))
                  }
                  placeholder="pp_sec_..."
                  isSaved={savedMeta.has_paperplane_secret}
                  maskedValue={savedMeta.paperplane_secret_masked}
                />

                {config.email_provider === "paperplane_custom" && (
                  <div className="space-y-1.5">
                    <label htmlFor="pp-custom-from-email" className="text-xs font-medium text-zinc-300">
                      Sender Email Override (optional)
                    </label>
                    <input
                      id="pp-custom-from-email"
                      type="email"
                      placeholder="otp@yourdomain.com (blank = Lambda default)"
                      value={config.paperplane_from_email}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, paperplane_from_email: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE] transition-colors"
                    />
                  </div>
                )}

                {config.sms_provider === "paperplane_custom" && (
                  <div className="space-y-1.5">
                    <label htmlFor="pp-custom-from-phone" className="text-xs font-medium text-zinc-300">
                      Sender Phone / Label Override (optional)
                    </label>
                    <input
                      id="pp-custom-from-phone"
                      type="text"
                      placeholder="Brand or Phone ID (optional)"
                      value={config.paperplane_from_phone}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, paperplane_from_phone: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE] transition-colors"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Test / Mock OTP Mode (per-tenant) */}
          <div className="rounded-xl border border-[#262626] bg-[#050505] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xs font-semibold text-[#F5F5F5]">
                  Test OTP Mode (424242)
                </h3>
                <span className="px-2 py-0.5 rounded-md border border-[#262626] bg-[#0A0A0A] text-[10px] font-mono text-[#A3A3A3]">
                  {config.mock_otp_enabled ? "ON · ₹0 cost" : "OFF"}
                </span>
              </div>
              <p className="text-[11px] text-[#737373]">
                When enabled, OTP requests skip Paperplane/SMS/email and only accept{" "}
                <span className="font-mono text-[#D4D4D4]">424242</span>. Always enabled out of
                the box for <span className="font-mono text-[#A3A3A3]">sbx_</span> keys. Turn off
                before real users sign up.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={config.mock_otp_enabled}
              onClick={() =>
                setConfig((prev) => ({
                  ...prev,
                  mock_otp_enabled: !prev.mock_otp_enabled,
                }))
              }
              className={cn(
                "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer",
                config.mock_otp_enabled
                  ? "bg-[#F5F5F5] border-[#F5F5F5]"
                  : "bg-[#111111] border-[#333333]"
              )}
            >
              <span
                className={cn(
                  "inline-block size-4 rounded-full transition-transform",
                  config.mock_otp_enabled
                    ? "translate-x-6 bg-[#000000]"
                    : "translate-x-1 bg-[#737373]"
                )}
              />
            </button>
          </div>

          {/* 2-Column Channel Config */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Email Channel */}
            <div className="rounded-xl border border-[#262626] bg-[#000000] p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Mail className="size-4 text-[#D4D4D4]" />
                  <h3 className="text-sm font-semibold text-white">Email OTP &amp; Magic Links</h3>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  {config.email_provider}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="radiogroup" aria-label="Email OTP provider">
                {EMAIL_OPTIONS.map((opt) => {
                  const active = config.email_provider === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() =>
                        setConfig((prev) => ({ ...prev, email_provider: opt.id }))
                      }
                      className={cn(
                        "p-3 rounded-lg border text-left transition-colors cursor-pointer",
                        active
                          ? "border-[#7950EE] bg-[#161616] text-white"
                          : "border-[#262626] bg-[#111111] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      )}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">{opt.hint}</div>
                    </button>
                  );
                })}
              </div>

              {config.email_provider === "paperplane" && (
                <div className="rounded-lg border border-[#262626] bg-[#111111] p-3 text-xs text-zinc-400">
                  Active via managed <span className="text-white font-medium">Paperplane SES</span>. Starter includes 100 Email OTPs/mo with $0 verification fees.
                </div>
              )}

              {config.email_provider === "resend" && (
                <div className="space-y-3 pt-1">
                  <SecretInput
                    id="resend-api-key"
                    label="Resend API Key"
                    value={config.resend_api_key}
                    onChange={(val) =>
                      setConfig((prev) => ({ ...prev, resend_api_key: val }))
                    }
                    placeholder="re_123456789..."
                    isSaved={savedMeta.has_resend_key}
                    maskedValue={savedMeta.resend_key_masked}
                  />
                  <div className="space-y-1.5">
                    <label htmlFor="resend-from" className="text-xs font-medium text-zinc-300">
                      From Address
                    </label>
                    <input
                      id="resend-from"
                      type="email"
                      placeholder="auth@yourdomain.com"
                      value={config.resend_from_address}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          resend_from_address: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                </div>
              )}

              {config.email_provider === "smtp" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1.5">
                    <label htmlFor="smtp-host" className="text-xs font-medium text-zinc-300">
                      SMTP Host
                    </label>
                    <input
                      id="smtp-host"
                      type="text"
                      required
                      placeholder="email-smtp.us-east-1.amazonaws.com"
                      value={config.smtp_host}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, smtp_host: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="smtp-port" className="text-xs font-medium text-zinc-300">
                      SMTP Port
                    </label>
                    <input
                      id="smtp-port"
                      type="number"
                      min={1}
                      max={65535}
                      value={config.smtp_port}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          smtp_port: parseInt(e.target.value || "587", 10),
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="smtp-user" className="text-xs font-medium text-zinc-300">
                      SMTP Username
                    </label>
                    <input
                      id="smtp-user"
                      type="text"
                      placeholder="AKIA..."
                      value={config.smtp_username}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, smtp_username: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                  <SecretInput
                    id="smtp-pass"
                    label="SMTP Password"
                    value={config.smtp_password}
                    onChange={(val) =>
                      setConfig((prev) => ({ ...prev, smtp_password: val }))
                    }
                    placeholder="SMTP password"
                    isSaved={savedMeta.has_smtp_password}
                    maskedValue={savedMeta.smtp_password_masked}
                  />
                  <div className="sm:col-span-2 space-y-1.5">
                    <label htmlFor="smtp-from" className="text-xs font-medium text-zinc-300">
                      From Address
                    </label>
                    <input
                      id="smtp-from"
                      type="email"
                      placeholder="noreply@yourdomain.com"
                      value={config.smtp_from_address}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          smtp_from_address: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Channel */}
            <div className="rounded-xl border border-[#262626] bg-[#000000] p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="size-4 text-[#D4D4D4]" />
                  <h3 className="text-sm font-semibold text-white">Mobile WhatsApp &amp; SMS OTP</h3>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  {config.sms_provider}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="radiogroup" aria-label="Mobile OTP provider">
                {SMS_OPTIONS.map((opt) => {
                  const active = config.sms_provider === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() =>
                        setConfig((prev) => ({ ...prev, sms_provider: opt.id }))
                      }
                      className={cn(
                        "p-3 rounded-lg border text-left transition-colors cursor-pointer",
                        active
                          ? "border-[#7950EE] bg-[#161616] text-white"
                          : "border-[#262626] bg-[#111111] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      )}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">{opt.hint}</div>
                    </button>
                  );
                })}
              </div>

              {config.sms_provider === "paperplane" && (
                <div className="rounded-lg border border-[#262626] bg-[#111111] p-3 text-xs text-zinc-400">
                  Active via managed <span className="text-white font-medium">Paperplane WhatsApp &amp; SNS</span>. Starter includes 25 Mobile OTPs/mo with $0 verification fees.
                </div>
              )}

              {(config.sms_provider === "twilio" ||
                config.sms_provider === "twilio_verify") && (
                <div className="space-y-3 pt-1">
                  <div className="space-y-1.5">
                    <label htmlFor="twilio-sid" className="text-xs font-medium text-zinc-300">
                      Twilio Account SID
                    </label>
                    <input
                      id="twilio-sid"
                      type="text"
                      required
                      placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                      value={config.twilio_account_sid}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          twilio_account_sid: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                  <SecretInput
                    id="twilio-token"
                    label="Twilio Auth Token"
                    value={config.twilio_auth_token}
                    onChange={(val) =>
                      setConfig((prev) => ({ ...prev, twilio_auth_token: val }))
                    }
                    placeholder="Auth Token"
                    isSaved={savedMeta.has_twilio_token}
                    maskedValue={savedMeta.twilio_token_masked}
                  />
                  {config.sms_provider === "twilio" ? (
                    <div className="space-y-1.5">
                      <label htmlFor="twilio-from" className="text-xs font-medium text-zinc-300">
                        From Phone or Messaging Service SID
                      </label>
                      <input
                        id="twilio-from"
                        type="text"
                        placeholder="+15550001111 or MG..."
                        value={config.twilio_from_phone}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            twilio_from_phone: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                      />
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <label htmlFor="twilio-verify-sid" className="text-xs font-medium text-zinc-300">
                        Twilio Verify Service SID
                      </label>
                      <input
                        id="twilio-verify-sid"
                        type="text"
                        required
                        placeholder="VAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                        value={config.twilio_service_sid}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            twilio_service_sid: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                      />
                    </div>
                  )}
                </div>
              )}

              {config.sms_provider === "messagebird" && (
                <div className="space-y-3 pt-1">
                  <SecretInput
                    id="mb-key"
                    label="MessageBird Access Key"
                    value={config.messagebird_access_key}
                    onChange={(val) =>
                      setConfig((prev) => ({
                        ...prev,
                        messagebird_access_key: val,
                      }))
                    }
                    placeholder="live_..."
                    isSaved={savedMeta.has_messagebird_key}
                    maskedValue={savedMeta.messagebird_key_masked}
                  />
                  <div className="space-y-1.5">
                    <label htmlFor="mb-originator" className="text-xs font-medium text-zinc-300">
                      Originator / Sender
                    </label>
                    <input
                      id="mb-originator"
                      type="text"
                      placeholder="YourBrand"
                      value={config.messagebird_originator}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          messagebird_originator: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                </div>
              )}

              {config.sms_provider === "vonage" && (
                <div className="space-y-3 pt-1">
                  <div className="space-y-1.5">
                    <label htmlFor="vonage-key" className="text-xs font-medium text-zinc-300">
                      Vonage API Key
                    </label>
                    <input
                      id="vonage-key"
                      type="text"
                      required
                      placeholder="a1b2c3d4"
                      value={config.vonage_api_key}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          vonage_api_key: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                  <SecretInput
                    id="vonage-secret"
                    label="Vonage API Secret"
                    value={config.vonage_api_secret}
                    onChange={(val) =>
                      setConfig((prev) => ({ ...prev, vonage_api_secret: val }))
                    }
                    placeholder="Vonage secret"
                    isSaved={savedMeta.has_vonage_secret}
                    maskedValue={savedMeta.vonage_secret_masked}
                  />
                  <div className="space-y-1.5">
                    <label htmlFor="vonage-from" className="text-xs font-medium text-zinc-300">
                      From Sender Name / Number
                    </label>
                    <input
                      id="vonage-from"
                      type="text"
                      placeholder="YourBrand"
                      value={config.vonage_from}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, vonage_from: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                </div>
              )}

              {config.sms_provider === "textlocal" && (
                <div className="space-y-3 pt-1">
                  <SecretInput
                    id="textlocal-key"
                    label="Textlocal API Key"
                    value={config.textlocal_api_key}
                    onChange={(val) =>
                      setConfig((prev) => ({ ...prev, textlocal_api_key: val }))
                    }
                    placeholder="Textlocal API Key"
                    isSaved={savedMeta.has_textlocal_key}
                    maskedValue={savedMeta.textlocal_key_masked}
                  />
                  <div className="space-y-1.5">
                    <label htmlFor="textlocal-sender" className="text-xs font-medium text-zinc-300">
                      DLT Sender ID
                    </label>
                    <input
                      id="textlocal-sender"
                      type="text"
                      placeholder="TXTLCL"
                      value={config.textlocal_sender}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          textlocal_sender: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#111111] border border-[#262626] text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-[#7950EE]"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Inline Status / Notice / Error & Save CTA */}
          {endpointNotice && !error && (
            <div className="rounded-lg border border-[#262626] bg-[#0A0A0A] px-4 py-3 flex items-start gap-2.5 text-xs text-[#A3A3A3]">
              <ShieldCheck className="size-4 shrink-0 mt-0.5 text-[#D4D4D4]" />
              <span>{endpointNotice}</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 flex items-start gap-2.5 text-xs text-rose-300"
            >
              <AlertCircle className="size-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {statusMessage && (
            <div
              role="status"
              className="rounded-lg border border-[#2E2E2E] bg-[#0A0A0A] px-4 py-3 flex items-center gap-2 text-xs text-[#F5F5F5]"
            >
              <Check className="size-4 shrink-0 text-emerald-400" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1C1C1C]">
            <p className="text-[11px] font-mono text-[#737373]">
              Custom provider selections apply per tenant on /api/auth/otp/send &amp; /verify.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-xs font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Saving configuration...</span>
                </>
              ) : (
                <>
                  <Save className="size-3.5" />
                  <span>Save Delivery Providers</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
