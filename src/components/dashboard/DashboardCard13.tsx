"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Copy, Check, Key } from "lucide-react";
import { useApiKeysQuery, ApiKeyItem } from "@/hooks/use-arcops-queries";

interface APIKey {
  id: string;
  name: string;
  role: string;
  key_prefix?: string;
  key_display?: string;
  created_at?: string;
}

const ROLE_COLORS: Record<string, string> = {
  admin: "bg-red-500",
  ADMIN: "bg-red-500",
  api: "bg-violet-500",
  API: "bg-violet-500",
  sbx: "bg-sky-500",
  SBX: "bg-sky-500",
  anon: "bg-gray-400",
  ANON: "bg-gray-400",
};

function roleColor(role: string): string {
  return ROLE_COLORS[role] ?? "bg-violet-500";
}

export function DashboardCard13() {
  const { data: allKeys = [], isLoading: loading } = useApiKeysQuery();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Summary Tier 1: reads top 3 from cached API keys
  const keys = useMemo(() => allKeys.slice(0, 3), [allKeys]);

  const handleCopy = (k: APIKey) => {
    const val = k.key_display ?? k.key_prefix ?? k.id;
    navigator.clipboard.writeText(val);
    setCopiedId(k.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="col-span-full xl:col-span-6 bg-black border border-zinc-800 rounded-lg transition-colors hover:border-zinc-700 flex flex-col">
      <header className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="font-semibold text-zinc-100 tracking-tight text-sm">
          Active API Keys
        </h2>
        <Link
          href="/settings"
          className="text-xs font-medium text-[#a98ef7] hover:text-zinc-100 transition-colors"
        >
          Manage Keys &rarr;
        </Link>
      </header>

      <div className="p-3 grow">
        <header className="text-[11px] uppercase tracking-wider font-mono text-zinc-400 bg-black border border-zinc-800 rounded-md p-2.5 mb-2 font-semibold">
          Credentials
        </header>

        {loading ? (
          <div className="py-6 text-xs text-zinc-400 font-mono text-center">
            Loading keys…
          </div>
        ) : keys.length === 0 ? (
          <div className="py-6 text-xs text-zinc-400 font-mono text-center">
            No API keys yet — create one from Settings.
          </div>
        ) : (
          <ul className="my-1">
            {keys.map((k) => (
              <li key={k.id} className="flex px-2 hover:bg-zinc-900/40 transition-colors rounded-md">
                <div
                  className={`w-9 h-9 rounded-md shrink-0 ${roleColor(k.role)} my-2 mr-3 flex items-center justify-center text-white`}
                >
                  <Key className="size-4" />
                </div>
                <div className="grow flex items-center border-b border-zinc-800 text-sm py-2">
                  <div className="grow flex justify-between items-center">
                    <div className="self-center min-w-0">
                      <div className="font-medium text-zinc-100 truncate">
                        {k.name}
                      </div>
                      <div className="text-xs font-mono text-zinc-400">
                        {k.key_display ?? k.key_prefix ?? "••••••••"} •{" "}
                        <span className="text-[#a98ef7] font-semibold uppercase">
                          {k.role}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 self-center ml-2">
                      <button
                        onClick={() => handleCopy(k)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-black hover:bg-zinc-900 text-zinc-100 border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
                      >
                        {copiedId === k.id ? (
                          <>
                            <Check className="size-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3 text-zinc-400" />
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
