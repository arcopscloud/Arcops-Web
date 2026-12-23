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
  backgroundColor: "#09080E",
  borderColor: "#342B47",
  fontSize: "11px",
  borderRadius: "8px",
  color: "#F4F2F8",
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
    <div className="group/card flex flex-col col-span-full xl:col-span-6 bg-[#07060A] border border-[#221D2D] rounded-xl transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#3B3152] hover:bg-[#0B0911] motion-safe:hover:-translate-y-0.5">
      <header className="px-5 py-3.5 border-b border-[#181421] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-gradient-to-r from-[#B99DF7] to-[#D884B8]" />
          <h2 className="font-semibold text-[#F4F2F8] tracking-[-0.015em] text-sm">
            Gateway Throughput
          </h2>
        </div>
        <span className="text-[11px] font-mono text-[#7A728B] px-2 py-0.5 rounded bg-[#100D18] border border-[#221D2D]">
          HTTP/2
        </span>
      </header>

      <div className="px-5 py-4">
        <div className="flex items-baseline gap-2.5 flex-wrap">
          <div className="text-3xl font-semibold tracking-[-0.03em] text-[#F4F2F8] tabular-nums">
            {latest ? `${latest.reqs} req/s` : loading ? "..." : "0 req/s"}
          </div>
          {latest && prev2 && (
            <div
              className={`text-xs font-medium px-2 py-0.5 rounded-md tabular-nums ${
                reqsDiff >= 0
                  ? "text-emerald-400 bg-[#0E0C14] border border-[#221D2D]"
                  : "text-[#F0B4D6] bg-[#140E16] border border-[#D884B8]/30"
              }`}
            >
              {reqsDiff >= 0 ? "+" : ""}{reqsDiff.toFixed(1)}%
            </div>
          )}
          {latest && (
            <span className="text-xs font-mono text-[#9B93AD]">
              · P99 {latest.latency}ms
            </span>
          )}
        </div>
      </div>

      <div className="grow px-4 pb-4">
        <div className="w-full h-[200px]">
          {loading ? (
            <div className="h-full flex items-center justify-center text-xs text-[#7A728B] font-mono">
              Connecting to telemetry...
            </div>
          ) : data.length === 0 ? (
            <div className="h-full flex items-center justify-center text-xs text-[#7A728B] font-mono">
              No recent gateway traffic recorded
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -26, bottom: 0 }}>
                <defs>
                  <linearGradient id="gwGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B67F2" stopOpacity={0.32} />
                    <stop offset="60%" stopColor="#D884B8" stopOpacity={0.08} />
                    <stop offset="100%" stopColor="#7950EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#7A728B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#7A728B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="reqs" stroke="#B99DF7" strokeWidth={1.75} fill="url(#gwGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardCard05;
