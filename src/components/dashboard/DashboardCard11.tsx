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
    <div className="flex flex-col col-span-full xl:col-span-6 bg-[#000000] border border-[#262626] rounded-xl transition-colors hover:border-[#3A3A3A]">
      <header className="px-5 py-3.5 border-b border-[#1C1C1C] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-[#F5F5F5] tracking-tight text-sm">
            Database Quotas &amp; Connection Pools
          </h2>
          {quotaData?.planName && (
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#0A0A0A] text-[#D4D4D4] border border-[#262626]">
              {quotaData.planName}
            </span>
          )}
        </div>
        <Link
          href="/database-config"
          className="text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
        >
          Manage &rarr;
        </Link>
      </header>

      <div className="px-5 py-3.5">
        <div className="flex items-baseline gap-2.5">
          <div className="text-3xl font-semibold tracking-tight text-[#F5F5F5] tabular-nums">
            {loading ? "..." : leases}
          </div>
          <div className="text-xs font-medium text-[#A3A3A3] px-2.5 py-0.5 bg-[#0A0A0A] border border-[#262626] rounded-md whitespace-nowrap">
            Active connection leases
          </div>
        </div>
      </div>

      <div className="px-5 pb-2">
        <div className="w-full h-2 bg-[#0A0A0A] border border-[#222222] rounded-full overflow-hidden flex">
          <div
            className="bg-[#7950EE] h-full transition-all duration-500"
            style={{ width: `${Math.max(pgPct > 0 ? 2 : 0, pgPct)}%` }}
            title={`PostgreSQL: ${pgPct}%`}
          />
          <div
            className="bg-[#525252] h-full transition-all duration-500"
            style={{ width: `${redisPct}%` }}
            title={`Redis: ${redisPct}%`}
          />
          <div className="bg-transparent h-full flex-1" />
        </div>
      </div>

      <div className="p-5 pt-3 space-y-2.5 grow">
        {loading ? (
          <div className="text-xs text-[#737373] font-mono py-2">
            Loading database quotas...
          </div>
        ) : (
          quotas.map((q) => (
            <div key={q.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`size-2 rounded-full ${q.dotColor} shrink-0`} />
                <span className="font-medium text-[#F5F5F5] truncate">{q.name}</span>
              </div>
              <span className="font-mono text-[#A3A3A3] shrink-0 ml-2 whitespace-nowrap">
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
