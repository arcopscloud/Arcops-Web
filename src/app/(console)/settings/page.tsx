"use client";

import React from "react";
import { ProtectedRoute } from "@/components/protected-route";
import { ApiKeyBento } from "@/components/api-key-bento";
import Link from "next/link";
import { ArrowLeft, Key } from "lucide-react";

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#a98ef7] font-mono mb-1">
              <Link href="/dashboard" className="hover:underline flex items-center gap-1">
                <ArrowLeft className="size-3" /> Dashboard
              </Link>
              <span>/</span>
              <span>Settings &amp; Security</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-100 flex items-center gap-2.5">
              <span>API Keys &amp; Credentials</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-700">
                Tenant Access
              </span>
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Generate and rotate programmatic API keys for DBMux, BuckStream, and Frontedge.
            </p>
          </div>
        </div>

        <ApiKeyBento />
      </div>
    </ProtectedRoute>
  );
}

