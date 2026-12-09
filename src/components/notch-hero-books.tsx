"use client";
import React, { useState } from "react";
import ExpandableBentoGrid from "@/components/ui/expandable-bento-grid";
import ResearchBentoGrid from "@/components/ui/research-bento-grid";
import { Copy, Check, Database, HardDrive, ShieldCheck, Globe, ArrowRight, Terminal, Layers } from "lucide-react";
import { SiDocker } from "react-icons/si";
import PopButton from "@/components/ui/pop-button";
import StatsCounter from "@/components/ui/stats-counter";

const BENTO_ITEMS = [
  {
    id: "dbmux",
    title: "DBMux",
    subtitle: "Multi-Store Database Multiplexer",
    description: "Query PostgreSQL, MongoDB, Qdrant Vector, and Redis through one unified SDK — zero native drivers, auto-injected RLS, and connection pooling.",
    href: "/dbmux",
    icon: <Database className="w-5 h-5" />,
    previewGraphic: (
      <div className="w-full max-w-md bg-[#0c0c10] border border-zinc-800 rounded-lg p-3 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-zinc-400 text-[11px] pb-1.5 border-b border-zinc-800">
          <span className="flex items-center gap-1.5 text-zinc-100 font-semibold">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            dbmux-gateway:8080 [HTTP/2]
          </span>
          <span className="text-zinc-400">latency: 3.2ms</span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-sky-400">SQL (Postgres)</span>
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-emerald-400">MongoDB BSON</span>
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-[#a98ef7]">Qdrant Vector</span>
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-amber-400">Redis KV</span>
        </div>
        <div className="text-[11px] text-zinc-400 bg-olive-950 p-2 rounded border border-zinc-800">
          <code>pool: 5,000 requests multiplexed -&gt; 20 persistent TCP sockets</code>
        </div>
      </div>
    ),
    content: (
      <div className="space-y-4 text-left w-full">
        <p className="text-sm text-neutral-300 leading-relaxed">
          Install one SDK. Query PostgreSQL, MongoDB, Qdrant Vector, and Redis directly from your frontend or backend over HTTP/2. No native drivers, no socket exhaustion, and no connection pool management. DBMux handles multiplexing and tenant isolation server-side.
        </p>
        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 font-mono text-xs text-zinc-300">
          <code>{'const rows = await arcops.db.query("SELECT * FROM users WHERE tenant_id = $1", [tenantId]);'}</code>
        </div>
        <ul className="text-xs text-neutral-400 space-y-1.5 list-disc list-inside">
          <li>Single <code>@arcops/sdk</code> client across browser and Node.js runtimes</li>
          <li>PostgreSQL Row Level Security (RLS) injected automatically from verified JWT claims</li>
          <li>4 supported engines: SQL (Postgres), Mongo BSON, Qdrant Vector, and Redis KV</li>
          <li>Connection pooling: 5,000 incoming requests multiplexed over 20 persistent sockets</li>
        </ul>
      </div>
    )
  },
  {
    id: "buckstream",
    title: "BuckStream",
    subtitle: "Private Cloud Storage Broker",
    description: "Broker cloud object uploads and stream private bucket assets without exposing bucket credentials or public ACLs.",
    href: "/buckstream",
    icon: <HardDrive className="w-5 h-5" />,
    previewGraphic: (
      <div className="w-full max-w-md bg-[#0c0c10] border border-zinc-800 rounded-lg p-3 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-zinc-400 text-[11px] pb-1.5 border-b border-zinc-800">
          <span className="flex items-center gap-1.5 text-zinc-100 font-semibold">
            <span className="size-1.5 rounded-full bg-sky-400" />
            buckstream-broker [Private S3]
          </span>
          <span className="text-zinc-400">public ACLs: 0 (disabled)</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <div className="p-2 rounded bg-olive-950 border border-zinc-800 text-[10px] text-zinc-400">
            <span className="text-zinc-100 font-semibold block">&lt;= 5 MB Upload</span>
            RAM Proxy Stream (TTFB &lt;1ms)
          </div>
          <div className="p-2 rounded bg-olive-950 border border-zinc-800 text-[10px] text-zinc-400">
            <span className="text-zinc-100 font-semibold block">&gt; 5 MB Direct</span>
            Pre-signed Cloud Bucket URL
          </div>
        </div>
        <div className="text-[11px] text-zinc-400 bg-olive-950 p-2 rounded border border-zinc-800">
          <code>token: HMAC-signed-upload | bucket_keys: never exposed to client</code>
        </div>
      </div>
    ),
    content: (
      <div className="space-y-4 text-left w-full">
        <p className="text-sm text-neutral-300 leading-relaxed">
          Your cloud storage bucket remains 100% private. BuckStream brokers every upload and asset stream so client apps never handle bucket access keys, secrets, or write permissions.
        </p>
        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 font-mono text-xs text-zinc-300">
          <code>{'const { uploadUrl } = await arcops.storage.getUploadUrl("avatars/user.png", "image/png");'}</code>
        </div>
        <ul className="text-xs text-neutral-400 space-y-1.5 list-disc list-inside">
          <li>Single SDK: <code>npm install @arcops/sdk</code> across frontend and backend</li>
          <li>RAM-cached asset streaming with sub-millisecond TTFB for high-frequency files</li>
          <li>Two-tier upload protocol: &lt;=5MB direct proxy stream, &gt;5MB pre-signed bucket URL</li>
          <li>Tenant-scoped file paths with cryptographically signed upload tokens</li>
        </ul>
      </div>
    )
  },
  {
    id: "arcauth",
    title: "ArcAuth",
    subtitle: "Identity & Session Gateway",
    description: "Passwordless Argon2id authentication with built-in default email and OTP delivery. JWTs auto-trusted by DBMux and BuckStream.",
    href: "/arcauth",
    icon: <ShieldCheck className="w-5 h-5" />,
    previewGraphic: (
      <div className="w-full max-w-md bg-[#0c0c10] border border-zinc-800 rounded-lg p-3 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-zinc-400 text-[11px] pb-1.5 border-b border-zinc-800">
          <span className="flex items-center gap-1.5 text-zinc-100 font-semibold">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            arcauth-identity [HS256 · bcrypt]
          </span>
          <span className="text-zinc-400">sig verify: 0.18ms</span>
        </div>
        <div className="text-[11px] text-zinc-400 bg-olive-950 p-2 rounded border border-zinc-800">
          <code>claims: {"{"} sub: "usr_9918", tenant_id: "ten_01", role: "admin" {"}"}</code>
        </div>
        <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-0.5">
          <span>Built-in Email &amp; WhatsApp OTP</span>
          <span className="text-emerald-400 font-semibold">DBMux &amp; BuckStream Trusted</span>
        </div>
      </div>
    ),
    content: (
      <div className="space-y-4 text-left w-full">
        <p className="text-sm text-neutral-300 leading-relaxed">
          Drop ArcAuth into your application. Users authenticate via OTP with zero passwords to store. The signed HMAC-SHA256 JWT is automatically verified across DBMux and BuckStream.
        </p>
        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-3 font-mono text-xs text-zinc-300">
          <code>{'const session = await arcops.auth.verifyOtp({ email: "user@domain.com", otp: "482910" });'}</code>
        </div>
        <ul className="text-xs text-neutral-400 space-y-1.5 list-disc list-inside">
          <li>Built-in Email &amp; WhatsApp OTP delivery — zero 3rd-party setup required</li>
          <li>bcrypt password hashing &amp; HS256 session JWTs</li>
          <li>JWT claims (<code>sub</code>, <code>tenant_id</code>, <code>role</code>) auto-enforced by DBMux row policies</li>
          <li>HttpOnly, SameSite=Strict secure session management</li>
        </ul>
      </div>
    )
  },
  {
    id: "frontedge",
    title: "FrontEdge",
    subtitle: "Fullstack Cloud Deployer",
    description: "Deploy apps, APIs, and monorepos together — skip Vercel + Render with free frontend hosting at the Edge and serverless backend compute.",
    href: "/frontedge",
    icon: <Globe className="w-5 h-5" />,
    previewGraphic: (
      <div className="w-full max-w-md bg-[#0c0c10] border border-zinc-800 rounded-lg p-3 font-mono text-xs space-y-2">
        <div className="flex items-center justify-between text-zinc-400 text-[11px] pb-1.5 border-b border-zinc-800">
          <span className="flex items-center gap-1.5 text-zinc-100 font-semibold">
            <span className="size-1.5 rounded-full bg-amber-400" />
            frontedge [Edge + Serverless]
          </span>
          <span className="text-emerald-400 font-semibold">Frontend Free</span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-zinc-100">Next.js Standalone</span>
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-zinc-100">Vite + Express</span>
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-zinc-100">Nuxt Nitro</span>
          <span className="px-2 py-0.5 rounded bg-olive-950 border border-zinc-800 text-[10px] text-zinc-100">SvelteKit</span>
        </div>
        <div className="text-[11px] text-zinc-400 bg-olive-950 p-2 rounded border border-zinc-800">
          <code>routing: Edge ingress (Frontend $0) → Serverless API</code>
        </div>
      </div>
    ),
    content: (
      <div className="space-y-4 text-left w-full">
        <p className="text-sm text-zinc-100 leading-relaxed">
          Host standalone apps, fullstack frameworks, and monorepos from one repo or ZIP — no Vercel + Render glue. Edge handles ingress cleanly so frontend delivery stays free, while serverless compute runs strictly for backend APIs.
        </p>
        <div className="bg-olive-950 border border-zinc-800 rounded-lg p-3 font-mono text-xs text-zinc-100">
          <code>{'POST /api/frontedge/deploy-zip  (X-Sandbox-Key: sbx_...)'}</code>
        </div>
        <ul className="text-xs text-zinc-400 space-y-1.5 list-disc list-inside">
          <li>Auto-detects Next.js, Vite + Express, Nuxt, SvelteKit, and monorepos</li>
          <li>Frontend stays free at the Edge; backend calls run Edge → Serverless</li>
          <li>One origin with automatic SSL — zero cross-domain CORS headaches</li>
          <li>GitHub push-to-deploy and direct ZIP deploy for AI coding agents</li>
        </ul>
      </div>
    )
  }
];

export function NotchHeroBooks() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("curl -fsSL https://arcops.dev/install.sh | sh");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-olive-950 text-zinc-100 relative font-sans selection:bg-[#7950ee] selection:text-white overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center justify-between w-full">
          {/* Left Column Text & Controls */}
          <div className="flex flex-col items-start space-y-5 text-left z-10 w-full max-w-xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-100 leading-[1.12]">
              1-Click Cloud. <br />
              <span className="text-[#9d7cf4]">Zero AWS-Like Complexity.</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 font-normal max-w-lg leading-relaxed">
              Auth, Postgres, S3 storage, OTPs, and fullstack hosting in one simple backend — self-hosted in one command or managed in the cloud.
            </p>

            <div className="flex flex-row items-center gap-3 pt-1 flex-wrap sm:flex-nowrap">
              {/* Self-Host with Docker Button */}
              <PopButton
                variant="dark"
                onClick={() => {
                  window.open("https://github.com/Parthtiw710/Arcops_1.0/blob/main/SKILLS.md", "_blank");
                }}
                className="flex items-center gap-2 py-2.5 px-4 font-medium text-xs sm:text-sm text-zinc-100"
              >
                <SiDocker className="size-4 text-sky-400 shrink-0" />
                <span>Self-Host with Docker</span>
                <ArrowRight className="size-3.5 text-[#a98ef7] shrink-0 ml-0.5" />
              </PopButton>

              {/* Get Started Button */}
              <PopButton
                variant="purple"
                onClick={() => {
                  document.getElementById('vengence-bento-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="py-2.5 px-5 text-xs sm:text-sm font-semibold"
              >
                Get Started
              </PopButton>
            </div>

            {/* Single-line Inline Stats right below buttons */}
            <div className="flex flex-nowrap items-center gap-x-5 sm:gap-x-7 pt-2 w-full">
              <div className="flex items-baseline gap-1.5 whitespace-nowrap shrink-0">
                <span className="text-lg sm:text-xl font-bold text-zinc-100 font-mono tracking-tight">
                  <StatsCounter prefix="< " value={5} suffix="ms" duration={1} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 font-medium uppercase tracking-wider">
                  Latency
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 whitespace-nowrap shrink-0">
                <span className="text-lg sm:text-xl font-bold text-zinc-100 font-mono tracking-tight">
                  <StatsCounter value={1400} suffix="+" duration={1} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 font-medium uppercase tracking-wider">
                  Req/s
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 whitespace-nowrap shrink-0">
                <span className="text-lg sm:text-xl font-bold text-zinc-100 font-mono tracking-tight">
                  <StatsCounter prefix="< " value={150} suffix="MB" duration={1} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 font-medium uppercase tracking-wider">
                  RAM
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 whitespace-nowrap shrink-0">
                <span className="text-lg sm:text-xl font-bold text-zinc-100 font-mono tracking-tight">
                  <StatsCounter value={1} duration={1} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 font-medium uppercase tracking-wider">
                  SDK
                </span>
              </div>
            </div>
          </div>

          {/* Right Column SVG Vector */}
          <div className="flex justify-center lg:justify-end items-center relative outline-none select-none w-full">
            <img
              src="/vector.svg"
              alt="Arcops Platform Diagram"
              className="w-full max-w-xs sm:max-w-sm lg:max-w-[400px] h-auto object-contain select-none pointer-events-none outline-none"
            />
          </div>
        </div>
      </section>

      {/* UNIFIED DEVELOPER ENGINE BENTO GRID SECTION */}
      <section className="w-full relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-olive-950">
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Unified developer engine
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-lg mx-auto">
            ArcOps replaces Vercel + Render + separate DB SaaS stacks with one fullstack cloud and free frontend hosting.
          </p>
        </div>

        <div className="w-full max-w-5xl mx-auto">
          <ResearchBentoGrid
            userLabel="ArcOps"
            collaboratorLabel="Agent"
            monthlyPrice={24}
            previousPrice={180}
            copy={{
              showcaseTitle: "Every essential developer engine, unified in ArcOps",
              showcaseDescription: "Replace fragmented single-purpose tools with one self-hostable cloud engine: edge deployer, S3 broker, multi-store DB gateway, and HS256 identity.",
              pricingTitle: <>Zero PaaS markups.<br />$24/mo unified cloud.</>,
              pricingDescription: "Free frontend hosting at the Edge. 3M Edge requests, 1M Serverless calls, 4GB Postgres & 15GB S3 included in Pro.",
              pauseTitle: <>Always active 24/7.<br />Zero cold starts.</>,
              activeDescription: "Persistent connection pools, private S3 storage streams, and edge runtimes stay warm 24/7 with sub-5ms response times.",
              pausedDescription: "Persistent connection pools, private S3 storage streams, and edge runtimes stay warm 24/7 with sub-5ms response times.",
            }}
          />
        </div>
      </section>

      {/* EXPANDABLE BENTO GRID SECTION */}
      <section id="vengence-bento-section" className="w-full relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto bg-olive-950">
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-100">
            Platform services
          </h2>
          <p className="mt-2 text-sm text-zinc-400 max-w-lg mx-auto">
            Four purpose-built engines designed to run together with single-SDK simplicity.
          </p>
        </div>

        <ExpandableBentoGrid items={BENTO_ITEMS} />
      </section>
    </div>
  );
}

export default NotchHeroBooks;
