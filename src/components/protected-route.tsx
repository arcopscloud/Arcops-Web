'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const currentPath =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : "/dashboard";
    const redirectQuery =
      currentPath && currentPath !== "/" && currentPath !== "/login"
        ? `redirect=${encodeURIComponent(currentPath)}`
        : "";

    const raw =
      localStorage.getItem("arcauth_token") ||
      localStorage.getItem("authx_token");

    if (!raw) {
      router.replace(redirectQuery ? `/login?${redirectQuery}` : "/login");
      const id = requestAnimationFrame(() => setIsAuthorized(false));
      return () => cancelAnimationFrame(id);
    }

    const token = raw.replace(/^Bearer\s+/i, "").trim();
    const parts = token.split(".");
    if (parts.length === 3) {
      try {
        const payload = JSON.parse(
          atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")),
        );
        if (payload.exp && Date.now() >= payload.exp * 1000) {
          localStorage.removeItem("arcauth_token");
          localStorage.removeItem("authx_token");
          localStorage.removeItem("arcauth_user");
          localStorage.removeItem("authx_user");
          const query = redirectQuery ? `expired=true&${redirectQuery}` : "expired=true";
          router.replace(`/login?${query}`);
          const id = requestAnimationFrame(() => setIsAuthorized(false));
          return () => cancelAnimationFrame(id);
        }
      } catch {}
    }

    const id = requestAnimationFrame(() => setIsAuthorized(true));
    return () => cancelAnimationFrame(id);
  }, [router]);

  if (isAuthorized === null || isAuthorized === false) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-[#737373] font-mono text-xs">
        Verifying session...
      </div>
    );
  }

  return <>{children}</>;
}
