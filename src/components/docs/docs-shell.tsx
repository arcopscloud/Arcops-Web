"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FileCode2,
  Menu,
  X,
} from "lucide-react";
import { DOC_ITEMS, DOC_SECTIONS, type DocItem, type TocEntry } from "@/lib/docs";
import { MarkdownView } from "@/components/docs/markdown-view";

interface DocsShellProps {
  current: DocItem;
  markdown: string;
  toc: TocEntry[];
}

export function DocsShell({ current, markdown, toc }: DocsShellProps) {
  const [copiedMd, setCopiedMd] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentIdx = DOC_ITEMS.findIndex((item) => item.slug === current.slug);
  const prev = currentIdx > 0 ? DOC_ITEMS[currentIdx - 1] : null;
  const next = currentIdx < DOC_ITEMS.length - 1 ? DOC_ITEMS[currentIdx + 1] : null;

  const handleCopyMarkdown = () => {
    navigator.clipboard?.writeText(markdown).catch(() => {});
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 1800);
  };

  const sidebarContent = (
    <nav aria-label="Documentation" className="space-y-6">
      {DOC_SECTIONS.map((section) => {
        const items = DOC_ITEMS.filter((d) => d.section === section);
        return (
          <div key={section}>
            <p className="px-2.5 mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#737373]">
              {section}
            </p>
            <ul className="space-y-0.5">
              {items.map((item) => {
                const active = item.slug === current.slug;
                return (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`block px-2.5 py-1.5 rounded-md text-[13px] transition-colors ${
                        active
                          ? "bg-[#141414] text-[#F5F5F5] font-medium border border-[#262626]"
                          : "text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#0A0A0A] border border-transparent"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      <div className="pt-4 border-t border-[#1C1C1C]">
        <p className="px-2.5 mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#737373]">
          Agent Access
        </p>
        <ul className="space-y-0.5">
          <li>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-2.5 py-1.5 rounded-md text-[13px] font-mono text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#0A0A0A]"
            >
              /llms.txt
            </a>
          </li>
          <li>
            <a
              href={current.mdHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-2.5 py-1.5 rounded-md text-[13px] font-mono text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#0A0A0A]"
            >
              {current.mdHref}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5]">
      {/* Mobile Sidebar Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full bg-[#000000] border-r border-[#1C1C1C] p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-semibold text-[#F5F5F5]">Docs</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-[#A3A3A3] hover:text-[#F5F5F5]"
                aria-label="Close docs navigation"
              >
                <X className="size-4" />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8 lg:py-10">
        {/* Mobile menu button */}
        <div className="lg:hidden mb-4">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 h-8 px-3 rounded-md border border-[#262626] bg-[#0A0A0A] text-xs font-medium text-[#D4D4D4]"
          >
            <Menu className="size-3.5" />
            <span>Documentation</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_190px] gap-10">
          {/* Left Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
              {sidebarContent}
            </div>
          </aside>

          {/* Main Content */}
          <main className="min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#1C1C1C]">
              <div className="flex items-center gap-2 text-xs text-[#737373]">
                <span>Docs</span>
                <span>/</span>
                <span>{current.section}</span>
                <span>/</span>
                <span className="text-[#D4D4D4]">{current.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-xs font-medium text-[#D4D4D4] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  {copiedMd ? (
                    <>
                      <Check className="size-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied .md</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      <span>Copy Markdown</span>
                    </>
                  )}
                </button>
                <a
                  href={current.mdHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-[#262626] bg-[#0A0A0A] hover:border-[#404040] text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                >
                  <FileCode2 className="size-3.5" />
                  <span>Raw .md</span>
                </a>
              </div>
            </div>

            <MarkdownView content={markdown} />

            {/* Prev / Next Footer */}
            <div className="mt-12 pt-6 border-t border-[#1C1C1C] grid grid-cols-1 sm:grid-cols-2 gap-3">
              {prev ? (
                <Link
                  href={prev.href}
                  className="group flex flex-col gap-1 p-4 rounded-lg border border-[#262626] hover:border-[#404040] bg-[#0A0A0A]/50 transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#737373]">
                    <ArrowLeft className="size-3" />
                    Previous
                  </span>
                  <span className="text-sm font-medium text-[#F5F5F5]">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {next && (
                <Link
                  href={next.href}
                  className="group flex flex-col items-end gap-1 p-4 rounded-lg border border-[#262626] hover:border-[#404040] bg-[#0A0A0A]/50 transition-colors sm:text-right"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#737373]">
                    Next
                    <ArrowRight className="size-3" />
                  </span>
                  <span className="text-sm font-medium text-[#F5F5F5]">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </main>

          {/* Right TOC */}
          <aside className="hidden xl:block">
            {toc.length > 0 && (
              <div className="sticky top-24">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-[#737373]">
                  On this page
                </p>
                <ul className="space-y-2 border-l border-[#1C1C1C] pl-3">
                  {toc.map((entry) => (
                    <li
                      key={entry.id}
                      className={entry.level === 3 ? "pl-3" : undefined}
                    >
                      <a
                        href={`#${entry.id}`}
                        className="block text-[12px] leading-snug text-[#737373] hover:text-[#F5F5F5] transition-colors"
                      >
                        {entry.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

