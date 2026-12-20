export interface DocItem {
  slug: string;
  href: string;
  mdHref: string;
  title: string;
  section: "Getting Started" | "SDKs" | "Services";
  description: string;
}

export const DOC_ITEMS: DocItem[] = [
  {
    slug: "docs",
    href: "/docs",
    mdHref: "/docs.md",
    title: "Overview",
    section: "Getting Started",
    description: "Gateway URL, authentication headers, agent-queryable Markdown docs, and quickstart.",
  },
  {
    slug: "ts-docs",
    href: "/ts-docs",
    mdHref: "/ts-docs.md",
    title: "TypeScript SDK",
    section: "SDKs",
    description: "Install arcops@1.0.1 from npm and call Auth, DB, KV, Storage, and Deploy.",
  },
  {
    slug: "python-docs",
    href: "/python-docs",
    mdHref: "/python-docs.md",
    title: "Python SDK",
    section: "SDKs",
    description: "Install arcops==1.0.1 from PyPI for Python 3.8+ backends and scripts.",
  },
  {
    slug: "go-docs",
    href: "/go-docs",
    mdHref: "/go-docs.md",
    title: "Go SDK",
    section: "SDKs",
    description: "Context-aware Go client (github.com/arcops/sdk-go) for ArcOps Cloud.",
  },
  {
    slug: "java-docs",
    href: "/java-docs",
    mdHref: "/java-docs.md",
    title: "Java SDK",
    section: "SDKs",
    description: "Java 17+ client (io.arcops:arcops-sdk) using java.net.http.HttpClient.",
  },
  {
    slug: "dbmux-docs",
    href: "/dbmux-docs",
    mdHref: "/dbmux-docs.md",
    title: "DBMux",
    section: "Services",
    description: "ConnectRPC gateway for Postgres, MySQL, SQLite, Mongo, Vector, KV, Queue, and PubSub.",
  },
  {
    slug: "buckstream-docs",
    href: "/buckstream-docs",
    mdHref: "/buckstream-docs.md",
    title: "BuckStream",
    section: "Services",
    description: "Upload, list, download, and delete objects with tenant authentication.",
  },
  {
    slug: "arcauth-docs",
    href: "/arcauth-docs",
    mdHref: "/arcauth-docs.md",
    title: "ArcAuth",
    section: "Services",
    description: "Authentication, OAuth, OTP, JWT claims, and scoped API keys.",
  },
  {
    slug: "frontedge-docs",
    href: "/frontedge-docs",
    mdHref: "/frontedge-docs.md",
    title: "Frontedge",
    section: "Services",
    description: "GitHub-connected builds, deploys, and live SSE build logs.",
  },
  {
    slug: "paperplane-docs",
    href: "/paperplane-docs",
    mdHref: "/paperplane-docs.md",
    title: "Paperplane",
    section: "Services",
    description: "Multi-tenant Email & WhatsApp OTP API at api.usepaperplane.tech.",
  },
];

export const DOC_SLUGS = DOC_ITEMS.filter((item) => item.slug !== "docs").map(
  (item) => item.slug
);

export const DOC_SECTIONS: DocItem["section"][] = [
  "Getting Started",
  "SDKs",
  "Services",
];

export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractToc(markdown: string): TocEntry[] {
  const entries: TocEntry[] = [];
  let inCode = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (line.trim().startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].replace(/`/g, "").trim();
      entries.push({ id: slugifyHeading(text), text, level });
    }
  }
  return entries;
}

