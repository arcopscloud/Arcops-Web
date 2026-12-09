"use client";

import React, { useMemo } from "react";
import { useTelemetryMetricsQuery } from "@/hooks/use-arcops-queries";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const tooltipStyle = {
  backgroundColor: "var(--color-olive-950)",
  borderColor: "var(--color-olive-800)",
  fontSize: "11px",
  borderRadius: "6px",
  color: "var(--color-olive-100)",
};

type MetricPoint = { time: string; reqs: number; latency: number };

export function DashboardCard05() {
  // Real live telemetry metrics query from database (polled cleanly via TanStack Query)
  const { data: telemetry, isLoading: loading } = useTelemetryMetricsQuery();

  const data: MetricPoint[] = useMemo(() => {
    if (!telemetry?.throughput || telemetry.throughput.length === 0) return [];
    return telemetry.throughput.map((t, i) => ({
      time: t.time,
      reqs: t.reqs,
      latency: telemetry.latency?.[i]?.ms ?? 0,
    }));
  }, [telemetry]);

  const latest = data[data.length - 1];
  const prev2 = data[data.length - 2];
  const reqsDiff = latest && prev2 ? ((latest.reqs - prev2.reqs) / (prev2.reqs || 1)) * 100 : 0;

  return (
    <div className="flex flex-col col-span-full xl:col-span-6 bg-black border border-zinc-800 rounded-lg transition-colors hover:border-zinc-700">
      <header className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-500" />
          <h2 className="font-semibold text-zinc-100 tracking-tight text-sm">
            Gateway Throughput
          </h2>
        </div>
        <span className="text-xs font-mono text-zinc-400">
          HTTP/2
        </span>
      </header>

      {/* Stat row — real req/s & real latency */}
      <div className="px-5 py-3.5">
        <div className="flex items-start gap-2.5">
          <div className="text-3xl font-bold text-zinc-100 tabular-nums">
            {latest ? `${latest.reqs} req/s` : loading ? "—" : "0 req/s"}
          </div>
          {latest && prev2 && (
            <div
              className={`mt-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                reqsDiff >= 0
                  ? "text-emerald-400 bg-zinc-900 border border-zinc-700"
                  : "text-rose-400 bg-zinc-900 border border-zinc-700"
              }`}
            >
              {reqsDiff >= 0 ? "+" : ""}{reqsDiff.toFixed(1)}%
            </div>
          )}
          {latest && (
            <span className="mt-1 text-xs font-mono text-zinc-400">
              · P99 {latest.latency}ms
            </span>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="grow px-4 pb-4">
        <div className="w-full h-[200px]">
          {loading ? (
            <div className="h-full flex items-center justify-center text-xs text-zinc-500 font-mono">
              Connecting to telemetry…
            </div>
          ) : data.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-zinc-500 font-mono">
              No recent gateway traffic recorded
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -26, bottom: 0 }}>
                <defs>
                  <linearGradient id="gwGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7950ee" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#7950ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="reqs" stroke="#7950ee" strokeWidth={2} fill="url(#gwGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardCard05;
