"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FileText, Copy, Check, Folder } from "lucide-react";
import { GATEWAY_URL } from "@/config";
import { useBuckStreamObjectsQuery } from "@/hooks/use-arcops-queries";

function parseS3Key(rawKey: string): { fileName: string; folder: string } {
  const parts = rawKey.split("/");
  const fileName = parts.pop() || rawKey;

  // Clean internal tenant_xxx or prj_xxx isolation prefixes
  let folderPath = parts.join("/");
  folderPath = folderPath
    .replace(/tenant_[a-f0-9-]+/gi, "")
    .replace(/prj_[a-f0-9-]+/gi, "")
    .replace(/\/+/g, "/")
    .replace(/^\/|\/$/g, "");

  const folder = folderPath || "root";
  return { fileName, folder };
}

function getExt(filename: string): string {
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop()!.toUpperCase() : "OBJ";
}

function extColor(ext: string): string {
  const map: Record<string, string> = {
    PNG: "bg-blue-500",
    JPG: "bg-blue-500",
    JPEG: "bg-blue-500",
    WEBP: "bg-sky-500",
    SVG: "bg-orange-500",
    MP4: "bg-purple-500",
    PDF: "bg-red-500",
    JSON: "bg-yellow-500",
    JS: "bg-yellow-400",
    TS: "bg-blue-600",
    CSS: "bg-pink-500",
  };
  return map[ext] ?? "bg-gray-500";
}

export function DashboardCard07() {
  const { data: objects = [], isLoading: loading } = useBuckStreamObjectsQuery();
  const [copied, setCopied] = useState<string | null>(null);

  // Summary Tier 1: reads top 5 from cached objects
  const files = useMemo(() => objects.slice(0, 5), [objects]);

  const cdnLink = (filename: string) =>
    `${GATEWAY_URL}/api/storage/api/download/${encodeURIComponent(filename)}`;

  const handleCopy = (filename: string) => {
    navigator.clipboard.writeText(cdnLink(filename));
    setCopied(filename);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col col-span-full xl:col-span-6 bg-black border border-zinc-800 rounded-lg transition-colors hover:border-zinc-700">
      <header className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="font-semibold text-zinc-100 tracking-tight text-sm">
          BuckStream S3 Assets
        </h2>
        <Link
          href="/buckstream-console"
          className="text-xs font-medium text-[#a98ef7] hover:text-zinc-100 transition-colors"
        >
          Open Console &rarr;
        </Link>
      </header>

      <div className="p-3 grow">
        <header className="text-[11px] uppercase tracking-wider font-mono text-zinc-400 bg-black border border-zinc-800 rounded-md p-2.5 mb-2 font-semibold">
          Recent Objects
        </header>

        {loading ? (
          <div className="py-6 text-xs text-zinc-400 font-mono text-center">
            Fetching objects…
          </div>
        ) : files.length === 0 ? (
          <div className="py-6 text-xs text-zinc-400 font-mono text-center">
            No objects found — upload files from BuckStream Console.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-sm">
              <thead className="text-[10px] font-mono uppercase text-zinc-400">
                <tr>
                  <th className="px-2 py-2 text-left font-semibold">File</th>
                  <th className="px-2 py-2 text-left font-semibold">Type</th>
                  <th className="px-2 py-2 text-right font-semibold">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {files.map((filename) => {
                  const ext = getExt(filename);
                  const { fileName, folder } = parseS3Key(filename);
                  return (
                    <tr key={filename} className="hover:bg-zinc-900/40 transition-colors">
                      <td className="px-2 py-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-7 h-7 rounded shrink-0 ${extColor(ext)} flex items-center justify-center`}
                          >
                            <FileText className="size-3.5 text-white" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span
                              className="font-medium text-zinc-100 truncate max-w-[200px] text-xs leading-tight"
                              title={filename}
                            >
                              {fileName}
                            </span>
                            <span className="text-[10px] font-mono text-[#a98ef7] flex items-center gap-1 mt-0.5">
                              <Folder className="size-2.5 shrink-0" />
                              <span className="truncate">{folder}/</span>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-2">
                        <span className="text-xs font-mono text-zinc-400">
                          {ext}
                        </span>
                      </td>
                      <td className="px-2 py-2 text-right">
                        <button
                          onClick={() => handleCopy(filename)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-black hover:bg-zinc-900 text-zinc-100 border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
                        >
                          {copied === filename ? (
                            <>
                              <Check className="size-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3 text-zinc-400" />
                              <span>Link</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardCard07;
