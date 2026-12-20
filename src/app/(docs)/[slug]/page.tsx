import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DOC_ITEMS, DOC_SLUGS, extractToc } from "@/lib/docs";
import { DocsShell } from "@/components/docs/docs-shell";

export const dynamicParams = false;

export function generateStaticParams() {
  return DOC_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const current = DOC_ITEMS.find((item) => item.slug === slug);
  if (!current) return {};
  return {
    title: `${current.title} | ArcOps Docs`,
    description: current.description,
  };
}

export default async function DocSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const current = DOC_ITEMS.find((item) => item.slug === slug);
  if (!current) notFound();

  const filePath = path.join(process.cwd(), "public", `${current.slug}.md`);
  const markdown = fs.readFileSync(filePath, "utf8");
  const toc = extractToc(markdown);
  return <DocsShell current={current} markdown={markdown} toc={toc} />;
}

