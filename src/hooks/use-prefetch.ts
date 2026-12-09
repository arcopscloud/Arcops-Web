"use client";
import { useEffect } from "react";
import { useQueryClient, queryOptions } from "@tanstack/react-query";
import { GATEWAY_URL } from "../config";

const getAuthHeaders = () => {
  const token = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const projectsQueryOptions = queryOptions({
  queryKey: ["projects"],
  queryFn: async () => {
    const res = await fetch(`${GATEWAY_URL}/api/projects`, { headers: getAuthHeaders() });
    if (!res.ok) return [];
    const data = await res.json();
    return data.projects || [];
  },
  staleTime: 60000,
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
