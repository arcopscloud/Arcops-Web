"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ProtectedRoute } from "@/components/protected-route";
import { ArrowLeft, Plus, RefreshCw, Search, Trash2, Copy, Check } from "lucide-react";
import { GATEWAY_URL } from "@/config";

interface KVEntry {
  key: string;
  value: string;
  ttlSeconds?: number;
  found: boolean;
}

const RECENT_KEYS_STORAGE = "arcops_kv_recent_keys";

function getAuthToken(): string {
  if (typeof window === "undefined") return "";
  return (
    localStorage.getItem("arcauth_token") ||
    localStorage.getItem("authx_token") ||
    ""
  ).replace(/^Bearer\s+/i, "").trim();
}

function loadRecentKeys(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_KEYS_STORAGE);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((k) => typeof k === "string" && k.trim()) : [];
  } catch {
    return [];
  }
}

function saveRecentKeys(keys: string[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(RECENT_KEYS_STORAGE, JSON.stringify(Array.from(new Set(keys)).slice(0, 50)));
  } catch {
    // ignore quota errors
  }
}

async function kvRpc(method: "Get" | "Set" | "Del", body: Record<string, unknown>) {
  const token = getAuthToken();
  const res = await fetch(`${GATEWAY_URL}/rpc/dbmux.v1.KV/${method}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Connect-Protocol-Version": "1",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `KV ${method} failed (${res.status})`);
  }
  return data;
}

function KVConsoleInner() {
  const [entries, setEntries] = useState<KVEntry[]>([]);
  const [lookupKey, setLookupKey] = useState("");
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const [newTTL, setNewTTL] = useState("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fetchKeys = useCallback(async (keys: string[]) => {
    if (keys.length === 0) {
      setEntries([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const results = await Promise.all(
        keys.map(async (key): Promise<KVEntry> => {
          try {
            const data = await kvRpc("Get", { key });
            const found = Boolean(data.found ?? data.value !== undefined);
            return {
              key,
              value: data.value ?? "",
              ttlSeconds: data.ttlSeconds ?? data.ttl_seconds,
              found,
            };
          } catch {
            return { key, value: "", found: false };
          }
        })
      );
      setEntries(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch KV keys");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = loadRecentKeys();
    if (saved.length > 0) {
      fetchKeys(saved);
    }
  }, [fetchKeys]);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = lookupKey.trim();
    if (!key) return;
    setLoading(true);
    setError(null);
    try {
      const data = await kvRpc("Get", { key });
      const entry: KVEntry = {
        key,
        value: data.value ?? "",
        ttlSeconds: data.ttlSeconds ?? data.ttl_seconds,
        found: Boolean(data.found ?? data.value !== undefined),
      };
      const nextKeys = Array.from(new Set([key, ...loadRecentKeys()])).slice(0, 50);
      saveRecentKeys(nextKeys);
      setEntries((prev) => [entry, ...prev.filter((item) => item.key !== key)]);
      setLookupKey("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lookup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSet = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = newKey.trim();
    if (!key) return;
    const ttl = Math.max(0, parseInt(newTTL || "0", 10) || 0);
    setLoading(true);
    setError(null);
    try {
      await kvRpc("Set", { key, value: newValue, ttl_seconds: ttl });
      const entry: KVEntry = { key, value: newValue, ttlSeconds: ttl || undefined, found: true };
      const nextKeys = Array.from(new Set([key, ...loadRecentKeys()])).slice(0, 50);
      saveRecentKeys(nextKeys);
      setEntries((prev) => [entry, ...prev.filter((item) => item.key !== key)]);
      setNewKey("");
      setNewValue("");
      setNewTTL("0");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save key");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (key: string) => {
    setLoading(true);
    setError(null);
    try {
      await kvRpc("Del", { key });
      const nextKeys = loadRecentKeys().filter((k) => k !== key);
      saveRecentKeys(nextKeys);
      setEntries((prev) => prev.filter((item) => item.key !== key));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete key");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (key: string, val: string) => {
    navigator.clipboard.writeText(val).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/tables"
            className="p-2 rounded-md border border-[#262626] bg-[#0A0A0A] text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#404040] transition-colors"
            aria-label="Back to tables"
          >
            <ArrowLeft className="size-4" />
          </Link>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-[#F5F5F5]">
              Redis KV
            </h1>
            <p className="text-xs text-[#737373]">
              Read, write, and delete keys in your tenant Valkey / Redis store.
            </p>
          </div>
        </div>

        <button
          onClick={() => fetchKeys(entries.map((e) => e.key))}
          disabled={loading || entries.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#262626] bg-[#0A0A0A] text-xs text-[#D4D4D4] hover:border-[#404040] disabled:opacity-50 transition-colors"
        >
          <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-md border border-red-900/60 bg-red-950/30 px-4 py-2.5 text-xs text-red-300">
          {error}
        </div>
      )}

      {/* Set Key Form */}
      <form
        onSubmit={handleSet}
        className="rounded-lg border border-[#1C1C1C] bg-[#0A0A0A] p-4 grid grid-cols-1 md:grid-cols-12 gap-3"
      >
        <input
          type="text"
          value={newKey}
          onChange={(e) => setNewKey(e.target.value)}
          placeholder="Key (e.g. session:user_1)"
          className="md:col-span-4 px-3 py-2 rounded-md border border-[#262626] bg-[#000000] text-xs font-mono text-[#F5F5F5] placeholder-[#525252] focus:outline-none focus:border-[#7950EE]"
        />
        <input
          type="text"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          placeholder="Value"
          className="md:col-span-4 px-3 py-2 rounded-md border border-[#262626] bg-[#000000] text-xs font-mono text-[#F5F5F5] placeholder-[#525252] focus:outline-none focus:border-[#7950EE]"
        />
        <input
          type="number"
          min={0}
          value={newTTL}
          onChange={(e) => setNewTTL(e.target.value)}
          placeholder="TTL (s)"
          title="TTL in seconds (0 = no expiry)"
          className="md:col-span-2 px-3 py-2 rounded-md border border-[#262626] bg-[#000000] text-xs font-mono text-[#F5F5F5] placeholder-[#525252] focus:outline-none focus:border-[#7950EE]"
        />
        <button
          type="submit"
          disabled={loading || !newKey.trim()}
          className="md:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[#F5F5F5] text-[#000000] text-xs font-medium hover:bg-[#E5E5E5] disabled:opacity-50 transition-colors"
        >
          <Plus className="size-3.5" />
          Set Key
        </button>
      </form>

      {/* Lookup Key Form */}
      <form onSubmit={handleLookup} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="size-3.5 text-[#525252] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={lookupKey}
            onChange={(e) => setLookupKey(e.target.value)}
            placeholder="Lookup existing key name..."
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[#262626] bg-[#0A0A0A] text-xs font-mono text-[#F5F5F5] placeholder-[#525252] focus:outline-none focus:border-[#404040]"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !lookupKey.trim()}
          className="px-4 py-2 rounded-md border border-[#262626] bg-[#0A0A0A] text-xs text-[#F5F5F5] hover:border-[#404040] disabled:opacity-50 transition-colors"
        >
          Get
        </button>
      </form>

      {/* Key-Value Table */}
      <div className="rounded-lg border border-[#1C1C1C] bg-[#0A0A0A] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1C1C1C] text-[11px] font-mono uppercase tracking-wider text-[#737373]">
                <th className="py-2.5 px-4">Key</th>
                <th className="py-2.5 px-4">Value</th>
                <th className="py-2.5 px-4 w-28">Status</th>
                <th className="py-2.5 px-4 w-24 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C1C] text-xs font-mono">
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-[#525252] font-sans">
                    No keys loaded yet. Set a key above or look up an existing key name.
                  </td>
                </tr>
              ) : (
                entries.map((entry) => (
                  <tr key={entry.key} className="hover:bg-[#111111] transition-colors">
                    <td className="py-2.5 px-4 text-[#F5F5F5] break-all">{entry.key}</td>
                    <td className="py-2.5 px-4 text-[#A3A3A3] break-all max-w-md">
                      {entry.found ? entry.value : <span className="text-[#525252] italic">not found / expired</span>}
                    </td>
                    <td className="py-2.5 px-4">
                      {entry.found ? (
                        <span className="inline-flex px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-900/60 text-emerald-400 text-[10px]">
                          {entry.ttlSeconds ? `${entry.ttlSeconds}s` : "active"}
                        </span>
                      ) : (
                        <span className="inline-flex px-2 py-0.5 rounded bg-[#141414] border border-[#262626] text-[#737373] text-[10px]">
                          missing
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        {entry.found && (
                          <button
                            onClick={() => handleCopy(entry.key, entry.value)}
                            className="p-1.5 rounded text-[#737373] hover:text-[#F5F5F5] hover:bg-[#1A1A1A] transition-colors"
                            title="Copy value"
                          >
                            {copiedKey === entry.key ? (
                              <Check className="size-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="size-3.5" />
                            )}
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(entry.key)}
                          className="p-1.5 rounded text-[#737373] hover:text-red-400 hover:bg-red-950/30 transition-colors"
                          title="Delete key"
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
    </div>
  );
}

export default function KVConsolePage() {
  return (
    <ProtectedRoute>
      <KVConsoleInner />
    </ProtectedRoute>
  );
}

