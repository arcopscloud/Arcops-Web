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
  if (!iso) return "-";
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function statusColor(s: string): string {
  if (s === "success" || s === "ready") return "text-emerald-400";
  if (s === "failed" || s === "error") return "text-rose-400";
  if (s === "building" || s === "pending") return "text-amber-400";
  return "text-[#A3A3A3]";
}

function statusDot(s: string): string {
  if (s === "success" || s === "ready") return "bg-emerald-400";
  if (s === "failed" || s === "error") return "bg-rose-400";
  if (s === "building" || s === "pending") return "bg-amber-400";
  return "bg-[#737373]";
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
      const id = requestAnimationFrame(() => setRows([]));
      return () => cancelAnimationFrame(id);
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
  }, [projects, topProjectsKey]);

  const loading = loadingProjects || loadingBuilds;

  const repoName = (repo: string) => repo.split("/").pop() ?? repo;

  return (
    <div className="group/card col-span-full xl:col-span-6 bg-[#07060A] border border-[#221D2D] rounded-xl transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#3B3152] hover:bg-[#0B0911] motion-safe:hover:-translate-y-0.5">
      <header className="px-5 py-3.5 border-b border-[#181421] flex items-center justify-between">
        <h2 className="font-semibold text-[#F4F2F8] tracking-[-0.015em] text-sm">
          Frontedge Projects
        </h2>
        <Link
          href="/frontedge-console"
          className="arc-link text-xs font-medium text-[#9B93AD] hover:text-[#DCD0FC]"
        >
          View Console &rarr;
        </Link>
      </header>

      <div className="p-3">
        <div>
          <div className="text-[11px] font-medium text-[#9B93AD] bg-[#0D0B14] border border-[#1E1928] rounded-lg px-3 py-2 mb-2">
            Active deployments
          </div>

          {loading ? (
            <div className="px-2 py-6 text-xs text-[#7A728B] font-mono text-center">
              Loading projects...
            </div>
          ) : rows.length === 0 ? (
            <div className="px-2 py-6 text-xs text-[#7A728B] font-mono text-center">
              No projects deployed yet.
            </div>
          ) : (
            <ul className="my-1">
              {rows.map((row) => {
                const { project: p, build: b } = row;
                const name = repoName(p.repo);
                const deployUrl = b?.deploy_url;
                const commit = b?.commit_sha?.slice(0, 7);
                const status = b?.status ?? "ready";
                const ago = timeAgo(b?.updated_at ?? b?.created_at);

                return (
                  <li key={p.id} className="flex px-2 py-1 hover:bg-[#100D18]/80 transition-colors duration-150 rounded-md">
                    <div className="w-8 h-8 rounded-lg shrink-0 bg-[#100D18] border border-[#241F30] my-2 mr-3 flex items-center justify-center text-[#B99DF7]">
                      <Zap className="size-4" />
                    </div>
                    <div className="grow flex items-center border-b border-[#181421] text-sm py-2">
                      <div className="grow flex justify-between items-center">
                        <div className="self-center min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-[#F4F2F8] truncate text-xs">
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
                          <div className="text-xs text-[#7A728B] font-mono mt-0.5 flex items-center gap-1.5 flex-wrap">
                            {deployUrl ? (
                              <a
                                href={deployUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:underline flex items-center gap-0.5 text-[#D1CBE0] truncate max-w-[180px]"
                              >
                                <span className="truncate">
                                  {deployUrl.replace(/^https?:\/\//, "")}
                                </span>
                                <ExternalLink className="size-2.5 opacity-60 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-[#7A728B]">
                                no deploy url
                              </span>
                            )}
                            {commit && (
                              <>
                                <span>·</span>
                                <span className="flex items-center gap-0.5">
                                  <GitBranch className="size-3 text-[#7A728B]" />
                                  <span>{commit}</span>
                                </span>
                              </>
                            )}
                            <span>·</span>
                            <span>{ago}</span>
                          </div>
                        </div>

                        <div className="shrink-0 self-center ml-2">
                          <Link
                            className="arc-link font-medium text-xs text-[#9B93AD] hover:text-[#DCD0FC]"
                            href="/frontedge-console"
                          >
                            View &rarr;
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
