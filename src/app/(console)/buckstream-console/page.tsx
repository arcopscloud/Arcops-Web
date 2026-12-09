"use client";

import React, { useState, useRef, useMemo } from "react";
import { ProtectedRoute } from "@/components/protected-route";
import Link from "next/link";
import {
  ArrowLeft,
  HardDrive,
  Upload,
  FileText,
  Download,
  Trash2,
  Copy,
  Check,
  Search,
  RefreshCw,
  Plus,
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
        size: "S3 Object",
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-purple-400 font-mono mb-1">
              <Link href="/dashboard" className="hover:underline flex items-center gap-1">
                <ArrowLeft className="size-3" /> Dashboard
              </Link>
              <span>/</span>
              <span>BuckStream S3 Storage</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
              <span>BuckStream Asset Manager</span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-700">
                S3 Private Bucket
              </span>
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Securely store, stream, and deploy media assets without exposing AWS S3 or Cloudflare R2 bucket credentials.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => refetch()}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              title="Refresh"
            >
              <RefreshCw className="size-4" />
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7950ee] hover:bg-[#6940de] text-white text-xs font-semibold transition-colors shadow-sm"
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
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition-colors"
            />
          </div>

          <div className="text-xs font-mono text-zinc-400">
            Total Stored: <span className="text-purple-300 font-semibold">{assets.length} files</span> (14.2 MB used)
          </div>
        </div>

        {/* Assets Table */}
        <div className="rounded-xl border border-zinc-800 bg-black shadow-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/60 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                <th className="py-3 px-5">Asset Name</th>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 text-xs">
              {filteredAssets.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-zinc-500 font-mono text-xs">
                    No files found. Click "Upload File" to store your first S3 object.
                  </td>
                </tr>
              ) : (
                filteredAssets.map((asset) => (
                  <tr key={asset.rawKey} className="hover:bg-zinc-900/40 transition-colors group">
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2.5">
                        <FileText className="size-4 text-purple-400 shrink-0" />
                        <span className="font-mono font-medium text-zinc-200 group-hover:text-white truncate">
                          {asset.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-zinc-400">{asset.size}</td>
                    <td className="py-3 px-4 font-mono">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-zinc-900 text-emerald-400 border border-zinc-700">
                        {asset.time}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => handleCopyLink(asset.name)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors text-[11px] font-mono"
                          title="Copy Public CDN URL"
                        >
                          {copiedKey === asset.name ? (
                            <Check className="size-3 text-emerald-400" />
                          ) : (
                            <Copy className="size-3" />
                          )}
                          <span>{copiedKey === asset.name ? "Copied" : "CDN URL"}</span>
                        </button>
                        <a
                          href={asset.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-zinc-700 transition-all text-[11px] font-mono"
                        >
                          <Download className="size-3" />
                          <span>Get</span>
                        </a>
                        <button
                          onClick={() => handleDelete(asset.rawKey)}
                          className="p-1 rounded text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Delete Object"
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

