import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { DOC_ITEMS, extractToc } from "@/lib/docs";
import { DocsShell } from "@/components/docs/docs-shell";

const current = DOC_ITEMS.find((item) => item.slug === "docs")!;

export const metadata: Metadata = {
  title: `${current.title} | ArcOps Docs`,
  description: current.description,
};

export default function DocsOverviewPage() {
  const filePath = path.join(process.cwd(), "public", `${current.slug}.md`);
  const markdown = fs.readFileSync(filePath, "utf8");
  const toc = extractToc(markdown);
  return <DocsShell current={current} markdown={markdown} toc={toc} />;
}

