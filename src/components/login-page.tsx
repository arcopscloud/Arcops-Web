"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { SiGithub, SiGoogle } from "react-icons/si";
import { GATEWAY_URL } from "../config";

function sanitizeRedirect(raw: string | null): string {
  if (raw && raw.startsWith("/") && !raw.startsWith("//") && !raw.startsWith("/\\")) {
    return raw;
  }
  return "/dashboard";
}

export function LoginPage() {
  const router = useRouter();

  // Form states
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);

  // Redirect & status states
  const [safeRedirect, setSafeRedirect] = useState("/dashboard");
  const [sessionExpired, setSessionExpired] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const params = new URLSearchParams(window.location.search);
      const nextPath = sanitizeRedirect(params.get("redirect"));
      setSafeRedirect(nextPath);

      const isExpired = params.get("expired") === "true";
      if (isExpired) {
        setSessionExpired(true);
        return;
      }

      // If user is already logged in, redirect to sanitized target
      const hasToken =
        localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
      if (hasToken) {
        router.replace(nextPath);
      }
    });
    return () => {
      active = false;
    };
  }, [router]);

  // Handle Send OTP
  const handleSendOTP = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!email) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const res = await fetch(`${GATEWAY_URL}/api/auth/otp/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ target: email, type: "email" }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || "Failed to send OTP code");
      }

      setOtpSent(true);
      setIsNewUser(!!data.is_new_user);
      setSuccess(
        data.is_new_user
          ? `New registration for ${email}! 6-Digit OTP code sent to your email.`
          : `Welcome back! 6-Digit OTP code sent to ${email}.`,
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send OTP code");
    } finally {
      setLoading(false);
    }
  };

  // Handle Verify OTP
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 6) {
      setError("Please enter the 6-digit OTP code sent to your email.");
      return;
    }

    if (isNewUser && !fullName.trim()) {
      setError("Please enter your Full Name to complete registration.");
      return;
    }

    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const res = await fetch(`${GATEWAY_URL}/api/auth/authenticate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          method: "otp",
          target: email,
          code: otpCode,
          full_name: isNewUser ? fullName : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || "OTP verification failed");
      }

      if (data.token) {
        localStorage.setItem("arcauth_token", data.token);
        localStorage.setItem("authx_token", data.token);
        if (data.user) {
          localStorage.setItem("arcauth_user", JSON.stringify(data.user));
          localStorage.setItem("authx_user", JSON.stringify(data.user));
        }
        window.dispatchEvent(new Event("arcauth_login_success"));
        window.dispatchEvent(new Event("authx_login_success"));
        setSuccess(
          data.is_new_user
            ? "Account created successfully! Redirecting..."
            : "Logged in successfully! Redirecting...",
        );
        setTimeout(() => router.push(safeRedirect), 1000);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle Social OAuth Redirect
  const handleSocialOAuth = (provider: "github" | "google") => {
    const returnUrl = encodeURIComponent(`${window.location.origin}${safeRedirect}`);
    window.location.href = `${GATEWAY_URL}/api/auth/oauth/${provider}?redirect_url=${returnUrl}`;
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#000000] text-[#F5F5F5] flex flex-col justify-center items-center px-4 py-10 sm:py-14 font-sans">
      <div className="w-full max-w-md space-y-5">
        {/* In-flow back link spaced cleanly below sticky navbar */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Main Login Card */}
        <div className="w-full bg-[#111111] border border-[#262626] rounded-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center size-11 rounded-lg bg-[#7950EE]/15 border border-[#7950EE]/35 text-[#B28FF7] mb-3">
              <ShieldCheck className="size-5" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#F5F5F5]">
              Sign in to ArcOps Cloud
            </h1>
            <p className="text-sm text-[#A3A3A3] mt-1">1-Click Cloud Console</p>
          </div>

          {/* Session Expired Notice */}
          {sessionExpired && !error && !success && (
            <div
              role="status"
              className="mb-5 p-3 rounded-lg bg-[#000000] border border-amber-500/35 text-amber-300 text-xs flex items-center gap-2"
            >
              <Clock className="size-4 shrink-0" />
              <span>Your session expired. Please sign in again to continue.</span>
            </div>
          )}

          {/* Error / Success Notifications */}
          {error && (
            <div
              role="alert"
              className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs flex items-center gap-2"
            >
              <AlertCircle className="size-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div
              role="status"
              className="mb-5 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs flex items-center gap-2"
            >
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          {/* EMAIL OTP FORM */}
          <form onSubmit={otpSent ? handleVerifyOTP : handleSendOTP} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="text-xs font-medium text-[#D4D4D4] mb-1.5 flex items-center gap-1.5"
              >
                <Mail className="size-3.5 text-[#A3A3A3]" /> Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                disabled={otpSent}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#000000] border border-[#262626] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#737373] focus:outline-none focus:border-[#7950EE] transition-colors disabled:opacity-60"
              />
            </div>

            {/* Full Name field — ONLY appears when backend detects a new registration */}
            {otpSent && isNewUser && (
              <div>
                <label
                  htmlFor="login-full-name"
                  className="text-xs font-medium text-[#B28FF7] mb-1.5 flex items-center gap-1.5"
                >
                  <User className="size-3.5 text-[#B28FF7]" /> Full Name (New User Registration)
                </label>
                <input
                  id="login-full-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full bg-[#000000] border border-[#7950EE]/50 rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder-[#737373] focus:outline-none focus:border-[#7950EE] transition-colors"
                />
              </div>
            )}

            {otpSent && (
              <div>
                <label
                  htmlFor="login-otp-code"
                  className="text-xs font-medium text-[#F5F5F5] mb-1.5 flex items-center gap-1.5"
                >
                  <ShieldCheck className="size-3.5 text-[#B28FF7]" /> 6-Digit Email OTP Code
                </label>
                <input
                  id="login-otp-code"
                  type="text"
                  required
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  className="w-full bg-[#000000] border border-[#7950EE]/50 rounded-lg px-3.5 py-2.5 text-[#F5F5F5] placeholder-[#737373] focus:outline-none focus:border-[#7950EE] transition-colors text-center tracking-widest font-mono text-lg"
                />
                <div className="flex justify-between items-center mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setIsNewUser(false);
                      setOtpCode("");
                      setError(null);
                      setSuccess(null);
                    }}
                    className="text-[11px] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Change Email
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSendOTP()}
                    className="text-[11px] text-[#B28FF7] hover:text-[#F5F5F5] font-medium transition-colors cursor-pointer"
                  >
                    Resend Code
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7950EE] hover:bg-[#6940DE] text-white font-semibold py-2.5 px-4 rounded-lg transition-colors text-sm mt-2 disabled:opacity-50 cursor-pointer"
            >
              {loading
                ? "Processing..."
                : otpSent
                  ? isNewUser
                    ? "Complete Registration"
                    : "Verify Code & Sign In"
                  : "Send Email OTP"}
            </button>

            <p className="text-[11px] font-mono text-[#737373] text-center pt-1">
              OTPs delivered via{" "}
              <Link href="/paperplane" className="text-[#B28FF7] hover:underline">
                Paperplane
              </Link>
            </p>
          </form>

          {/* HORIZONTAL DIVIDER */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#262626]" />
            </div>
            <span className="relative bg-[#111111] px-3 text-xs text-[#A3A3A3] font-medium">
              Or continue with OAuth
            </span>
          </div>

          {/* SOCIAL LOGINS (Google & GitHub) */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleSocialOAuth("google")}
              title="Sign in with Google"
              className="flex-1 py-2.5 px-4 rounded-lg bg-[#000000] border border-[#262626] flex items-center justify-center gap-2.5 hover:bg-[#1C1C1C] hover:border-[#7950EE]/50 transition-colors cursor-pointer text-xs font-medium text-[#F5F5F5]"
            >
              <SiGoogle className="size-4 shrink-0 text-[#F5F5F5]" aria-hidden="true" />
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialOAuth("github")}
              title="Sign in with GitHub"
              className="flex-1 py-2.5 px-4 rounded-lg bg-[#000000] border border-[#262626] flex items-center justify-center gap-2.5 hover:bg-[#1C1C1C] hover:border-[#7950EE]/50 transition-colors cursor-pointer text-xs font-medium text-[#F5F5F5]"
            >
              <SiGithub className="size-4 shrink-0 text-[#F5F5F5]" aria-hidden="true" />
              <span>GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
