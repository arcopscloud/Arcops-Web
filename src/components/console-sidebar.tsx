"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlayCircle,
  Database,
  Table2,
  Workflow,
  Zap,
  HardDrive,
  CreditCard,
  Send,
  Key,
  Layers,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ArrowLeft,
  Server,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { arcauth } from "@/lib/arcauth";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  matchPrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    title: "Get Started",
    href: "/get-started",
    icon: PlayCircle,
    badge: "Setup",
  },
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Database Quotas",
    href: "/database-config",
    icon: Database,
    badge: "Managed",
  },
  {
    title: "DB Tables Browser",
    href: "/tables",
    icon: Table2,
  },
  {
    title: "Schema Visualizer",
    href: "/schema-visualizer",
    icon: Workflow,
  },
  {
    title: "Redis KV",
    href: "/kv",
    icon: Layers,
  },
  {
    title: "Frontedge Deploys",
    href: "/frontedge-console",
    icon: Zap,
    badge: "Edge",
  },
  {
    title: "BuckStream Storage",
    href: "/buckstream-console",
    icon: HardDrive,
  },
  {
    title: "Payments",
    href: "/payments",
    icon: CreditCard,
  },
  {
    title: "OTP & Delivery",
    href: "/delivery",
    icon: Send,
  },
  {
    title: "Settings & Keys",
    href: "/settings",
    icon: Key,
  },
];

