"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Database, HardDrive, Layers, Search, Zap } from "lucide-react";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";

const ENGINE_LANES = [
  { name: "PostgreSQL", detail: "SQL + SET LOCAL RLS", icon: <Database className="size-4 text-sky-300" /> },
  { name: "MySQL", detail: "Isolated driver pool", icon: <Cpu className="size-4 text-cyan-300" /> },
  { name: "SQLite", detail: "Embedded WAL mode", icon: <HardDrive className="size-4 text-zinc-200" /> },
  { name: "MongoDB", detail: "BSON + user_id merge", icon: <Layers className="size-4 text-emerald-300" /> },
  { name: "Redis / Valkey", detail: "KV + PubSub", icon: <Zap className="size-4 text-amber-300" /> },
  { name: "Vector", detail: "Qdrant / pgvector", icon: <Search className="size-4 text-[#c4b5fd]" /> },
];

export function DBMuxPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-olive-950 text-zinc-100 font-sans antialiased selection:bg-[#7950ee] selection:text-white">
      {/* Screen 1: Full-Viewport Hero + HTTP/2 Multiplexer Diagram */}
      <section className="min-h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-white leading-[1.05]">
              Six database engines over one HTTP/2 socket.
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
              DBMux routes ConnectRPC queries from browsers and microservices into isolated PostgreSQL, MySQL, SQLite, MongoDB, Redis, and Vector pools with zero client drivers.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/tables"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-zinc-950 hover:bg-zinc-200 active:scale-[0.98] text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee]"
              >
                <span>Open table explorer</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/schema-visualizer"
                className="text-sm font-medium text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950ee] rounded"
              >
                Schema visualizer
              </Link>
            </div>
          </div>

          {/* Multiplexer Flow Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800/90 bg-gradient-to-b from-white/[0.03] to-[#0c0c10] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span>ConnectRPC / HTTP/2</span>
                <span className="text-[#c4b5fd]">Single TCP Socket</span>
              </div>

              <div className="relative h-1.5 rounded-full bg-zinc-900 overflow-hidden">
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-24 rounded-full bg-gradient-to-r from-transparent via-[#7950ee] to-transparent"
                  animate={{ x: ["-40%", "380%"] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {ENGINE_LANES.map((eng) => (
                  <div
                    key={eng.name}
                    className="rounded-xl border border-zinc-800/80 bg-[#0c0c10] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      {eng.icon}
                      <span>{eng.name}</span>
                    </div>
                    <div className="text-[11px] text-zinc-400">{eng.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Screen 2: Orbit Hub + Architectural Guarantees */}
      <section className="border-t border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative flex h-[280px] w-full items-center justify-center overflow-hidden">
            <div className="z-10 flex size-16 items-center justify-center rounded-full border border-[#7950ee]/50 bg-[#7950ee]/15 text-xs font-semibold text-white">
              DBMux
            </div>
            <OrbitingCircles iconSize={36} radius={92} duration={24}>
              <div className="flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-[#0c0c10] text-sky-300">
                <Database className="size-4" />
              </div>
              <div className="flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-[#0c0c10] text-cyan-300">
                <Cpu className="size-4" />
              </div>
              <div className="flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-[#0c0c10] text-zinc-200">
                <HardDrive className="size-4" />
              </div>
              <div className="flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-[#0c0c10] text-emerald-300">
                <Layers className="size-4" />
              </div>
              <div className="flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-[#0c0c10] text-amber-300">
                <Zap className="size-4" />
              </div>
              <div className="flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-[#0c0c10] text-[#c4b5fd]">
                <Search className="size-4" />
              </div>
            </OrbitingCircles>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-zinc-800/80 bg-[#0c0c10] p-6 space-y-2 hover:-translate-y-0.5 transition-transform">
              <h2 className="text-base font-semibold text-white">Engine isolation</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Dedicated driver pools per category ensure saturation in one database never degrades Redis, SQLite, or MongoDB traffic.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800/80 bg-[#0c0c10] p-6 space-y-2 hover:-translate-y-0.5 transition-transform">
              <h2 className="text-base font-semibold text-white">Gateway Row Level Security</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Injects SET LOCAL JWT claims for PostgreSQL and merges user_id filters and key namespaces for MongoDB and Redis.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800/80 bg-[#0c0c10] p-6 space-y-2 hover:-translate-y-0.5 transition-transform">
              <h2 className="text-base font-semibold text-white">Cloud IAM metadata auth</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Resolves IMDS credentials automatically across AWS, GCP, Azure, and Kubernetes via AUTH_PROVIDER=auto.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800/80 bg-[#0c0c10] p-6 space-y-2 hover:-translate-y-0.5 transition-transform">
              <h2 className="text-base font-semibold text-white">Zero client drivers</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Ship a single ConnectRPC client in browsers or edge workers instead of bundling heavy native database drivers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
