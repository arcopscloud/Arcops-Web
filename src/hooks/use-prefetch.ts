"use client";
import { useEffect } from "react";
import { useQueryClient, queryOptions } from "@tanstack/react-query";
import { GATEWAY_URL } from "../config";

const getAuthHeaders = (): Record<string, string> => {
  if (typeof window === "undefined") return { "Content-Type": "application/json" };
  const token = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token") || "";
  const clean = token.replace(/^Bearer\s+/i, "").trim();
  return {
    "Content-Type": "application/json",
    ...(clean ? { Authorization: `Bearer ${clean}` } : {}),
  };
};

export interface FrontedgeProject {
  id: string;
  user_id?: string;
  repo: string;
  installation_id?: number;
  root_directory?: string;
  build_command?: string;
  output_directory?: string;
  created_at: string;
}

export interface ProjectsQueryData {
  projects: FrontedgeProject[];
  github_connected?: boolean;
  installation_id: number;
}

export const projectsQueryOptions = queryOptions<ProjectsQueryData>({
  queryKey: ["projects"],
  queryFn: async () => {
    const res = await fetch(`${GATEWAY_URL}/api/projects`, { headers: getAuthHeaders() });
    if (!res.ok) {
      throw new Error(`Failed to fetch projects (${res.status})`);
    }
    const data = await res.json();
    return {
      projects: Array.isArray(data.projects) ? data.projects : [],
      github_connected:
        typeof data.github_connected === "boolean" ? data.github_connected : undefined,
      installation_id: typeof data.installation_id === "number" ? data.installation_id : 0,
    };
  },
  staleTime: 5 * 60 * 1000,
  refetchOnWindowFocus: false,
  retry: 1,
});

export function usePrefetchConsoleData(enabled: boolean = false) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled) return;

    // Prefetch Frontedge projects only if enabled
    const projectsTimer = setTimeout(() => {
      queryClient.prefetchQuery(projectsQueryOptions);
    }, 1000);

    return () => {
      clearTimeout(projectsTimer);
    };
  }, [queryClient, enabled]);
}
