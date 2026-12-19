"use client";

import React, { useState, useRef, useMemo } from "react";
import { ProtectedRoute } from "@/components/protected-route";
import Link from "next/link";
import {
  ArrowLeft,
  Upload,
  FileText,
  Download,
  Trash2,
  Copy,
  Check,
  Search,
  RefreshCw,
} from "lucide-react";
import { GATEWAY_URL } from "@/config";
import { getBuckStreamClient } from "@/lib/buckstream";
import { useBuckStreamObjectsQuery, useInvalidateArcOps } from "@/hooks/use-arcops-queries";

export default function BuckstreamConsolePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [uploading, setUploading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const BROKER_URL = `${GATEWAY_URL}/api/storage`;

  // Tier 2: Inherit full object list from Tier 1 cache (0 extra calls on mount!)
  const { data: rawObjects = [], refetch } = useBuckStreamObjectsQuery();
  const { invalidateObjects } = useInvalidateArcOps();

  const assets = useMemo(() => {
    if (rawObjects && rawObjects.length > 0) {
      return rawObjects.map((k) => ({
        name: k.replace(/^uploads\/(tenant_[^/]+\/)?/, "").replace(/^sandbox\/(prj_[^/]+\/)?/, ""),
        rawKey: k,
        size: "File",
        time: "Active",
        downloadUrl: `${BROKER_URL}/api/download/${k}`,
      }));
    }
    return [
      {
        name: "favicon.ico",
        rawKey: "uploads/favicon.ico",
        size: "3.1 KB",
        time: "Just now",
        downloadUrl: "#",
      },
      {
        name: "sandbox_test_document.txt",
        rawKey: "uploads/sandbox_test_document.txt",
        size: "540 B",
        time: "Today",
        downloadUrl: "#",
      },
    ];
  }, [rawObjects, BROKER_URL]);

  const handleFileUpload = async (file: File) => {
    setUploading(true);
    try {
      const client = getBuckStreamClient();
      await client.Upload(file, file.name, file.type || "application/octet-stream");
      invalidateObjects();
    } catch (err) {
      console.error("BuckStream upload error:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (rawKey: string) => {
    try {
      const client = getBuckStreamClient();
      await client.Delete(rawKey);
      invalidateObjects();
    } catch (err) {
      console.error("BuckStream delete error:", err);
    }
  };

  const handleCopyLink = (name: string) => {
    const link = `https://storage.arcops.dev/assets/${name}`;
    navigator.clipboard.writeText(link);
    setCopiedKey(name);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const filteredAssets = assets.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => {
            if (e.target.files?.length) handleFileUpload(e.target.files[0]);
          }}
          className="hidden"
        />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-4 border-b border-[#222222]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#737373] mb-1.5">
              <Link href="/dashboard" className="hover:text-[#F5F5F5] transition-colors flex items-center gap-1">
                <ArrowLeft className="size-3" /> Dashboard
              </Link>
              <span>/</span>
              <span className="text-[#A3A3A3]">BuckStream Storage</span>
            </div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-[#F5F5F5] flex items-center gap-2.5">
              <span>BuckStream Storage</span>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#0A0A0A] text-[#A3A3A3] border border-[#262626]">
                Private vault
              </span>
            </h1>
            <p className="text-xs text-[#A3A3A3] mt-1">
              Upload, stream, and manage private images, videos, documents, and user files separated by API key.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => refetch()}
              className="h-9 w-9 flex items-center justify-center rounded-lg bg-[#0A0A0A] border border-[#262626] hover:border-[#404040] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer"
              title="Refresh"
            >
              <RefreshCw className="size-4" />
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#F5F5F5] hover:bg-white text-[#000000] text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
            >
              <Upload className="size-3.5" />
              <span>{uploading ? "Uploading..." : "Upload File"}</span>
            </button>
          </div>
        </div>

        {/* Search & Stats Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="size-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search assets by file name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-[#0A0A0A] border border-[#262626] text-xs text-[#F5F5F5] placeholder-[#737373] focus:outline-none focus:border-[#404040] transition-colors"
            />
          </div>

          <div className="text-xs font-mono text-[#737373]">
            Total stored: <span className="text-[#F5F5F5] font-medium">{assets.length} files</span>
          </div>
        </div>

        {/* Assets Table */}
        <div className="rounded-xl border border-[#262626] bg-[#000000] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1C1C1C] bg-[#0A0A0A] text-xs font-medium text-[#737373]">
                <th className="py-3 px-5">File</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C1C] text-xs">
              {filteredAssets.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[#737373] font-mono text-xs">
                    No files found. Click &ldquo;Upload File&rdquo; to upload your first file.
                  </td>
                </tr>
              ) : (
                filteredAssets.map((asset) => (
                  <tr key={asset.rawKey} className="hover:bg-[#0A0A0A] transition-colors group">
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2.5">
                        <FileText className="size-4 text-[#A3A3A3] shrink-0" />
                        <span className="font-mono font-medium text-[#D4D4D4] group-hover:text-[#F5F5F5] truncate">
                          {asset.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-[#737373]">{asset.size}</td>
                    <td className="py-3 px-4 font-mono">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-[#0A0A0A] text-emerald-400 border border-[#262626]">
                        {asset.time}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleCopyLink(asset.name)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0A0A0A] hover:bg-[#141414] text-[#D4D4D4] hover:text-[#F5F5F5] border border-[#262626] transition-colors text-[11px] font-mono cursor-pointer"
                          title="Copy File URL"
                        >
                          {copiedKey === asset.name ? (
                            <Check className="size-3 text-emerald-400" />
                          ) : (
                            <Copy className="size-3" />
                          )}
                          <span>{copiedKey === asset.name ? "Copied" : "URL"}</span>
                        </button>
                        <a
                          href={asset.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0A0A0A] hover:bg-[#141414] text-[#D4D4D4] hover:text-[#F5F5F5] border border-[#262626] transition-colors text-[11px] font-mono"
                        >
                          <Download className="size-3" />
                          <span>Get</span>
                        </a>
                        <button
                          onClick={() => handleDelete(asset.rawKey)}
                          className="p-1.5 rounded-md text-[#737373] hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                          title="Delete File"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedRoute>
  );
}

