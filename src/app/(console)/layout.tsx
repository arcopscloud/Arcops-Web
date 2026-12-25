"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ConsoleSidebar from "@/components/console-sidebar";

const ROUTE_LABELS: Record<string, string> = {
  "/get-started": "get-started",
  "/dashboard": "overview",
  "/database-config": "database-config",
  "/tables": "tables",
  "/kv": "kv",
  "/schema-visualizer": "schema",
  "/frontedge-console": "frontedge",
  "/buckstream-console": "storage",
  "/settings": "settings",
};

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentSegment = ROUTE_LABELS[pathname] || pathname.replace(/^\//, "") || "overview";

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#000000] text-[#F5F5F5]">
      {/* Persistent Collapsible Sidebar */}
      <ConsoleSidebar />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Breadcrumb Bar */}
        <header className="h-12 border-b border-[#1C1C1C] bg-[#000000] px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono">
            <Link href="/" className="text-[#737373] hover:text-[#F5F5F5] transition-colors">
              arcops
            </Link>
            <span className="text-[#404040]">/</span>
            <Link href="/dashboard" className="text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors">
              console
            </Link>
            <span className="text-[#404040]">/</span>
            <span className="text-[#F5F5F5] font-medium">{currentSegment}</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/get-started"
              className="text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/settings"
              className="px-2.5 py-1 rounded-md border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors"
            >
              API Keys
            </Link>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 min-h-0 overflow-y-auto bg-[#000000]">
          {children}
        </main>
      </div>
    </div>
  );
}
