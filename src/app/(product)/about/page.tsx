import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  HardDrive,
  Globe,
  ShieldCheck,
  ExternalLink,
  Mail,
} from "lucide-react";

const PRODUCTS = [
  {
    name: "DBMux",
    role: "Multi-Store Database Proxy",
    desc: "HTTP/2 multiplexing and automatic RLS across PostgreSQL, MongoDB, Qdrant Vector, and Redis.",
    href: "/dbmux",
    icon: Database,
  },
  {
    name: "BuckStream",
    role: "Private Cloud Storage Broker",
    desc: "Stream and upload files to private S3/R2/GCS buckets without exposing bucket credentials.",
    href: "/buckstream",
    icon: HardDrive,
  },
  {
    name: "Frontedge",
    role: "Edge + Serverless Hosting",
    desc: "Single-origin static edge delivery paired with serverless APIs and 1-click ZIP/Git deploys.",
    href: "/frontedge",
    icon: Globe,
  },
  {
    name: "ArcAuth",
    role: "Identity, OTP & Billing",
    desc: "Drop-in passwordless OTP, OAuth, JWT session claims, and multi-tenant billing out of the box.",
    href: "/arcauth",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-olive-950 text-zinc-100 font-sans antialiased selection:bg-[#7950ee] selection:text-white">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 space-y-16">
        {/* Header */}
        <section className="space-y-5 border-b border-zinc-800/80 pb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-zinc-800 bg-[#0c0c10] text-xs font-mono text-[#a98ef7]">
            <span>ABOUT ARCOPS CLOUD</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-100 leading-[1.08] max-w-3xl">
            One unified backend platform.{" "}
            <span className="text-[#9d7cf4]">Zero cloud glue.</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
            Arcops Cloud builds developer infrastructure that replaces fragmented database pools, private S3 brokers, auth/OTP services, and fullstack hosting glue with a single low-latency gateway and SDK—available as a self-hosted stack or managed cloud.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7950ee] hover:bg-[#6a41df] text-white text-sm font-medium transition-colors"
            >
              <span>View Pricing &amp; Business Model</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-[#0c0c10] hover:border-zinc-700 text-zinc-200 text-sm font-medium transition-colors"
            >
              <span>Open Console</span>
            </Link>
          </div>
        </section>

        {/* Business Model & Platform */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
              How Arcops Cloud Works
            </h2>
            <p className="text-sm text-zinc-400">
              Four core infrastructure primitives under one flat, predictable SaaS &amp; usage-based model.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PRODUCTS.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.name}
                  href={p.href}
                  className="group rounded-xl border border-zinc-800 bg-[#0c0c10] hover:border-zinc-600 p-5 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-lg bg-olive-950 border border-zinc-800 flex items-center justify-center text-[#a98ef7]">
                          <Icon className="size-4" />
                        </span>
                        <div>
                          <div className="font-semibold text-zinc-100 text-sm">{p.name}</div>
                          <div className="text-[11px] font-mono text-zinc-400">{p.role}</div>
                        </div>
                      </div>
                      <ArrowRight className="size-4 text-zinc-500 group-hover:text-zinc-200 transition-colors" />
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Team / Leadership */}
        <section id="team" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
              Leadership &amp; Engineering
            </h2>
            <p className="text-sm text-zinc-400">
              Built by engineers focused on high-throughput serverless systems and developer ergonomics.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0c0c10] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-full bg-[#7950ee]/20 border border-[#7950ee]/40 flex items-center justify-center font-mono font-bold text-[#a98ef7]">
                  PS
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    Prasoon Sharma
                  </h3>
                  <p className="text-xs font-mono text-[#a98ef7]">
                    Founder &amp; Lead Systems Architect • Arcops Cloud
                  </p>
                </div>
              </div>
              <p className="text-sm text-zinc-400 max-w-xl leading-relaxed pt-1">
                Architecting Arcops Cloud&apos;s multi-tenant Go/Rust gateway, DBMux connection multiplexer, BuckStream storage broker, and Paperplane OTP delivery engine.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
              <a
                href="https://www.linkedin.com/in/parthtiw710/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg border border-zinc-800 bg-olive-950 hover:border-[#7950ee] text-xs font-mono text-zinc-200 transition-colors"
              >
                <span>LinkedIn / parthtiw710</span>
                <ExternalLink className="size-3.5 text-[#a98ef7]" />
              </a>
              <a
                href="https://github.com/parthtiw710"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg border border-zinc-800 bg-olive-950 hover:border-zinc-600 text-xs font-mono text-zinc-300 transition-colors"
              >
                <span>GitHub / parthtiw710</span>
                <ExternalLink className="size-3.5 text-zinc-400" />
              </a>
              <a
                href="https://x.com/parthtiw710"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-lg border border-zinc-800 bg-olive-950 hover:border-zinc-600 text-xs font-mono text-zinc-300 transition-colors"
              >
                <span>X / @parthtiw710</span>
                <ExternalLink className="size-3.5 text-zinc-400" />
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="rounded-xl border border-zinc-800 bg-[#0c0c10] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24"
        >
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-zinc-100">Contact Arcops Cloud</h2>
            <p className="text-sm text-zinc-400">
              Enterprise VPC deployments, partnerships, or support inquiries.
            </p>
          </div>
          <a
            href="mailto:parthtiw710@arcopscloud.in"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-olive-950 hover:border-zinc-600 text-xs font-mono text-zinc-200 shrink-0"
          >
            <Mail className="size-3.5 text-[#a98ef7]" />
            <span>parthtiw710@arcopscloud.in</span>
          </a>
        </section>
      </main>
    </div>
  );
}

