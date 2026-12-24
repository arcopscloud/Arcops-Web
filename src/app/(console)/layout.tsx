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
    <div className="flex h-screen w-screen overflow-hidden bg-[#000000] text-[#F4F2F8] selection:bg-[#7950EE]/35 selection:text-[#F4F2F8]">
      {/* Persistent Collapsible Sidebar */}
      <ConsoleSidebar />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Breadcrumb Bar */}
        <header className="h-12 border-b border-[#181421] bg-[#000000]/90 backdrop-blur-md px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono">
            <Link href="/" className="text-[#7A728B] hover:text-[#F4F2F8] transition-colors duration-200">
              arcops
            </Link>
            <span className="text-[#3A3050]">/</span>
            <Link href="/dashboard" className="text-[#9B93AD] hover:text-[#F4F2F8] transition-colors duration-200">
              console
            </Link>
            <span className="text-[#3A3050]">/</span>
            <span className="text-[#DCD0FC] font-medium">{currentSegment}</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/get-started"
              className="text-[#9B93AD] hover:text-[#F4F2F8] transition-colors duration-200"
            >
              Get Started
            </Link>
            <Link
              href="/settings"
              className="px-2.5 py-1 rounded-md border border-[#221D2D] bg-[#08070B] hover:border-[#3B3152] hover:bg-[#100D17] text-[#D1CBE0] hover:text-[#F4F2F8] transition-all duration-200"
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
