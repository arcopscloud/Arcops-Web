"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Copy, Check, Key } from "lucide-react";
import { useApiKeysQuery } from "@/hooks/use-arcops-queries";

interface APIKey {
  id: string;
  name: string;
  role: string;
  key_prefix?: string;
  key_display?: string;
  created_at?: string;
}

export function DashboardCard13() {
  const { data: allKeys = [], isLoading: loading } = useApiKeysQuery();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const keys = useMemo(() => allKeys.slice(0, 3), [allKeys]);

  const handleCopy = (k: APIKey) => {
    const val = k.key_display ?? k.key_prefix ?? k.id;
    navigator.clipboard.writeText(val);
    setCopiedId(k.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="group/card col-span-full xl:col-span-6 bg-[#07060A] border border-[#221D2D] rounded-xl transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#3B3152] hover:bg-[#0B0911] motion-safe:hover:-translate-y-0.5 flex flex-col">
      <header className="px-5 py-3.5 border-b border-[#181421] flex items-center justify-between">
        <h2 className="font-semibold text-[#F4F2F8] tracking-[-0.015em] text-sm">
          Active API Keys
        </h2>
        <Link
          href="/settings"
          className="arc-link text-xs font-medium text-[#9B93AD] hover:text-[#DCD0FC]"
        >
          Manage Keys &rarr;
        </Link>
      </header>

      <div className="p-3 grow">
        <div className="text-[11px] font-medium text-[#9B93AD] bg-[#0D0B14] border border-[#1E1928] rounded-lg px-3 py-2 mb-2">
          Credentials
        </div>

        {loading ? (
          <div className="py-6 text-xs text-[#7A728B] font-mono text-center">
            Loading keys...
          </div>
        ) : keys.length === 0 ? (
          <div className="py-6 text-xs text-[#7A728B] font-mono text-center">
            No API keys yet. Create one in Settings or Get Started.
          </div>
        ) : (
          <ul className="my-1">
            {keys.map((k) => (
              <li key={k.id} className="flex px-2 hover:bg-[#100D18]/80 transition-colors duration-150 rounded-md">
                <div className="w-8 h-8 rounded-lg shrink-0 bg-[#100D18] border border-[#241F30] my-2 mr-3 flex items-center justify-center text-[#B99DF7]">
                  <Key className="size-3.5" />
                </div>
                <div className="grow flex items-center border-b border-[#181421] text-sm py-2">
                  <div className="grow flex justify-between items-center">
                    <div className="self-center min-w-0">
                      <div className="font-medium text-xs text-[#F4F2F8] truncate">
                        {k.name}
                      </div>
                      <div className="text-xs font-mono text-[#7A728B] mt-0.5">
                        {k.key_display ?? k.key_prefix ?? "••••••••"} ·{" "}
                        <span className="text-[#DCD0FC] font-medium">
                          {k.role}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 self-center ml-2">
                      <button
                        onClick={() => handleCopy(k)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-[#100D18] hover:bg-[#191426] text-[#D1CBE0] hover:text-[#F4F2F8] border border-[#241F30] hover:border-[#4A3B6E] transition-all duration-200 cursor-pointer"
                      >
                        {copiedId === k.id ? (
                          <>
                            <Check className="size-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3 text-[#9B93AD]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default DashboardCard13;
