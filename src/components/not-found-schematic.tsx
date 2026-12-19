"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { KeyRound } from "lucide-react";

const INTACT_ROUTES = [
  { id: "dbmux", label: "/dbmux", href: "/dbmux", startY: 162, y: 124 },
  { id: "buckstream", label: "/buckstream", href: "/buckstream", startY: 170, y: 166 },
  { id: "frontedge", label: "/frontedge", href: "/frontedge", startY: 178, y: 208 },
  { id: "arcauth", label: "/arcauth", href: "/arcauth", startY: 186, y: 250 },
  { id: "paperplane", label: "/paperplane", href: "/paperplane", startY: 194, y: 292 },
] as const;

export function NotFoundSchematicSVG() {
  const prefersReduced = useReducedMotion();
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);

  const drawTransition = (delay: number) =>
    prefersReduced
      ? { duration: 0 }
      : {
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1] as const,
        };

  return (
    <div className="rounded-2xl border border-[#262626] bg-[#000000] overflow-hidden select-none">
      {/* Top schematic header strip */}
      <div className="flex items-center justify-between border-b border-[#1C1C1C] px-4 py-3 text-xs">
        <span className="font-mono text-[#737373]">Gateway trace · HTTP 404</span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#262626] bg-[#0A0A0A] px-2.5 py-0.5 text-[11px] font-medium text-[#D4D4D4]">
          <span className="size-1.5 rounded-full bg-[#FB7185]" />
          <span>Route unbound</span>
        </span>
      </div>

      <svg
        viewBox="0 0 600 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Gateway routing diagram showing an unbound 404 path alongside five clickable ArcOps service routes"
        className="w-full h-auto block"
      >
        {/* Left: Client Request Tile */}
        <g>
          <rect
            x="24"
            y="148"
            width="134"
            height="52"
            rx="10"
            fill="#0A0A0A"
            stroke="#262626"
            strokeWidth="1.15"
          />
          <text
            x="38"
            y="168"
            fill="#737373"
            fontSize="10"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Request
          </text>
          <text
            x="38"
            y="186"
            fill="#F5F5F5"
            fontSize="12"
            fontWeight="500"
            fontFamily="var(--font-geist-mono), ui-monospace, monospace"
          >
            GET /unknown
          </text>
        </g>

        {/* Incoming Trace -> ArcOps Gateway */}
        <motion.path
          d="M 158 174 L 222 174"
          stroke="#7950EE"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0)}
        />
        <circle cx="158" cy="174" r="2.5" fill="#7950EE" />
        <circle cx="222" cy="174" r="2.5" fill="#7950EE" />

        {/* Center: Clean Flat 2D ArcOps Gateway Tile */}
        <g>
          <rect
            x="222"
            y="128"
            width="92"
            height="92"
            rx="16"
            fill="#0A0A0A"
            stroke="#7950EE"
            strokeWidth="1.25"
          />
          <rect
            x="251"
            y="144"
            width="34"
            height="34"
            rx="8"
            fill="#141414"
            stroke="#262626"
            strokeWidth="1"
          />
          <g transform="translate(260, 153)" style={{ color: "#F5F5F5" }}>
            <KeyRound size={16} strokeWidth={1.75} aria-hidden="true" />
          </g>
          <text
            x="268"
            y="201"
            textAnchor="middle"
            fill="#F5F5F5"
            fontSize="12"
            fontWeight="500"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Gateway
          </text>
          <text
            x="268"
            y="238"
            textAnchor="middle"
            fill="#737373"
            fontSize="10.5"
            fontFamily="var(--font-geist-mono), ui-monospace, monospace"
          >
            :8000
          </text>
        </g>

        {/* Top Severed 404 Path (Balanced & Unclipped) */}
        <motion.path
          d="M 314 150 C 358 150, 358 54, 404 54"
          stroke="#FB7185"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition(0.12)}
        />
        <circle cx="314" cy="150" r="2.2" fill="#FB7185" />
        <circle cx="404" cy="54" r="2.8" fill="#FB7185" />

        {/* Crisp Break Slashes */}
        <line x1="414" y1="47" x2="419" y2="61" stroke="#FB7185" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="422" y1="47" x2="427" y2="61" stroke="#FB7185" strokeWidth="1.4" strokeLinecap="round" />

        {/* Unbound 404 Badge Pill (Fits cleanly inside 600px viewBox!) */}
        <line x1="434" y1="54" x2="448" y2="54" stroke="#262626" strokeWidth="1.2" />
        <rect
          x="448"
          y="34"
          width="128"
          height="40"
          rx="9"
          fill="#0A0A0A"
          stroke="#3B1D24"
          strokeWidth="1.1"
        />
        <text
          x="460"
          y="50"
          fill="#FB7185"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        >
          404 Not Found
        </text>
        <text
          x="460"
          y="64"
          fill="#737373"
          fontSize="10"
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          No route bound
        </text>

        {/* 5 Clean Spaced Clickable Active Service Routes */}
        {INTACT_ROUTES.map((route, idx) => {
          const isHovered = hoveredRoute === route.id;
          return (
            <a
              key={route.id}
              href={route.href}
              onMouseEnter={() => setHoveredRoute(route.id)}
              onMouseLeave={() => setHoveredRoute(null)}
              onFocus={() => setHoveredRoute(route.id)}
              onBlur={() => setHoveredRoute(null)}
            >
              <motion.path
                d={`M 314 ${route.startY} C 380 ${route.startY}, 382 ${route.y}, 448 ${route.y}`}
                stroke={isHovered ? "#7950EE" : "#2E2E2E"}
                strokeWidth={isHovered ? "1.6" : "1.15"}
                strokeLinecap="round"
                initial={prefersReduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={drawTransition(0.18 + idx * 0.05)}
              />
              <circle
                cx="448"
                cy={route.y}
                r="2.4"
                fill={isHovered ? "#7950EE" : "#484848"}
              />
              <rect
                x="448"
                y={route.y - 15}
                width="128"
                height="30"
                rx="8"
                fill="#0A0A0A"
                stroke={isHovered ? "#484848" : "#222222"}
                strokeWidth="1"
              />
              <text
                x="462"
                y={route.y + 4}
                fill={isHovered ? "#F5F5F5" : "#A3A3A3"}
                fontSize="11.5"
                fontFamily="var(--font-geist-mono), ui-monospace, monospace"
              >
                {route.label}
              </text>
            </a>
          );
        })}
      </svg>

      {/* Clean Bottom Status Line */}
      <div className="border-t border-[#1C1C1C] px-4 py-2.5 flex items-center justify-between text-[11px] text-[#737373]">
        <span>5 active service routes</span>
        <span className="font-mono">Click any route to navigate</span>
      </div>
    </div>
  );
}
