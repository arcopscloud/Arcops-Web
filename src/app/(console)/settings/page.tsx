"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  FileCode2,
  KeyRound,
  Send,
} from "lucide-react";
import { ProtectedRoute } from "@/components/protected-route";
import { ApiKeyBento } from "@/components/api-key-bento";
import { DeliveryProviderBento } from "@/components/delivery-provider-bento";
import { buildAgentsMd } from "@/lib/agents-md";
import { cn } from "@/lib/utils";

type SettingsTab = "keys" | "delivery" | "agents";

const TABS: { id: SettingsTab; label: string; Icon: React.ElementType }[] = [
  { id: "keys", label: "API Keys", Icon: KeyRound },
  { id: "delivery", label: "OTP & Delivery", Icon: Send },
  { id: "agents", label: "AGENTS.md", Icon: FileCode2 },
];

function AgentsMdSection() {
  const [copied, setCopied] = useState(false);
  const content = useMemo(() => buildAgentsMd({ role: "sbx" }), []);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AGENTS.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="rounded-xl border border-[#262626] bg-[#000000] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <span className="size-10 rounded-lg border border-[#262626] bg-[#0A0A0A] flex items-center justify-center text-[#D4D4D4] shrink-0">
          <FileCode2 className="size-4" />
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[#F5F5F5] font-mono">
            AGENTS.md
          </h2>
          <p className="text-xs text-[#737373] mt-0.5">
            Drop in your repo root so Cursor, Claude Code, or Codex uses your ArcOps Sandbox key and endpoints.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-xs font-medium transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copy AGENTS.md</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-xs font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          <Download className="size-3.5" />
          <span>Download</span>
        </button>
      </div>
    </section>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("keys");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab === "keys" || tab === "delivery" || tab === "agents") {
      const id = requestAnimationFrame(() => setActiveTab(tab));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  return (
    <ProtectedRoute>
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#222222]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#737373] mb-1.5">
              <Link
                href="/dashboard"
                className="hover:text-[#F5F5F5] transition-colors inline-flex items-center gap-1"
              >
                <ArrowLeft className="size-3" /> Dashboard
              </Link>
              <span>/</span>
              <span className="text-[#A3A3A3]">Settings</span>
            </div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-[#F5F5F5]">
              Workspace Settings
            </h1>
            <p className="text-xs text-[#A3A3A3] mt-1">
              Manage API keys, OTP delivery providers, and your AGENTS.md spec in separate sections.
            </p>
          </div>

          <Link
            href="/get-started"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-xs font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Guided setup</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        {/* Clean Section Switcher */}
        <div
          role="tablist"
          aria-label="Settings sections"
          className="inline-flex items-center gap-1 rounded-lg border border-[#222222] bg-[#0A0A0A] p-1"
        >
          {TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-[#1A1A1A] text-[#F5F5F5] border border-[#2E2E2E]"
                    : "text-[#737373] hover:text-[#F5F5F5] border border-transparent",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Section */}
        {activeTab === "keys" && (
          <div className="rounded-xl border border-[#262626] bg-[#000000]">
            <ApiKeyBento />
          </div>
        )}
        {activeTab === "delivery" && <DeliveryProviderBento />}
        {activeTab === "agents" && <AgentsMdSection />}
      </div>
    </ProtectedRoute>
  );
}