export function ConsoleSidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [profileOpen, setProfileOpen] = useState<boolean>(false);
  const [confirmLogout, setConfirmLogout] = useState<boolean>(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("arcops_sidebar_expanded");
      if (stored !== null) {
        setExpanded(stored === "true");
      }
      const savedUser = localStorage.getItem("arcauth_user") || localStorage.getItem("authx_user");
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch {}
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
        setConfirmLogout(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSidebar = () => {
    setExpanded((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("arcops_sidebar_expanded", String(next));
      } catch {}
      return next;
    });
  };

  return (
    <aside
      className={cn(
        "relative flex flex-col shrink-0 h-screen bg-black border-r border-zinc-800 transition-all duration-300 ease-in-out z-40 select-none",
        expanded ? "w-64" : "w-16"
      )}
    >
      {/* Brand & Back to Home Header */}
      <div className="flex flex-col border-b border-zinc-800 p-3">
        <div className="flex items-center justify-between h-10">
          <Link
            href="/"
            className="flex items-center gap-2.5 overflow-hidden group"
            title="Arcops Home"
          >
            <img
              src="/favicon.ico"
              alt="Arcops Logo"
              className="size-7 object-contain shrink-0"
            />
            {expanded && (
              <div className="flex flex-col min-w-0">
                <span className="font-semibold text-base tracking-tight text-[#F5F5F5] leading-tight">
                  Arcops
                </span>
                <span className="text-[10px] font-medium text-[#737373]">
                  Cloud Console
                </span>
              </div>
            )}
          </Link>

          {/* Toggle Button */}
          <button
            onClick={toggleSidebar}
            aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
            className="size-7 rounded-md bg-black border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors shrink-0 cursor-pointer"
          >
            {expanded ? (
              <ChevronLeft className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            )}
          </button>
        </div>

        {/* Back to Home Link */}
        {expanded ? (
          <Link
            href="/"
            className="mt-2.5 flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-medium text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#111111] transition-colors"
          >
            <ArrowLeft className="size-3 text-[#737373]" />
            <span>Back to Home</span>
          </Link>
        ) : (
          <Link
            href="/"
            className="mt-2 flex items-center justify-center size-8 mx-auto rounded text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#111111] transition-colors"
            title="Back to Home"
          >
            <ArrowLeft className="size-3.5 text-[#737373]" />
          </Link>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-1 scrollbar-thin scrollbar-thumb-zinc-800">
        {expanded && (
          <p className="px-2.5 mb-1.5 text-[11px] font-medium text-[#737373]">
            Services
          </p>
        )}

        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.matchPrefix && pathname.startsWith(item.matchPrefix));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              title={!expanded ? item.title : undefined}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors duration-150",
                isActive
                  ? "bg-[#111111] text-[#F5F5F5] border border-[#262626]"
                  : "text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#0A0A0A]"
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0 transition-colors",
                  isActive
                    ? "text-[#F5F5F5]"
                    : "text-[#737373] group-hover:text-[#F5F5F5]"
                )}
              />

              {expanded && (
                <div className="flex items-center justify-between flex-1 min-w-0">
                  <span className="truncate">{item.title}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#0A0A0A] text-[#A3A3A3] border border-[#262626]">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Tenant Profile (Single Unified Box) */}
      <div ref={profileRef} className="relative border-t border-[#1C1C1C] bg-black p-2.5">
        {/* Floating popout only when sidebar is collapsed */}
        {profileOpen && !expanded && (
          <div className="absolute left-full bottom-2 ml-2 w-64 p-3 bg-[#0A0A0A] border border-[#262626] rounded-lg z-50 space-y-2.5">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#1C1C1C]">
              <div className="size-8 rounded-full border border-[#262626] bg-black overflow-hidden shrink-0">
                <img
                  src={`https://api.dicebear.com/7.x/identicon/svg?seed=${
                    currentUser?.email || "developer"
                  }`}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-mono text-[#F5F5F5] truncate" title={currentUser?.email}>
                  {currentUser?.email || "developer@arcops.cloud"}
                </p>
                <p className="text-[11px] text-[#737373] font-mono">
                  {currentUser?.plan_tier === 2 ? "Premium" : currentUser?.plan_tier === 1 ? "Pro" : "Hobby"}
                </p>
              </div>
            </div>

            {!confirmLogout ? (
              <button
                type="button"
                onClick={() => setConfirmLogout(true)}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium bg-[#141414] hover:bg-red-950/60 border border-[#262626] hover:border-red-900/60 text-red-400 transition-colors cursor-pointer"
              >
                <LogOut className="size-3.5" />
                <span>Log Out</span>
              </button>
            ) : (
              <div className="space-y-2 py-0.5">
                <p className="text-[11px] text-[#D4D4D4] font-medium text-center">Are you sure you want to log out?</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => arcauth.logout(true)}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmLogout(false)}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold bg-[#141414] hover:bg-[#1C1C1C] border border-[#262626] text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Unified Profile Box when Sidebar is Expanded */}
        <div className="w-full rounded-lg transition-all">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => {
                if (prev) setConfirmLogout(false);
                return !prev;
              });
            }}
            className="w-full flex items-center justify-between gap-2.5 p-1 rounded-lg hover:bg-[#0A0A0A] transition-colors text-left cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="size-8 rounded-full border border-[#262626] bg-black overflow-hidden shrink-0">
                <img
                  src={`https://api.dicebear.com/7.x/identicon/svg?seed=${
                    currentUser?.email || "developer"
                  }`}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              {expanded && (
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "font-semibold truncate leading-tight transition-all",
                      profileOpen
                        ? "text-xs font-mono text-[#F5F5F5]"
                        : "text-xs text-[#F5F5F5]"
                    )}
                    title={currentUser?.email}
                  >
                    {profileOpen
                      ? currentUser?.email || "developer@arcops.cloud"
                      : currentUser?.email?.split("@")[0] || "Developer"}
                  </p>
                  <p className="text-[11px] text-[#737373] font-mono truncate">
                    {currentUser?.plan_tier === 2 ? "Premium" : currentUser?.plan_tier === 1 ? "Pro" : "Hobby"}
                  </p>
                </div>
              )}
            </div>
            {expanded && (
              <div className="text-[#737373] group-hover:text-[#F5F5F5] transition-colors shrink-0 pr-1">
                {profileOpen ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
              </div>
            )}
          </button>

          {/* Bottom Logout Button natively appearing in this same box */}
          {profileOpen && expanded && (
            <div className="mt-2.5 pt-2 border-t border-[#1C1C1C]">
              {!confirmLogout ? (
                <button
                  type="button"
                  onClick={() => setConfirmLogout(true)}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium bg-[#0A0A0A] hover:bg-red-950/60 border border-[#262626] hover:border-red-900/60 text-red-400 transition-colors cursor-pointer"
                >
                  <LogOut className="size-3.5" />
                  <span>Log Out</span>
                </button>
              ) : (
                <div className="space-y-2 py-1">
                  <p className="text-[11px] text-[#D4D4D4] font-medium text-center">
                    Are you sure you want to log out?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => arcauth.logout(true)}
                      className="flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmLogout(false)}
                      className="flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold bg-[#141414] hover:bg-[#1C1C1C] border border-[#262626] text-[#F5F5F5] transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
export default ConsoleSidebar;

