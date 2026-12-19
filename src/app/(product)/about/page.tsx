import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "About | ArcOps Cloud",
};

const PRODUCTS = [
  {
    index: "01",
    name: "DBMux",
    role: "Multi-Engine Database Layer",
    desc: "Postgres, MySQL, SQLite, MongoDB, Redis, and Vector behind one unified connection, separated by API key.",
    href: "/dbmux",
  },
  {
    index: "02",
    name: "BuckStream",
    role: "Private Media & File Storage",
    desc: "Fast private storage for images, videos, documents, and files, scoped cleanly to Sandbox or Production.",
    href: "/buckstream",
  },
  {
    index: "03",
    name: "Frontedge",
    role: "Direct Production Deploys",
    desc: "Direct and connected GitHub deploys to production with automatic HTTPS.",
    href: "/frontedge",
  },
  {
    index: "04",
    name: "ArcAuth",
    role: "Auth, Checkout & API Keys",
    desc: "Google, GitHub, Email & Mobile OTPs, Stripe or Razorpay Checkout API, and scoped sandbox, public, and admin keys.",
    href: "/arcauth",
  },
  {
    index: "05",
    name: "Paperplane",
    role: "Email & Mobile OTP Engine",
    desc: "Built-in Email and Mobile OTP delivery with $0 verification fees.",
    href: "/paperplane",
  },
  {
    index: "06",
    name: "Pricing & Quotas",
    role: "Managed & Self-Host Plans",
    desc: "Compare Hobby ($0), Pro ($19/mo annual), Premium ($49/mo annual), and Enterprise plans.",
    href: "/pricing",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-16 pb-24 space-y-20">
        {/* Header */}
        <section className="space-y-6 pb-14">
          <div className="text-xs font-medium text-[#737373]">
            About ArcOps Cloud
          </div>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#F5F5F5] leading-[1.06] max-w-3xl">
            1-Click Cloud for AI agents and humans
          </h1>
          <p className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-2xl">
            ArcOps Cloud unifies multi-engine databases, private media storage, auth and checkout APIs, and direct production deploys behind one Go stack, available as a managed cloud or single-container self-host.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
            >
              <span>View Pricing</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-[#F5F5F5] text-sm font-medium transition-colors"
            >
              <span>Open Console</span>
            </Link>
          </div>
        </section>

        {/* Platform Primitives */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
              What makes up ArcOps Cloud
            </h2>
            <p className="text-sm text-[#A3A3A3]">
              Five focused services under one predictable cloud subscription, or free open-source self-hosting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#262626]">
            {PRODUCTS.map((p) => (
              <Link
                key={p.name}
                href={p.href}
                className="group p-6 border-r border-b border-[#262626] bg-[#000000] hover:bg-[#0A0A0A] transition-colors flex flex-col justify-between gap-6"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#737373]">
                    <span>{p.index}</span>
                    <ArrowRight className="size-3.5 text-[#737373] group-hover:text-[#F5F5F5] transition-colors" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#F5F5F5] text-base">{p.name}</div>
                    <div className="text-xs text-[#A3A3A3] mt-0.5">{p.role}</div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Team / Leadership */}
        <section id="team" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
              Engineering &amp; Leadership
            </h2>
            <p className="text-sm text-[#A3A3A3]">
              Architected with a focus on lean, predictable, high-throughput cloud infrastructure.
            </p>
          </div>

          <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex items-center gap-3.5">
                <div className="size-11 rounded-lg bg-[#000000] border border-[#262626] flex items-center justify-center font-mono font-medium text-sm text-[#F5F5F5]">
                  PS
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#F5F5F5]">Prasoon Sharma</h3>
                  <p className="text-xs text-[#A3A3A3]">
                    Founder &amp; Lead Systems Architect &middot; ArcOps Cloud
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#A3A3A3] max-w-xl leading-relaxed pt-1">
                Architecting ArcOps Cloud&apos;s Go gateway, DBMux database layer, BuckStream private storage broker, Frontedge edge deployer, ArcAuth identity service, and Paperplane OTP engine.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
              <a
                href="https://www.linkedin.com/in/parthtiw710/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg border border-[#262626] bg-[#000000] hover:border-[#404040] text-xs font-mono text-[#F5F5F5] transition-colors"
              >
                <span>LinkedIn / parthtiw710</span>
                <ExternalLink className="size-3.5 text-[#A3A3A3]" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg border border-[#262626] bg-[#000000] hover:border-[#404040] text-xs font-mono text-[#F5F5F5] transition-colors"
              >
                <span>support@arcopscloud.in</span>
                <Mail className="size-3.5 text-[#A3A3A3]" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
