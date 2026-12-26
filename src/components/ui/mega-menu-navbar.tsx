"use client";

import * as React from "react";
import Link from "next/link";
import {
  BarChart3,
  Building2,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  HardDrive,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  MessagesSquare,
  MoveRight,
  Rocket,
  ShieldCheck,
  Table2,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { GATEWAY_URL } from "@/config";
import { cn } from "@/lib/utils";

export interface MegaMenuItem {
  title: string;
  description?: string;
  href: string;
  icon?: LucideIcon;
  iconClassName?: string;
  badge?: string;
  external?: boolean;
}

export interface MegaMenuResourceGroup {
  title: string;
  links: MegaMenuItem[];
}

export interface MegaMenuNavbarProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  brandName?: string;
  brandHref?: string;
  logo?: React.ReactNode;
  features?: MegaMenuItem[];
  products?: MegaMenuItem[];
  useCases?: MegaMenuItem[];
  resourceGroups?: MegaMenuResourceGroup[];
  pricingHref?: string;
  loginHref?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

type DesktopMenu = "products" | "resources" | "profile" | null;
type MobileSection = "products" | "resources";

interface AuthUser {
  name?: string;
  full_name?: string;
  email?: string;
  avatar_url?: string;
  plan_tier?: number;
}

const DEFAULT_PRODUCTS: MegaMenuItem[] = [
  {
    title: "DBMux",
    description: "Postgres, MySQL, SQLite, MongoDB, Redis & Vector",
    href: "/dbmux",
    icon: Database,
    iconClassName: "text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors",
  },
  {
    title: "BuckStream",
    description: "Private storage for images, videos, docs & files",
    href: "/buckstream",
    icon: HardDrive,
    iconClassName: "text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors",
  },
  {
    title: "Frontedge",
    description: "Direct & GitHub deploys straight to prod",
    href: "/frontedge",
    icon: Zap,
    iconClassName: "text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors",
  },
  {
    title: "ArcAuth",
    description: "OAuth, Email & Mobile OTPs, Checkout & API keys",
    href: "/arcauth",
    icon: ShieldCheck,
    iconClassName: "text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors",
  },
  {
    title: "Paperplane",
    description: "Built-in Email & Mobile OTPs with $0 verify fees",
    href: "/paperplane",
    icon: MessagesSquare,
    iconClassName: "text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors",
  },
];

const DEFAULT_CONSOLE_ITEMS: MegaMenuItem[] = [
  {
    title: "Overview",
    description: "Cluster health, usage quotas & quick start",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    title: "Tables & SQL",
    description: "Browse tables, edit rows & run SQL queries",
    href: "/tables",
    icon: Table2,
  },
  {
    title: "Schema Visualizer",
    description: "Interactive ER diagram & foreign key links",
    href: "/schema-visualizer",
    icon: Code2,
  },
  {
    title: "Storage Console",
    description: "Upload, inspect & manage private files",
    href: "/buckstream-console",
    icon: FolderKanban,
  },
  {
    title: "Frontedge Deploys",
    description: "Live builds, GitHub repos & deploy logs",
    href: "/frontedge-console",
    icon: Rocket,
  },
  {
    title: "Settings & Keys",
    description: "API keys, database config & OTP providers",
    href: "/settings",
    icon: KeyRound,
  },
];

const DEFAULT_COMPANY_LINKS: MegaMenuItem[] = [
  { title: "About", href: "/about", icon: Building2 },
  { title: "Contact", href: "/contact", icon: MessagesSquare },
  {
    title: "Open Source (OSS)",
    href: "https://oss.arcopscloud.in",
    icon: ExternalLink,
    external: true,
  },
  {
    title: "Self-Host on GitHub",
    href: "https://github.com/Parthtiw710/Arcops_1.0",
    icon: ExternalLink,
    external: true,
  },
  { title: "Privacy Policy", href: "/privacy", icon: FileText },
  { title: "Terms & Conditions", href: "/terms", icon: FileText },
];

const DEFAULT_RESOURCE_GROUPS: MegaMenuResourceGroup[] = [
  {
    title: "Console",
    links: DEFAULT_CONSOLE_ITEMS,
  },
  {
    title: "Company",
    links: DEFAULT_COMPANY_LINKS,
  },
];

function getPlanTierLabel(planTier?: number): string {
  if (typeof planTier === "number" && planTier >= 3) return "ENTERPRISE";
  if (planTier === 2) return "PREMIUM";
  if (planTier === 1) return "PRO";
  return "FREE";
}

function readStoredUser(): AuthUser | null {
  try {
    const saved = localStorage.getItem("arcauth_user") || localStorage.getItem("authx_user");
    if (saved) return JSON.parse(saved) as AuthUser;
    const rawToken = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
    if (!rawToken) return null;
    const parts = rawToken.replace(/^Bearer\s+/i, "").trim().split(".");
    if (parts.length === 3) {
      const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
      if (payload.exp && Date.now() >= payload.exp * 1000) return null;
      return {
        email: payload.email || payload.sub || undefined,
        name: payload.name || payload.full_name || undefined,
        full_name: payload.full_name || payload.name || undefined,
        avatar_url:
          typeof payload.avatar_url === "string" && payload.avatar_url.trim()
            ? payload.avatar_url.trim()
            : typeof payload.picture === "string" && payload.picture.trim()
              ? payload.picture.trim()
              : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

function NavAction({
  href,
  children,
  variant = "primary",
  className,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50",
        variant === "primary" &&
          "bg-[#F5F5F5] text-[#000000] hover:bg-white font-semibold",
        variant === "ghost" &&
          "text-[#A3A3A3] hover:bg-white/[0.06] hover:text-[#F5F5F5]",
        variant === "outline" &&
          "border border-[#262626] bg-[#111111] text-[#F5F5F5] hover:border-[#3F3F3F] hover:text-white",
        className,
      )}
    >
      {children}
    </Link>
  );
}

function Brand({
  brandName = "Arcops",
  brandHref = "/",
  logo,
  onNavigate,
}: {
  brandName?: string;
  brandHref?: string;
  logo?: React.ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={brandHref}
      onClick={onNavigate}
      className="relative z-10 flex shrink-0 items-center gap-2.5 group"
    >
      {logo ?? (
        <img
          src="/favicon.ico"
          alt="Arcops Logo"
          className="size-7 object-contain shrink-0 group-hover:scale-105 transition-transform"
        />
      )}
      <span className="font-semibold text-[17px] tracking-tight text-white">
        {brandName}
      </span>
    </Link>
  );
}

function MenuTrigger({
  id,
  label,
  isOpen,
  onToggle,
  onOpen,
}: {
  id: string;
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={id}
      onClick={onToggle}
      onFocus={onOpen}
      className={cn(
        "flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
        "text-[#A3A3A3] hover:bg-white/[0.06] hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50",
        isOpen && "bg-white/[0.08] text-[#F5F5F5]",
      )}
    >
      {label}
      <ChevronDown
        className={cn(
          "size-3.5 opacity-60 transition-transform duration-200",
          isOpen && "rotate-180",
        )}
      />
    </button>
  );
}

function ProductGrid({
  items,
  onNavigate,
}: {
  items: MegaMenuItem[];
  onNavigate: () => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.title}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group/item flex items-start gap-3 rounded-lg p-3 transition-colors",
              "hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50",
            )}
          >
            {Icon ? (
              <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[#262626] bg-[#161616] transition-colors group-hover/item:border-[#323232]">
                <Icon className={cn("size-4", item.iconClassName ?? "text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors")} />
              </span>
            ) : null}

            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="text-sm font-medium text-[#F5F5F5]">
                  {item.title}
                </span>
                {item.badge ? (
                  <span className="rounded-full border border-[#2A2A2A] bg-[#1C1C1C] px-1.5 py-0.5 text-[10px] font-medium text-[#D4D4D4]">
                    {item.badge}
                  </span>
                ) : null}
              </span>
              {item.description ? (
                <span className="mt-1 block text-xs leading-relaxed text-[#A3A3A3]">
                  {item.description}
                </span>
              ) : null}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

function DesktopDropdown({
  id,
  open,
  className,
  children,
}: {
  id: string;
  open: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={id}
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className={cn(
        "absolute left-0 top-full z-50 pt-3 transition-all duration-200",
        open
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-2 opacity-0 pointer-events-none",
        className,
      )}
    >
      {children}
    </div>
  );
}

function MobileAccordion({
  title,
  value,
  openSection,
  onToggle,
  children,
}: {
  title: string;
  value: MobileSection;
  openSection: MobileSection | null;
  onToggle: (value: MobileSection) => void;
  children: React.ReactNode;
}) {
  const isOpen = openSection === value;
  const contentId = `mobile-${value}-content`;

  return (
    <div className="border-b border-[#262626]">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => onToggle(value)}
        className="flex w-full items-center justify-between py-4 text-sm font-medium text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50"
      >
        {title}
        <ChevronDown
          className={cn(
            "size-4 text-zinc-400 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <div
        id={contentId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          isOpen ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="ml-2 flex flex-col gap-1 border-l-2 border-[#262626] pl-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMenuItem({ item, onNavigate }: { item: MegaMenuItem; onNavigate: () => void }) {
  const Icon = item.icon;

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className="group/item flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-[#A3A3A3] transition-colors hover:bg-white/[0.05] hover:text-[#F5F5F5]"
      >
        {Icon ? <Icon className={cn("size-4 text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors", item.iconClassName)} /> : null}
        <span>{item.title}</span>
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="group/item flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-[#A3A3A3] transition-colors hover:bg-white/[0.05] hover:text-[#F5F5F5]"
    >
      {Icon ? <Icon className={cn("size-4 text-[#A3A3A3] group-hover/item:text-[#F5F5F5] transition-colors", item.iconClassName)} /> : null}
      <span>{item.title}</span>
    </Link>
  );
}

export function MegaMenuNavbar({
  brandName = "Arcops",
  brandHref = "/",
  logo,
  features,
  products,
  useCases = DEFAULT_CONSOLE_ITEMS,
  resourceGroups = DEFAULT_RESOURCE_GROUPS,
  pricingHref = "/pricing",
  loginHref = "/login",
  ctaHref = "/get-started",
  ctaLabel = "Get Started",
  className,
  ...props
}: MegaMenuNavbarProps) {
  const productItems = products ?? features ?? DEFAULT_PRODUCTS;
  const [openMenu, setOpenMenu] = React.useState<DesktopMenu>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState<MobileSection | null>(null);
  const [currentUser, setCurrentUser] = React.useState<AuthUser | null>(null);
  const [avatarFailed, setAvatarFailed] = React.useState(false);
  const navRef = React.useRef<HTMLElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const syncAuth = () => {
      setCurrentUser(readStoredUser());

      const token = localStorage.getItem("arcauth_token") || localStorage.getItem("authx_token");
      if (token) {
        fetch(`${GATEWAY_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then((res) => (res.ok ? res.json() : null))
          .then((user: AuthUser | null) => {
            if (user) {
              localStorage.setItem("arcauth_user", JSON.stringify(user));
              localStorage.setItem("authx_user", JSON.stringify(user));
              setCurrentUser(user);
            }
          })
          .catch(() => {});
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (
        event.key === null ||
        event.key === "arcauth_user" ||
        event.key === "authx_user" ||
        event.key === "arcauth_token" ||
        event.key === "authx_token"
      ) {
        syncAuth();
      }
    };

    syncAuth();
    window.addEventListener("arcauth_login_success", syncAuth);
    window.addEventListener("authx_login_success", syncAuth);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("arcauth_login_success", syncAuth);
      window.removeEventListener("authx_login_success", syncAuth);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("arcauth_token");
    localStorage.removeItem("arcauth_user");
    localStorage.removeItem("authx_token");
    localStorage.removeItem("authx_user");
    setCurrentUser(null);
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
    window.dispatchEvent(new Event("arcauth_login_success"));
    window.dispatchEvent(new Event("authx_login_success"));
  };

  React.useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenMenu(null);
      setMobileOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const closeDesktop = () => setOpenMenu(null);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSection(null);
  };

  const toggleDesktopMenu = (menu: Exclude<DesktopMenu, null>) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const toggleMobileSection = (section: MobileSection) => {
    setMobileSection((current) => (current === section ? null : section));
  };

  const planTierLabel = getPlanTierLabel(currentUser?.plan_tier);
  const displayName =
    currentUser?.name || currentUser?.full_name || currentUser?.email?.split("@")[0] || "Developer";
  const realAvatarUrl =
    typeof currentUser?.avatar_url === "string" && currentUser.avatar_url.trim()
      ? currentUser.avatar_url.trim()
      : "";
  const fallbackAvatarSrc = `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(
    currentUser?.email || "user",
  )}`;
  const avatarSrc = realAvatarUrl && !avatarFailed ? realAvatarUrl : fallbackAvatarSrc;

  React.useEffect(() => {
    setAvatarFailed(false);
  }, [realAvatarUrl]);

  return (
    <header
      {...props}
      ref={navRef}
      className={cn(
        "sticky top-0 z-50 w-full border-b border-[#1C1C1C] bg-[#000000] text-zinc-100",
        className,
      )}
      onMouseLeave={(event) => {
        setOpenMenu(null);
        props.onMouseLeave?.(event);
      }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Brand brandName={brandName} brandHref={brandHref} logo={logo} />

            <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
              <ul className="flex items-center gap-1">
                <li className="relative" onMouseEnter={() => setOpenMenu("products")}>
                  <MenuTrigger
                    id="products-mega-menu"
                    label="Products"
                    isOpen={openMenu === "products"}
                    onToggle={() => toggleDesktopMenu("products")}
                    onOpen={() => setOpenMenu("products")}
                  />
                  <DesktopDropdown
                    id="products-mega-menu"
                    open={openMenu === "products"}
                    className="w-[620px]"
                  >
                    <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-4 shadow-2xl">
                      <ProductGrid items={productItems} onNavigate={closeDesktop} />
                      <div className="mt-4 flex items-center justify-between border-t border-[#1C1C1C] px-2 pt-3.5">
                        <a
                          href="https://oss.arcopscloud.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeDesktop}
                          className="text-xs text-[#737373] hover:text-[#F5F5F5] transition-colors"
                        >
                          Go to Open Source Console
                        </a>
                        <Link
                          href={pricingHref}
                          onClick={closeDesktop}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                        >
                          Compare plans
                          <MoveRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </DesktopDropdown>
                </li>

                <li>
                  <Link
                    href="/dashboard"
                    onClick={closeDesktop}
                    className="inline-flex rounded-md px-3.5 py-2 text-sm font-medium text-[#A3A3A3] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50"
                  >
                    Dashboard
                  </Link>
                </li>

                <li>
                  <Link
                    href={pricingHref}
                    className="inline-flex rounded-md px-3.5 py-2 text-sm font-medium text-[#A3A3A3] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50"
                  >
                    Pricing
                  </Link>
                </li>

                <li>
                  <Link
                    href="/docs"
                    onClick={closeDesktop}
                    className="inline-flex rounded-md px-3.5 py-2 text-sm font-medium text-[#A3A3A3] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50"
                  >
                    Docs
                  </Link>
                </li>

                <li className="relative" onMouseEnter={() => setOpenMenu("resources")}>
                  <MenuTrigger
                    id="resources-mega-menu"
                    label="Resources"
                    isOpen={openMenu === "resources"}
                    onToggle={() => toggleDesktopMenu("resources")}
                    onOpen={() => setOpenMenu("resources")}
                  />
                  <DesktopDropdown
                    id="resources-mega-menu"
                    open={openMenu === "resources"}
                    className="left-1/2 w-[480px] -translate-x-1/2"
                  >
                    <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-5 shadow-2xl">
                      <div className="grid grid-cols-2 gap-6">
                        {resourceGroups.map((group) => (
                          <div key={group.title} className="flex flex-col gap-1">
                            <h4 className="mb-1.5 px-2 text-xs font-medium text-[#737373]">
                              {group.title}
                            </h4>
                            {(group.title === "Console" ? useCases : group.links).map((item) => {
                              const Icon = item.icon;
                              if (item.external) {
                                return (
                                  <a
                                    key={item.title}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={closeDesktop}
                                    className="group/link flex items-center gap-2.5 rounded-md px-2 py-2 text-sm text-[#A3A3A3] transition-colors hover:bg-white/[0.05] hover:text-[#F5F5F5]"
                                  >
                                    {Icon ? <Icon className="size-4 text-[#737373] group-hover/link:text-[#F5F5F5] transition-colors" /> : null}
                                    <span>{item.title}</span>
                                  </a>
                                );
                              }
                              return (
                                <Link
                                  key={item.title}
                                  href={item.href}
                                  onClick={closeDesktop}
                                  className="group/link flex items-center gap-2.5 rounded-md px-2 py-2 text-sm text-[#A3A3A3] transition-colors hover:bg-white/[0.05] hover:text-[#F5F5F5]"
                                >
                                  {Icon ? <Icon className="size-4 text-[#737373] group-hover/link:text-[#F5F5F5] transition-colors" /> : null}
                                  <span>{item.title}</span>
                                </Link>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  </DesktopDropdown>
                </li>
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="hidden lg:flex items-center gap-3">
                <span className="px-2 py-0.5 rounded border border-[#2A2A2A] bg-[#161616] text-[#D4D4D4] text-[10px] font-medium">
                  {planTierLabel}
                </span>

                <div className="relative">
                  <button
                    type="button"
                    aria-label="User Profile"
                    onClick={() => toggleDesktopMenu("profile")}
                    className={cn(
                      "relative size-9 rounded-full p-[1.5px] transition-all cursor-pointer group focus:outline-none",
                      "bg-[#2A2A2A] hover:bg-[#3F3F3F]",
                      openMenu === "profile" && "ring-2 ring-[#A3A3A3]/50",
                    )}
                  >
                    <div className="w-full h-full rounded-full bg-[#000000] overflow-hidden flex items-center justify-center">
                      <img
                        src={avatarSrc}
                        alt="User Avatar"
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>

                  {openMenu === "profile" && (
                    <div className="absolute right-0 mt-3 w-64 rounded-lg border border-[#262626] bg-[#111111] p-4 shadow-2xl z-50">
                      <div className="flex items-center gap-3 pb-3 border-b border-[#262626] mb-3">
                        <div className="size-10 rounded-full border border-[#2A2A2A] bg-[#000000] overflow-hidden shrink-0">
                          <img
                            src={avatarSrc}
                            alt="Avatar"
                            referrerPolicy="no-referrer"
                            onError={() => setAvatarFailed(true)}
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#F5F5F5] truncate">
                            {displayName}
                          </p>
                          <p className="text-[11px] text-[#A3A3A3] truncate">
                            {currentUser.email || ""}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Link
                          href="/dashboard"
                          onClick={closeDesktop}
                          className="group/link flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] rounded-md hover:bg-white/[0.05] transition-colors"
                        >
                          <LayoutDashboard className="size-4 text-[#A3A3A3] group-hover/link:text-[#F5F5F5] transition-colors" />
                          Developer Console
                        </Link>
                        <Link
                          href="/tables"
                          onClick={closeDesktop}
                          className="group/link flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#A3A3A3] hover:text-[#F5F5F5] rounded-md hover:bg-white/[0.05] transition-colors"
                        >
                          <Table2 className="size-4 text-[#A3A3A3] group-hover/link:text-[#F5F5F5] transition-colors" />
                          Database Tables
                        </Link>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-400 hover:text-rose-300 rounded-lg hover:bg-rose-500/10 transition-colors text-left"
                        >
                          <LogOut className="size-4 text-rose-400" />
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="hidden items-center gap-2 lg:flex">
                <NavAction href={loginHref} variant="ghost">
                  Log in
                </NavAction>
                <NavAction href={ctaHref}>{ctaLabel}</NavAction>
              </div>
            )}

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="flex size-10 items-center justify-center rounded-md text-zinc-400 hover:bg-[#111111] hover:text-white lg:hidden"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </div>

      <div
        aria-hidden={!mobileOpen}
        onClick={closeMobile}
        className={cn(
          "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? true : undefined}
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-[#262626] bg-[#000000] p-6 text-[#F5F5F5] shadow-2xl transition-transform duration-300 ease-out lg:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <Brand brandName={brandName} brandHref={brandHref} logo={logo} onNavigate={closeMobile} />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeMobile}
            aria-label="Close navigation menu"
            className="flex size-10 items-center justify-center rounded-md text-[#A3A3A3] transition-colors hover:bg-[#111111] hover:text-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3A3A3]/50"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="-mx-6 flex-1 overflow-y-auto px-6">
          <MobileAccordion
            title="Products"
            value="products"
            openSection={mobileSection}
            onToggle={toggleMobileSection}
          >
            {productItems.map((item) => (
              <MobileMenuItem key={item.title} item={item} onNavigate={closeMobile} />
            ))}
          </MobileAccordion>

          <Link
            href="/dashboard"
            onClick={closeMobile}
            className="block border-b border-[#262626] py-4 text-sm font-medium text-[#F5F5F5] hover:text-white transition-colors"
          >
            Dashboard
          </Link>

          <Link
            href={pricingHref}
            onClick={closeMobile}
            className="block border-b border-[#262626] py-4 text-sm font-medium text-[#F5F5F5] hover:text-white transition-colors"
          >
            Pricing
          </Link>

          <Link
            href="/docs"
            onClick={closeMobile}
            className="block border-b border-[#262626] py-4 text-sm font-medium text-[#F5F5F5] hover:text-white transition-colors"
          >
            Docs
          </Link>

          <MobileAccordion
            title="Resources"
            value="resources"
            openSection={mobileSection}
            onToggle={toggleMobileSection}
          >
            {resourceGroups.flatMap((group) =>
              group.links.map((item) => (
                <MobileMenuItem key={`${group.title}-${item.title}`} item={item} onNavigate={closeMobile} />
              )),
            )}
          </MobileAccordion>
        </nav>

        {currentUser ? (
          <div className="mt-auto pt-6">
            <div className="rounded-xl border border-[#262626] bg-[#111111] p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full border border-[#2A2A2A] bg-[#000000] overflow-hidden shrink-0">
                  <img
                    src={avatarSrc}
                    alt="Avatar"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-medium text-[#F5F5F5] truncate">{displayName}</p>
                    <span className="px-1.5 py-0.5 rounded border border-[#2A2A2A] bg-[#161616] text-[#D4D4D4] text-[10px] font-medium shrink-0">
                      {planTierLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A3A3A3] truncate">
                    {currentUser.email || ""}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#262626]">
                <NavAction href={ctaHref} className="w-full text-xs" onClick={closeMobile}>
                  {ctaLabel}
                </NavAction>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md border border-[#262626] bg-[#000000] px-3 text-xs font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors cursor-pointer"
                >
                  <LogOut className="size-3.5" />
                  <span>Log out</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
            <NavAction href={loginHref} variant="outline" className="w-full" onClick={closeMobile}>
              Log in
            </NavAction>
            <NavAction href={ctaHref} className="w-full" onClick={closeMobile}>
              {ctaLabel}
            </NavAction>
          </div>
        )}
      </aside>
    </header>
  );
}

export default MegaMenuNavbar;
