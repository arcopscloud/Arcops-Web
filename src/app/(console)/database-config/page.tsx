"use client";

import React from "react";
import { ProtectedRoute } from "@/components/protected-route";
import { DbBento } from "@/components/db-bento";
import Link from "next/link";
import { ArrowLeft, Table2, Workflow } from "lucide-react";

export default function DatabaseConfigPage() {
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
              <span>Database Quotas &amp; Config</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-100">
              Database Clusters &amp; Connection Pools
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Manage connection pools, storage quotas, and connection strings for PostgreSQL, Redis, MySQL, and Vector DB.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/tables"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-medium text-zinc-100 transition-colors"
            >
              <Table2 className="size-3.5 text-[#a98ef7]" />
              <span>Browse Tables</span>
            </Link>
            <Link
              href="/schema-visualizer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7950ee] hover:bg-[#6940de] text-xs font-medium text-white transition-colors"
            >
              <Workflow className="size-3.5" />
              <span>Schema ERD</span>
            </Link>
          </div>
        </div>

        <DbBento />
      </div>
    </ProtectedRoute>
  );
}

