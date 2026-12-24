"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FileText, Download, Folder } from "lucide-react";
import { GATEWAY_URL } from "@/config";
import { getAuthToken } from "@/lib/buckstream";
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
  const [downloading, setDownloading] = useState<string | null>(null);

  const files = useMemo(() => objects.slice(0, 5), [objects]);

  const handleDownload = async (rawKey: string, fileName: string) => {
    setDownloading(rawKey);
    try {
      const token = getAuthToken();
      const res = await fetch(`${GATEWAY_URL}/api/storage/api/download/${rawKey}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error(`Download failed (${res.status})`);
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objUrl);
    } catch (err) {
      console.error("BuckStream download error:", err);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="group/card flex flex-col col-span-full xl:col-span-6 bg-[#07060A] border border-[#221D2D] rounded-xl transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#3B3152] hover:bg-[#0B0911] motion-safe:hover:-translate-y-0.5">
      <header className="px-5 py-3.5 border-b border-[#181421] flex items-center justify-between">
        <h2 className="font-semibold text-[#F4F2F8] tracking-[-0.015em] text-sm">
          BuckStream Storage
        </h2>
        <Link
          href="/buckstream-console"
          className="arc-link text-xs font-medium text-[#9B93AD] hover:text-[#DCD0FC]"
        >
          Open Console &rarr;
        </Link>
      </header>

      <div className="p-3 grow">
        <div className="text-[11px] font-medium text-[#9B93AD] bg-[#0D0B14] border border-[#1E1928] rounded-lg px-3 py-2 mb-2">
          Recent files
        </div>

        {loading ? (
          <div className="py-6 text-xs text-[#7A728B] font-mono text-center">
            Fetching files...
          </div>
        ) : files.length === 0 ? (
          <div className="py-6 text-xs text-[#7A728B] font-mono text-center">
            No files uploaded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-sm">
              <thead className="text-[11px] font-medium text-[#7A728B]">
                <tr>
                  <th className="px-2 py-2 text-left font-medium">File</th>
                  <th className="px-2 py-2 text-left font-medium">Type</th>
                  <th className="px-2 py-2 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#181421]">
                {files.map((filename) => {
                  const ext = getExt(filename);
                  const { fileName, folder } = parseObjectKey(filename);
                  return (
                    <tr key={filename} className="hover:bg-[#100D18]/80 transition-colors duration-150">
                      <td className="px-2 py-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-md shrink-0 bg-[#100D18] border border-[#241F30] flex items-center justify-center">
                            <FileText className="size-3.5 text-[#B99DF7]" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span
                              className="font-medium text-[#F4F2F8] truncate max-w-[200px] text-xs leading-tight"
                              title={filename}
                            >
                              {fileName}
                            </span>
                            <span className="text-[10px] font-mono text-[#7A728B] flex items-center gap-1 mt-0.5">
                              <Folder className="size-2.5 shrink-0" />
                              <span className="truncate">{folder}/</span>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-2 py-2">
                        <span className="text-xs font-mono text-[#9B93AD]">
                          {ext}
                        </span>
                      </td>
                      <td className="px-2 py-2 text-right">
                        <button
                          onClick={() => handleDownload(filename, fileName)}
                          disabled={downloading === filename}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono bg-[#100D18] hover:bg-[#191426] text-[#D1CBE0] hover:text-[#F4F2F8] border border-[#241F30] hover:border-[#4A3B6E] transition-all duration-200 cursor-pointer disabled:opacity-50"
                        >
                          <Download className="size-3 text-[#9B93AD]" />
                          <span>{downloading === filename ? "..." : "Get"}</span>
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
