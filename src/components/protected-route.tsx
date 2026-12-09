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
    const raw =
      localStorage.getItem("arcauth_token") ||
      localStorage.getItem("authx_token");

    if (!raw) {
      router.replace("/login");
      setIsAuthorized(false);
      return;
    }

    const token = raw.replace(/^Bearer\s+/i, "").trim();
    const parts = token.split(".");
    if (parts.length === 3) {
      try {
        const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
        if (payload.exp && Date.now() >= payload.exp * 1000) {
          // Token is expired! Clean up and redirect to login
          localStorage.removeItem("arcauth_token");
          localStorage.removeItem("authx_token");
          localStorage.removeItem("arcauth_user");
          localStorage.removeItem("authx_user");
          router.replace("/login?expired=true");
          setIsAuthorized(false);
          return;
        }
      } catch {}
    }

    setIsAuthorized(true);
  }, [router]);

  if (isAuthorized === null || isAuthorized === false) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-muted-foreground font-mono text-sm">
        Verifying session...
      </div>
    );
  }

  return <>{children}</>;
}
