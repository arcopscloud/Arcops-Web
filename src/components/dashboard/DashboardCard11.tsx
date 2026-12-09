"use client";

import React from "react";
import { useDatabaseQuotaQuery } from "@/hooks/use-arcops-queries";
import Link from "next/link";

export function DashboardCard11() {
  // Tier 1 Query: Loaded on dashboard mount, cached for /database-config
  const { data: quotaData, isLoading: loading } = useDatabaseQuotaQuery();

  const leases = quotaData?.activeLeases ?? 0;
  const quotas = quotaData?.quotas ?? [];
  const pgPct = quotaData?.pgPct ?? 0;
  const redisPct = quotaData?.redisPct ?? 0;

  return (
    <div className="flex flex-col col-span-full xl:col-span-6 bg-black border border-zinc-800 rounded-lg transition-colors hover:border-zinc-700">
      <header className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-zinc-100 tracking-tight text-sm">
            Database Quotas &amp; Connection Pools
          </h2>
          {quotaData?.planName && (
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#7950ee]/15 text-[#a98ef7] border border-[#7950ee]/30">
              {quotaData.planName}
            </span>
          )}
        </div>
        <Link
          href="/database-config"
          className="text-xs font-medium text-[#a98ef7] hover:text-zinc-100 transition-colors"
        >
          Manage &rarr;
        </Link>
      </header>

      {/* Big stat — real connection leases */}
      <div className="px-5 py-3.5">
        <div className="flex items-start gap-2.5">
          <div className="text-3xl font-bold text-zinc-100 tabular-nums">
            {loading ? "—" : leases}
          </div>
          <div className="mt-1 text-xs font-semibold text-[#a98ef7] px-2.5 py-1 bg-[#7950ee]/15 border border-[#7950ee]/30 rounded-md whitespace-nowrap">
            Active Connection Leases
          </div>
        </div>
      </div>

      {/* Stacked progress bar with real dynamic percentages */}
      <div className="px-5 pb-2">
        <div className="w-full h-2.5 bg-black border border-zinc-800 rounded-full overflow-hidden flex">
          <div
            className="bg-[#7950ee] h-full transition-all duration-500"
            style={{ width: `${Math.max(pgPct > 0 ? 2 : 0, pgPct)}%` }}
            title={`PostgreSQL: ${pgPct}%`}
          />
          <div
            className="bg-sky-500 h-full transition-all duration-500"
            style={{ width: `${redisPct}%` }}
            title={`Redis: ${redisPct}%`}
          />
          <div className="bg-zinc-900/80 h-full flex-1" />
        </div>
      </div>

      {/* Quota legend rows — dynamically bound to user's plan and real DB sizes */}
      <div className="p-5 pt-3 space-y-2.5 grow">
        {loading ? (
          <div className="text-xs text-zinc-400 font-mono py-2">
            Loading database quotas…
          </div>
        ) : (
          quotas.map((q) => (
            <div key={q.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`size-2.5 rounded-full ${q.dotColor} shrink-0`} />
                <span className="font-medium text-zinc-100 truncate">{q.name}</span>
              </div>
              <span className="font-mono text-zinc-400 shrink-0 ml-2 whitespace-nowrap">
                {q.used} / {q.total} ({q.pct}%)
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DashboardCard11;
