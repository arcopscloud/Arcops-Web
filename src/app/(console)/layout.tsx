import React from "react";
import ConsoleSidebar from "@/components/console-sidebar";

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-black text-zinc-100">
      {/* Persistent Collapsible Sidebar */}
      <ConsoleSidebar />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Breadcrumb Bar */}
        <header className="h-12 border-b border-zinc-800 bg-black px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-zinc-400">arcops</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200 font-semibold">console</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-100">gateway</span>
          </div>
        </header>

        {/* Scrollable Page Body */}
        <main className="flex-1 min-h-0 overflow-y-auto bg-black">
          {children}
        </main>
      </div>
    </div>
  );
}
