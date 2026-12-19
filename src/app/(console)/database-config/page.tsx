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
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-4 border-b border-[#222222]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#737373] mb-1.5">
              <Link href="/dashboard" className="hover:text-[#F5F5F5] transition-colors flex items-center gap-1">
                <ArrowLeft className="size-3" /> Dashboard
              </Link>
              <span>/</span>
              <span className="text-[#A3A3A3]">Database Quotas</span>
            </div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-[#F5F5F5]">
              Database Clusters &amp; Connection Pools
            </h1>
            <p className="text-xs text-[#A3A3A3] mt-1">
              Manage connection pools, storage quotas, and connection strings for Postgres, MySQL, SQLite, MongoDB, Redis, and Vector.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/tables"
              className="flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#0A0A0A] border border-[#262626] hover:border-[#404040] text-xs font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors"
            >
              <Table2 className="size-3.5 text-[#A3A3A3]" />
              <span>Browse Tables</span>
            </Link>
            <Link
              href="/schema-visualizer"
              className="flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white text-xs font-medium text-[#000000] transition-colors"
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

