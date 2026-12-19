"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FileText, Copy, Check, Folder } from "lucide-react";
import { GATEWAY_URL } from "@/config";
import { useBuckStreamObjectsQuery } from "@/hooks/use-arcops-queries";

function parseObjectKey(rawKey: string): { fileName: string; folder: string } {
  const parts = rawKey.split("/");
  const fileName = parts.pop() || rawKey;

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
  return parts.length > 1 ? parts.pop()!.toUpperCase() : "FILE";
}

export function DashboardCard07() {
  const { data: objects = [], isLoading: loading } = useBuckStreamObjectsQuery();
  const [copied, setCopied] = useState<string | null>(null);

  const files = useMemo(() => objects.slice(0, 5), [objects]);

  const cdnLink = (filename: string) =>
    `${GATEWAY_URL}/api/storage/api/download/${encodeURIComponent(filename)}`;

  const handleCopy = (filename: string) => {
    navigator.clipboard.writeText(cdnLink(filename));
    setCopied(filename);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col col-span-full xl:col-span-6 bg-[#000000] border border-[#262626] rounded-xl transition-colors hover:border-[#3A3A3A]">
      <header className="px-5 py-3.5 border-b border-[#1C1C1C] flex items-center justify-between">
        <h2 className="font-semibold text-[#F5F5F5] tracking-tight text-sm">
          BuckStream Storage
        </h2>
        <Link
          href="/buckstream-console"
          className="text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
        >
          Open Console &rarr;
        </Link>
      </header>

      <div className="p-3 grow">
        <div className="text-xs font-medium text-[#A3A3A3] bg-[#0A0A0A] border border-[#222222] rounded-lg px-3 py-2 mb-2">
          Recent files
        </div>

        {loading ? (
          <div className="py-6 text-xs text-[#737373] font-mono text-center">
            Fetching files...
          </div>
        ) : files.length === 0 ? (
          <div className="py-6 text-xs text-[#737373] font-mono text-center">
            No files uploaded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-sm">
              <thead className="text-[11px] font-medium text-[#737373]">
                <tr>
                  <th className="px-2 py-2 text-left font-medium">File</th>
                  <th className="px-2 py-2 text-left font-medium">Type</th>
                  <th className="px-2 py-2 text-right font-medium">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1C1C]">
                {files.map((filename) => {
                  const ext = getExt(filename);
                  const { fileName, folder } = parseObjectKey(filename);
                  return (
                    <tr key={filename} className="hover:bg-[#0A0A0A] transition-colors">
                      <td className="px-2 py-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-md shrink-0 bg-[#0A0A0A] border border-[#262626] flex items-center justify-center">
                            <FileText className="size-3.5 text-[#A3A3A3]" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span
                              className="font-medium text-[#F5F5F5] truncate max-w-[200px] text-xs leading-tight"
                              title={filename}
                            >
                              {fileName}
                            </span>
                            <span className="text-[10px] font-mono text-[#737373] flex items-center gap-1 mt-0.5">
                              <Folder className="size-2.5 shrink-0" />
                              <span className="truncate">{folder}/</span>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-2">
                        <span className="text-xs font-mono text-[#A3A3A3]">
                          {ext}
                        </span>
                      </td>
                      <td className="px-2 py-2 text-right">
                        <button
                          onClick={() => handleCopy(filename)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-[#0A0A0A] hover:bg-[#141414] text-[#D4D4D4] hover:text-[#F5F5F5] border border-[#262626] hover:border-[#3A3A3A] transition-colors cursor-pointer"
                        >
                          {copied === filename ? (
                            <>
                              <Check className="size-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3 text-[#737373]" />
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
