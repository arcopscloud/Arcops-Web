'use client';

import React, { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { SqlDrawer } from "@/components/sql-drawer";
import { arcauth } from "@/lib/arcauth";
import { usePrefetchConsoleData } from "@/hooks/use-prefetch";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,
      },
    },
  }));

  const [isSqlDrawerOpen, setIsSqlDrawerOpen] = useState(false);

  // Extract OAuth token from URL params on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const urlUser = params.get("user");

    if (urlToken) {
      localStorage.setItem("arcauth_token", urlToken);
      localStorage.setItem("authx_token", urlToken);
      if (urlUser) {
        try {
          const decodedUser = JSON.parse(decodeURIComponent(urlUser));
          localStorage.setItem("arcauth_user", JSON.stringify(decodedUser));
          localStorage.setItem("authx_user", JSON.stringify(decodedUser));
        } catch { }
      }
      window.history.replaceState({}, document.title, window.location.pathname);
      window.dispatchEvent(new Event("arcauth_login_success"));
      window.dispatchEvent(new Event("authx_login_success"));
      queryClient.invalidateQueries({ queryKey: ["me"] });
    }
  }, [queryClient]);

  useEffect(() => {
    const handleOpen = () => setIsSqlDrawerOpen(true);
    window.addEventListener("open_sql_drawer", handleOpen);
    return () => window.removeEventListener("open_sql_drawer", handleOpen);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SessionListener />
      {children}
      <SqlDrawer
        isOpen={isSqlDrawerOpen}
        onClose={() => setIsSqlDrawerOpen(false)}
      />
    </QueryClientProvider>
  );
}

function SessionListener() {
  // Console data is fetched on-demand by Tier 1 dashboard cards and cached for Tier 2 consoles
  usePrefetchConsoleData(false);
  useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const user = await arcauth.getMe();
      if (user) {
        localStorage.setItem("arcauth_user", JSON.stringify(user));
        localStorage.setItem("authx_user", JSON.stringify(user));
        window.dispatchEvent(new Event("arcauth_login_success"));
        window.dispatchEvent(new Event("authx_login_success"));
      }
      return user;
    },
    placeholderData: () => {
      if (typeof window === "undefined") return null;
      try {
        const raw = localStorage.getItem("arcauth_user") || localStorage.getItem("authx_user");
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },
    enabled: typeof window !== "undefined" && !!(
      localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token")
    ),
    retry: false,
  });

  return null;
}
