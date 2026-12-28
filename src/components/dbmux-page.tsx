"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DBMuxManifoldHeroDiagram,
  ExplodedDBMuxStack,
  type DBWaferId,
} from "@/components/dbmux-manifold";
import { DBMuxWorkbench } from "@/components/dbmux-workbench";

const STACK_LAYERS: {
  id: DBWaferId;
  index: string;
  title: string;
  desc: string;
}[] = [
  {
    id: "l01",
    index: "01",
    title: "One API",
    desc: "Query any engine through one pooled connection",
  },
  {
    id: "l02",
    index: "02",
    title: "Key-separated Sandbox & Prod",
    desc: "Sandbox keys stay isolated from live production tables",
  },
  {
    id: "l03",
    index: "03",
    title: "Managed or bring your own DB",
    desc: "Managed Postgres & Redis included, or attach MongoDB, MySQL, SQLite, external Postgres, or Vector",
  },
];

export function DBMuxPage() {
  const [activeLayer, setActiveLayer] = useState<DBWaferId>("l01");

  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased overflow-x-clip">
      {/* SECTION 1: HERO + MINIMALIST DATABASE MANIFOLD */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 sm:pt-24 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[#737373]">DBMux</p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.036em] leading-[1.07] text-[#F5F5F5]">
              Every database engine, one connection
            </h1>

            <p className="text-[15px] sm:text-base leading-[1.65] text-[#A3A3A3] max-w-[54ch]">
              Managed Postgres &amp; Redis KV are included with your plan out of
              the box, alongside built-in Queue, Pub/Sub, State, Secrets, and
              Cron. Bring your own MongoDB, MySQL, SQLite, external Postgres, or
              Vector anytime, separated by API key.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <Link
                href="/tables"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-sm font-medium transition-colors"
              >
                <span>Open table explorer</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/schema-visualizer"
                className="text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
              >
                Schema visualizer &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DBMuxManifoldHeroDiagram />
          </div>
        </div>

        {/* Built-in Messaging & Coordination Primitives */}
        <div className="mt-14 pt-8 border-t border-[#1C1C1C] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {[
            { name: "Queue", desc: "Background jobs & retries" },
            { name: "Pub/Sub", desc: "Realtime topic streaming" },
            { name: "State", desc: "Persistent key-value state" },
            { name: "Secrets", desc: "Scoped runtime env config" },
            { name: "Cron", desc: "Scheduled tasks & triggers" },
          ].map((item) => (
            <div key={item.name} className="space-y-1">
              <p className="text-sm font-medium text-[#F5F5F5]">{item.name}</p>
              <p className="text-xs text-[#737373] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: KEY ISOLATION SCHEMATIC */}
      <section className="bg-[#000000] border-t border-[#141414]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <ExplodedDBMuxStack
                activeLayer={activeLayer}
                onSelectLayer={setActiveLayer}
              />
            </div>

            <div className="lg:col-span-5 space-y-7">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#737373]">Isolation</p>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
                  Three simple layers protect your data
                </h2>
              </div>

              <div className="divide-y divide-[#1C1C1C] border-t border-b border-[#1C1C1C]">
                {STACK_LAYERS.map((layer) => {
                  const isSel = activeLayer === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      onMouseEnter={() => setActiveLayer(layer.id)}
                      aria-pressed={isSel}
                      className={`w-full text-left py-4 pl-4 border-l-2 transition-colors cursor-pointer space-y-1 ${
                        isSel
                          ? "border-[#7950EE]"
                          : "border-[#1C1C1C] hover:border-[#2E2E2E]"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <span
                          className={`font-mono text-xs ${
                            isSel ? "text-[#F5F5F5]" : "text-[#737373]"
                          }`}
                        >
                          {layer.index}
                        </span>
                        <span
                          className={
                            isSel ? "text-[#F5F5F5]" : "text-[#A3A3A3]"
                          }
                        >
                          {layer.title}
                        </span>
                      </div>
                      <p className="text-xs text-[#737373] leading-relaxed">
                        {layer.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CLEAN TABLE & QUERY PREVIEW + NEXT CTA */}
      <section className="bg-[#000000] border-t border-[#141414]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24 space-y-12">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-medium text-[#737373]">Live data</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.12] text-[#F5F5F5]">
              Browse tables and run quick queries
            </h2>
          </div>

          <DBMuxWorkbench />

          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[#A3A3A3]">
              Need private storage for images, videos, and PDFs? Add BuckStream
              with the same API key.
            </p>
            <Link
              href="/buckstream"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors shrink-0"
            >
              <span>Next: BuckStream</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
