"use client";

import React from "react";
import { useDatabaseQuotaQuery } from "@/hooks/use-arcops-queries";
import Link from "next/link";

export function DashboardCard11() {
  const { data: quotaData, isLoading: loading } = useDatabaseQuotaQuery();

  const leases = quotaData?.activeLeases ?? 0;
  const quotas = quotaData?.quotas ?? [];
  const pgPct = quotaData?.pgPct ?? 0;
  const redisPct = quotaData?.redisPct ?? 0;

  return (
    <div className="group/card flex flex-col col-span-full xl:col-span-6 bg-[#07060A] border border-[#221D2D] rounded-xl transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#3B3152] hover:bg-[#0B0911] motion-safe:hover:-translate-y-0.5">
      <header className="px-5 py-3.5 border-b border-[#181421] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-[#F4F2F8] tracking-[-0.015em] text-sm">
            Database Quotas &amp; Connection Pools
          </h2>
          {quotaData?.planName && (
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#141020] text-[#DCD0FC] border border-[#342B47]">
              {quotaData.planName}
            </span>
          )}
        </div>
        <Link
          href="/database-config"
          className="arc-link text-xs font-medium text-[#9B93AD] hover:text-[#DCD0FC]"
        >
          Manage &rarr;
        </Link>
      </header>

      <div className="px-5 py-4">
        <div className="flex items-baseline gap-2.5 flex-wrap">
          <div className="text-3xl font-semibold tracking-[-0.03em] text-[#F4F2F8] tabular-nums">
            {loading ? "..." : leases}
          </div>
          <div className="text-xs font-medium text-[#9B93AD] px-2.5 py-0.5 bg-[#100D18] border border-[#221D2D] rounded-md whitespace-nowrap">
            Active connection leases
          </div>
        </div>
      </div>

      <div className="px-5 pb-2">
        <div className="w-full h-2 bg-[#100D18] border border-[#221D2D] rounded-full overflow-hidden flex">
          <div
            className="bg-gradient-to-r from-[#7950EE] to-[#B99DF7] h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${Math.max(pgPct > 0 ? 2 : 0, pgPct)}%` }}
            title={`PostgreSQL: ${pgPct}%`}
          />
          <div
            className="bg-[#D884B8]/80 h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${redisPct}%` }}
            title={`Redis: ${redisPct}%`}
          />
          <div className="bg-transparent h-full flex-1" />
        </div>
      </div>

      <div className="p-5 pt-3 space-y-2.5 grow">
        {loading ? (
          <div className="text-xs text-[#7A728B] font-mono py-2">
            Loading database quotas...
          </div>
        ) : (
          quotas.map((q) => (
            <div key={q.name} className="flex items-center justify-between text-xs py-0.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`size-2 rounded-full ${q.dotColor} shrink-0`} />
                <span className="font-medium text-[#F4F2F8] truncate">{q.name}</span>
              </div>
              <span className="font-mono text-[#9B93AD] shrink-0 ml-2 whitespace-nowrap tabular-nums">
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
