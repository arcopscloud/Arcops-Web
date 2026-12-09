"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileArchive, Film, Lock, Zap } from "lucide-react";

const SPLIT_PATHS = [
  {
    label: "Small files (<= 5 MB)",
    target: "Streamed through Go broker -> Private bucket",
    detail: "Authenticated by scoped Bearer token; zero public bucket exposure.",
    icon: <Lock className="size-4 text-emerald-300" />,
  },
  {
    label: "Large files (> 5 MB)",
    target: "15-min pre-signed S3 / GCS upload URL",
    detail: "Bypasses broker bandwidth while keeping bucket credentials private.",
    icon: <Film className="size-4 text-sky-300" />,
  },
  {
    label: "Static site ZIPs",
    target: "Decompressed to RAM -> RWMutex hot-swap",
    detail: "Served from memory under wildcard subdomains (*.yourdomain.com).",
    icon: <FileArchive className="size-4 text-[#a98ef7]" />,
  },
];

const CAPABILITIES = [
  {
    title: "Zero public ACLs",
    body: "Keep AWS S3, Google Cloud Storage, Cloudflare R2, and Backblaze B2 completely private while brokering uploads and reads.",
  },
  {
    title: "Zero-downtime RAM hot-swaps",
    body: "New site ZIPs prime in memory and swap atomically via Go RWMutex so active traffic never hits a half-deployed state.",
  },
  {
    title: "Keyless IAM & Garage S3",
    body: "Authenticate via AWS IAM task roles or GCP ADC in production, or spin up an automatic local Garage S3 container in Docker.",
  },
];

export function BuckStreamPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-olive-950 text-zinc-100 font-sans antialiased selection:bg-[#7950ee] selection:text-white">
      {/* Screen 1: Full-Viewport Hero + Smart Routing Flow */}
      <section className="min-h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-white leading-[1.05]">
              Private buckets, publicly brokered at RAM speed.
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
              BuckStream brokers small uploads, issues 15-minute pre-signed URLs for large files, and serves decompressed static site ZIPs straight from memory in a 10 MB Go binary.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/buckstream-console"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 active:scale-[0.98] text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee]"
              >
                <span>Open storage console</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-medium text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee] rounded"
              >
                View storage tiers
              </Link>
            </div>
          </div>

          {/* Smart 3-Lane Broker Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-white/[0.03] to-[#0c0c10] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pb-1">
                <span className="flex items-center gap-2 text-white font-semibold">
                  <Zap className="size-3.5 text-[#a98ef7]" />
                  <span>BuckStream Broker</span>
                </span>
                <span>Public ACLs: Disabled</span>
              </div>

              <div className="space-y-3">
                {SPLIT_PATHS.map((path, idx) => (
                  <div
                    key={path.label}
                    className="relative rounded-xl border border-zinc-800/80 bg-[#0c0c10] p-4 overflow-hidden"
                  >
                    <motion.div
                      aria-hidden="true"
                      className="absolute top-0 left-0 h-px w-20 bg-gradient-to-r from-transparent via-[#7950ee] to-transparent"
                      animate={{ x: ["-20%", "420%"] }}
                      transition={{
                        duration: 2.8,
                        delay: idx * 0.6,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-xs font-semibold text-white">
                        {path.icon}
                        <span>{path.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-[#c4b5fd]">{path.target}</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1.5">{path.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Screen 2: Three-Column Architecture */}
      <section className="border-t border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="rounded-2xl border border-zinc-800/80 bg-[#0c0c10] p-7 space-y-3 hover:-translate-y-0.5 transition-transform"
            >
              <h2 className="text-lg font-semibold text-white">{cap.title}</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">{cap.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
