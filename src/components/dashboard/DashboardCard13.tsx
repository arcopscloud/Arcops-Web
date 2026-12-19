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
    <div className="col-span-full xl:col-span-6 bg-[#000000] border border-[#262626] rounded-xl transition-colors hover:border-[#3A3A3A] flex flex-col">
      <header className="px-5 py-3.5 border-b border-[#1C1C1C] flex items-center justify-between">
        <h2 className="font-semibold text-[#F5F5F5] tracking-tight text-sm">
          Active API Keys
        </h2>
        <Link
          href="/settings"
          className="text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
        >
          Manage Keys &rarr;
        </Link>
      </header>

      <div className="p-3 grow">
        <div className="text-xs font-medium text-[#A3A3A3] bg-[#0A0A0A] border border-[#222222] rounded-lg px-3 py-2 mb-2">
          Credentials
        </div>

        {loading ? (
          <div className="py-6 text-xs text-[#737373] font-mono text-center">
            Loading keys...
          </div>
        ) : keys.length === 0 ? (
          <div className="py-6 text-xs text-[#737373] font-mono text-center">
            No API keys yet. Create one in Settings or Get Started.
          </div>
        ) : (
          <ul className="my-1">
            {keys.map((k) => (
              <li key={k.id} className="flex px-2 hover:bg-[#0A0A0A] transition-colors rounded-md">
                <div className="w-8 h-8 rounded-lg shrink-0 bg-[#0A0A0A] border border-[#262626] my-2 mr-3 flex items-center justify-center text-[#D4D4D4]">
                  <Key className="size-3.5" />
                </div>
                <div className="grow flex items-center border-b border-[#1C1C1C] text-sm py-2">
                  <div className="grow flex justify-between items-center">
                    <div className="self-center min-w-0">
                      <div className="font-medium text-xs text-[#F5F5F5] truncate">
                        {k.name}
                      </div>
                      <div className="text-xs font-mono text-[#737373] mt-0.5">
                        {k.key_display ?? k.key_prefix ?? "••••••••"} ·{" "}
                        <span className="text-[#D4D4D4] font-medium">
                          {k.role}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 self-center ml-2">
                      <button
                        onClick={() => handleCopy(k)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-[#0A0A0A] hover:bg-[#141414] text-[#D4D4D4] hover:text-[#F5F5F5] border border-[#262626] hover:border-[#3A3A3A] transition-colors cursor-pointer"
                      >
                        {copiedId === k.id ? (
                          <>
                            <Check className="size-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3 text-[#737373]" />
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
