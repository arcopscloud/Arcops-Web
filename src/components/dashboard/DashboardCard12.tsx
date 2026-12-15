"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Zap, GitBranch, ExternalLink } from "lucide-react";
import { GATEWAY_URL } from "@/config";
import { useFrontedgeProjectsQuery } from "@/hooks/use-arcops-queries";

interface Project {
  id: string;
  repo: string;
  root_directory?: string;
  created_at: string;
}

interface Build {
  id: string;
  status: string;
  deploy_url?: string;
  commit_sha?: string;
  updated_at?: string;
  created_at?: string;
}

interface ProjectRow {
  project: Project;
  build: Build | null;
}

function timeAgo(iso?: string): string {
  if (!iso) return "—";
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const ICON_COLORS = ["bg-[#7950ee]", "bg-sky-500", "bg-emerald-500", "bg-amber-500"];

function statusColor(s: string): string {
  if (s === "success" || s === "ready") return "text-emerald-400";
  if (s === "failed" || s === "error") return "text-rose-400";
  if (s === "building" || s === "pending") return "text-amber-400";
  return "text-zinc-400";
}

function statusDot(s: string): string {
  if (s === "success" || s === "ready") return "bg-emerald-400";
  if (s === "failed" || s === "error") return "bg-rose-400";
  if (s === "building" || s === "pending") return "bg-amber-400";
  return "bg-olive-400";
}

export function DashboardCard12() {
  const { data: projects, isLoading: loadingProjects } = useFrontedgeProjectsQuery();
  const [rows, setRows] = useState<ProjectRow[]>([]);
  const [loadingBuilds, setLoadingBuilds] = useState(false);

  const topProjectsKey = (projects ?? [])
    .slice(0, 3)
    .map((p) => p.id)
    .join(",");

  useEffect(() => {
    if (!projects || projects.length === 0 || !topProjectsKey) {
      setRows([]);
      return;
    }
    const top = projects.slice(0, 3);
    let active = true;

    (async () => {
      setLoadingBuilds(true);
      try {
        const token =
          localStorage.getItem("arcauth_token") ||
          localStorage.getItem("authx_token") ||
          "";
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        };

        const withBuilds: ProjectRow[] = await Promise.all(
          top.map(async (p) => {
            try {
              const bRes = await fetch(
                `${GATEWAY_URL}/api/projects/${p.id}/builds`,
                { headers }
              );
              if (!bRes.ok) return { project: p, build: null };
              const { builds = [] } = await bRes.json();
              return { project: p, build: (builds as Build[])[0] ?? null };
            } catch {
              return { project: p, build: null };
            }
          })
        );
        if (active) setRows(withBuilds);
      } catch {
        if (active) setRows([]);
      } finally {
        if (active) setLoadingBuilds(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [topProjectsKey]);

  const loading = loadingProjects || loadingBuilds;

  const repoName = (repo: string) => repo.split("/").pop() ?? repo;

  return (
    <div className="col-span-full xl:col-span-6 bg-black border border-zinc-800 rounded-lg transition-colors hover:border-zinc-700">
      <header className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between">
        <h2 className="font-semibold text-zinc-100 tracking-tight text-sm">
          Frontedge Projects
        </h2>
        <Link
          href="/frontedge-console"
          className="text-xs font-medium text-[#a98ef7] hover:text-zinc-100 transition-colors"
        >
          View Console &rarr;
        </Link>
      </header>

      <div className="p-3">
        <div>
          <header className="text-[11px] uppercase tracking-wider font-mono text-zinc-400 bg-black border border-zinc-800 rounded-md p-2.5 mb-2 font-semibold">
            Active Deployments
          </header>

          {loading ? (
            <div className="px-2 py-6 text-xs text-zinc-400 font-mono text-center">
              Loading projects…
            </div>
          ) : rows.length === 0 ? (
            <div className="px-2 py-6 text-xs text-zinc-400 font-mono text-center">
              No projects found — deploy one from Frontedge Console.
            </div>
          ) : (
            <ul className="my-1">
              {rows.map((row, i) => {
                const { project: p, build: b } = row;
                const name = repoName(p.repo);
                const deployUrl = b?.deploy_url;
                const commit = b?.commit_sha?.slice(0, 7);
                const status = b?.status ?? "—";
                const ago = timeAgo(b?.updated_at ?? b?.created_at);

                return (
                  <li key={p.id} className="flex px-2 py-1">
                    <div
                      className={`w-9 h-9 rounded-md shrink-0 ${ICON_COLORS[i % ICON_COLORS.length]} my-2 mr-3 flex items-center justify-center text-white`}
                    >
                      <Zap className="size-4" />
                    </div>
                    <div className="grow flex items-center border-b border-zinc-800 text-sm py-2">
                      <div className="grow flex justify-between items-center">
                        <div className="self-center min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-zinc-100 truncate">
                              {name}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-mono ${statusColor(status)}`}
                            >
                              <span
                                className={`size-1.5 rounded-full ${statusDot(status)}`}
                              />
                              {status}
                            </span>
                          </div>
                          <div className="text-xs text-zinc-400 font-mono mt-0.5 flex items-center gap-1.5 flex-wrap">
                            {deployUrl ? (
                              <a
                                href={deployUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:underline flex items-center gap-0.5 text-zinc-100 truncate max-w-[180px]"
                              >
                                <span className="truncate">
                                  {deployUrl.replace(/^https?:\/\//, "")}
                                </span>
                                <ExternalLink className="size-2.5 opacity-60 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-zinc-400">
                                no deploy url
                              </span>
                            )}
                            {commit && (
                              <>
                                <span>•</span>
                                <span className="flex items-center gap-0.5">
                                  <GitBranch className="size-3 text-[#a98ef7]" />
                                  <span>{commit}</span>
                                </span>
                              </>
                            )}
                            <span>•</span>
                            <span>{ago}</span>
                          </div>
                        </div>

                        <div className="shrink-0 self-center ml-2">
                          <Link
                            className="font-medium text-xs text-[#a98ef7] hover:text-zinc-100 transition-colors"
                            href="/frontedge-console"
                          >
                            View →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardCard12;
