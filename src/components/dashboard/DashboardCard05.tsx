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
  backgroundColor: "#000000",
  borderColor: "#262626",
  fontSize: "11px",
  borderRadius: "6px",
  color: "#F5F5F5",
};

type MetricPoint = { time: string; reqs: number; latency: number };

export function DashboardCard05() {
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
    <div className="flex flex-col col-span-full xl:col-span-6 bg-[#000000] border border-[#262626] rounded-xl transition-colors hover:border-[#3A3A3A]">
      <header className="px-5 py-3.5 border-b border-[#1C1C1C] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-500" />
          <h2 className="font-semibold text-[#F5F5F5] tracking-tight text-sm">
            Gateway Throughput
          </h2>
        </div>
        <span className="text-xs font-mono text-[#737373]">
          HTTP/2
        </span>
      </header>

      <div className="px-5 py-3.5">
        <div className="flex items-baseline gap-2.5">
          <div className="text-3xl font-semibold tracking-tight text-[#F5F5F5] tabular-nums">
            {latest ? `${latest.reqs} req/s` : loading ? "..." : "0 req/s"}
          </div>
          {latest && prev2 && (
            <div
              className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                reqsDiff >= 0
                  ? "text-emerald-400 bg-[#0A0A0A] border border-[#262626]"
                  : "text-rose-400 bg-[#0A0A0A] border border-[#262626]"
              }`}
            >
              {reqsDiff >= 0 ? "+" : ""}{reqsDiff.toFixed(1)}%
            </div>
          )}
          {latest && (
            <span className="text-xs font-mono text-[#A3A3A3]">
              · P99 {latest.latency}ms
            </span>
          )}
        </div>
      </div>

      <div className="grow px-4 pb-4">
        <div className="w-full h-[200px]">
          {loading ? (
            <div className="h-full flex items-center justify-center text-xs text-[#737373] font-mono">
              Connecting to telemetry...
            </div>
          ) : data.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-[#737373] font-mono">
              No recent gateway traffic recorded
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -26, bottom: 0 }}>
                <defs>
                  <linearGradient id="gwGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7950EE" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#7950EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#737373" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#737373" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="reqs" stroke="#7950EE" strokeWidth={1.75} fill="url(#gwGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardCard05;
