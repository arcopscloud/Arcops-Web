"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { slugifyHeading } from "@/lib/docs";

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="my-5 rounded-lg border border-[#262626] bg-[#0A0A0A] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#1C1C1C]">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373]">
          {language || "text"}
        </span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-[1.6] font-mono text-[#E5E5E5]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key++} className="font-semibold text-[#F5F5F5]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 rounded bg-[#141414] border border-[#262626] font-mono text-[0.875em] text-[#E5E5E5]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const external = /^https?:\/\//.test(linkMatch[2]);
        nodes.push(
          <a
            key={key++}
            href={linkMatch[2]}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="text-[#F5F5F5] underline decoration-[#525252] underline-offset-4 hover:decoration-[#7950EE] transition-colors"
          >
            {linkMatch[1]}
          </a>
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function MarkdownView({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const language = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push(
        <CodeBlock key={key++} language={language} code={codeLines.join("\n")} />
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const id = slugifyHeading(rawText);
      if (level === 1) {
        blocks.push(
          <h1
            key={key++}
            id={id}
            className="text-3xl sm:text-[2.1rem] font-semibold tracking-[-0.03em] text-[#F5F5F5] mb-3"
          >
            {renderInline(rawText)}
          </h1>
        );
      } else if (level === 2) {
        blocks.push(
          <h2
            key={key++}
            id={id}
            className="mt-10 mb-3 pt-6 border-t border-[#1C1C1C] text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5] scroll-mt-24"
          >
            {renderInline(rawText)}
          </h2>
        );
      } else {
        blocks.push(
          <h3
            key={key++}
            id={id}
            className="mt-6 mb-2 text-base font-semibold text-[#F5F5F5] scroll-mt-24"
          >
            {renderInline(rawText)}
          </h3>
        );
      }
      i++;
      continue;
    }

    // Table
    if (
      line.trim().startsWith("|") &&
      i + 1 < lines.length &&
      lines[i + 1].trim().startsWith("|") &&
      lines[i + 1].includes("---")
    ) {
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={key++}
          className="my-5 overflow-x-auto rounded-lg border border-[#262626]"
        >
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-[#0A0A0A] border-b border-[#262626]">
              <tr>
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-2.5 text-xs font-medium text-[#A3A3A3]"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1C1C]">
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#0A0A0A]/60">
                  {r.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 text-[13px] text-[#D4D4D4] leading-relaxed"
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list
    if (/^-\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^-\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={key++}
          className="my-3 space-y-2 pl-5 list-disc marker:text-[#525252] text-[15px] leading-[1.65] text-[#D4D4D4]"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].match(/^#{1,3}\s+/) &&
      !lines[i].trim().startsWith("|") &&
      !/^-\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={key++} className="my-3 text-[15px] leading-[1.7] text-[#A3A3A3]">
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <article className="min-w-0">{blocks}</article>;
}

