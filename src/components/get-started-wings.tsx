"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FolderArchive } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { iso, pathOf, type Flat, type Point3, type Projection } from "@/lib/art/anatomy/iso-kit";
import { cn } from "@/lib/utils";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

interface WingProps {
  /** Emphasized when matching key role is selected; balanced when null */
  focused: boolean | null;
  className?: string;
}

const WING_PROJ: Projection = {
  origin: [140, 122],
  scale: 12.2,
  azimuth: 45,
  elevation: 30,
};

function makeIsoHelpers(proj: Projection) {
  const P = (x: number, y: number, z: number): Flat => iso([x, y, z] as Point3, proj);

  const isoBox = (
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
  ) => {
    const top = pathOf([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], true);
    const left = pathOf([P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)], true);
    const right = pathOf([P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)], true);
    const bottom = pathOf([P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0)], true);
    const backV = pathOf([P(x0, y0, z0), P(x0, y0, z1)], false);
    const leftV = pathOf([P(x0, y1, z0), P(x0, y1, z1)], false);
    const rightV = pathOf([P(x1, y0, z0), P(x1, y0, z1)], false);
    const frontV = pathOf([P(x1, y1, z0), P(x1, y1, z1)], false);
    return { top, left, right, bottom, backV, leftV, rightV, frontV };
  };

  const isoCylinder = (
    cx: number,
    cy: number,
    r: number,
    z0: number,
    z1: number,
    segs = 28,
  ) => {
    const topPts: Flat[] = [];
    const botFront: Flat[] = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      topPts.push(P(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z1));
    }
    for (let i = 0; i <= 16; i++) {
      const a = -Math.PI / 4 + (i / 16) * Math.PI;
      botFront.push(P(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z0));
    }
    const top = pathOf(topPts, true);
    const leftEdgeTop = P(cx + Math.cos(-Math.PI / 4) * r, cy + Math.sin(-Math.PI / 4) * r, z1);
    const rightEdgeTop = P(cx + Math.cos((3 * Math.PI) / 4) * r, cy + Math.sin((3 * Math.PI) / 4) * r, z1);
    const body = pathOf([leftEdgeTop, ...botFront, rightEdgeTop], true);
    const sideL = pathOf([leftEdgeTop, botFront[0]], false);
    const sideR = pathOf([rightEdgeTop, botFront[botFront.length - 1]], false);
    const rimBot = pathOf(botFront, false);
    return { top, body, sideL, sideR, rimBot };
  };

  return { P, isoBox, isoCylinder };
}

const { P, isoBox, isoCylinder } = makeIsoHelpers(WING_PROJ);

/**
 * Visual 1 (Left) — AI Agents (Isolated Sandbox)
 * Pure whitish monochrome 30° isometric art + crisp 1–2 word hairline callouts.
 */
export function AgentSandboxWing({ focused, className }: WingProps) {
  const reduceMotion = Boolean(useReducedMotion());

  const geo = useMemo(() => {
    const promptSlab = isoBox(-1.3, -1.3, 2.55, 1.3, 1.3, 3.05);
    const chev = pathOf([P(-0.55, -0.35, 3.05), P(-0.05, 0.0, 3.05), P(-0.55, 0.35, 3.05)], false);
    const bar = pathOf([P(0.2, 0.35, 3.05), P(0.75, 0.35, 3.05)], false);

    const stemStart = P(0, 0, 2.55);
    const forkNode = P(0, 0, 1.85);
    const failEnd = P(-1.85, 0.6, 1.35);
    const midEnd = P(-0.7, -0.4, 0.35);
    const rightEnd = P(1.05, 0.65, 0.45);

    const branchFail = `M${stemStart[0].toFixed(1)} ${stemStart[1].toFixed(1)} L${forkNode[0].toFixed(1)} ${forkNode[1].toFixed(1)} L${failEnd[0].toFixed(1)} ${failEnd[1].toFixed(1)}`;
    const branchMid = `M${forkNode[0].toFixed(1)} ${forkNode[1].toFixed(1)} L${midEnd[0].toFixed(1)} ${midEnd[1].toFixed(1)}`;
    const branchRight = `M${forkNode[0].toFixed(1)} ${forkNode[1].toFixed(1)} L${rightEnd[0].toFixed(1)} ${rightEnd[1].toFixed(1)}`;

    const tray = isoBox(-2.7, -2.7, -2.25, 2.7, 2.7, 0.35);
    const db = isoCylinder(-0.85, -0.55, 0.95, -1.7, -0.15);
    const plate1 = isoBox(0.35, 0.05, -1.7, 1.95, 1.55, -1.25);
    const plate2 = isoBox(0.35, 0.05, -0.95, 1.95, 1.55, -0.5);

    const docsAnchor = P(1.3, -0.2, 2.8);
    const mockAnchor = P(1.95, 0.85, -0.85);

    return {
      promptSlab,
      chev,
      bar,
      branchFail,
      branchMid,
      branchRight,
      failEnd,
      docsAnchor,
      mockAnchor,
      tray,
      db,
      plate1,
      plate2,
    };
  }, []);

  const isDimmed = focused === false;
  const isLit = focused === true;

  return (
    <div
      className={cn(
        "flex flex-col items-center text-center select-none transition-opacity duration-300",
        isDimmed ? "opacity-75 hover:opacity-100" : isLit ? "opacity-95 hover:opacity-100" : "opacity-85 hover:opacity-100",
        className,
      )}
    >
      <svg
        viewBox="0 0 280 222"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="AI Agents: prompt with Fast retries and Live docs inside an isolated dashed sbx_ sandbox"
        className="w-[244px] xl:w-[272px] h-auto block overflow-visible"
      >
        {/* Back dashed sandbox walls */}
        <g stroke="#2C2C2C" strokeWidth="0.95" strokeDasharray="3 3">
          <path d={geo.tray.bottom} />
          <path d={geo.tray.backV} />
        </g>

        {/* Inside sandbox: DB cylinder (gently iterating) */}
        <motion.g
          strokeLinejoin="round"
          animate={reduceMotion ? undefined : { y: [0, -2.2, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <path d={geo.db.body} fill="#080808" stroke="none" />
          <path d={geo.db.sideL} stroke={isLit ? "#D4D4D4" : "#8A8A8A"} strokeWidth="1" />
          <path d={geo.db.sideR} stroke={isLit ? "#D4D4D4" : "#8A8A8A"} strokeWidth="1" />
          <path d={geo.db.rimBot} stroke={isLit ? "#D4D4D4" : "#8A8A8A"} strokeWidth="1" />
          <path d={geo.db.top} fill="#141414" stroke={isLit ? "#FFFFFF" : "#E5E5E5"} strokeWidth="1.05" />
        </motion.g>

        {/* Inside sandbox: stacked file/KV plates */}
        <g strokeLinejoin="round">
          <path d={geo.plate1.left} fill="#070707" stroke="#484848" strokeWidth="0.95" />
          <path d={geo.plate1.right} fill="#040404" stroke="#484848" strokeWidth="0.95" />
          <path d={geo.plate1.top} fill="#0F0F0F" stroke="#7A7A7A" strokeWidth="0.95" />
          <path d={geo.plate2.left} fill="#0A0A0A" stroke="#666666" strokeWidth="0.95" />
          <path d={geo.plate2.right} fill="#060606" stroke="#666666" strokeWidth="0.95" />
          <path d={geo.plate2.top} fill="#161616" stroke="#C4C4C4" strokeWidth="0.95" />
        </g>

        {/* Front dashed sandbox boundary */}
        <g
          stroke={isLit ? "#D4D4D4" : "#6E6E6E"}
          strokeWidth="1.05"
          strokeDasharray="4 3.5"
          strokeLinecap="round"
        >
          <path d={geo.tray.top} />
          <path d={geo.tray.leftV} />
          <path d={geo.tray.rightV} />
          <path d={geo.tray.frontV} />
        </g>

        {/* Branching trial-and-error paths (1 pruned ×, 2 active into sandbox) */}
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d={geo.branchFail} stroke="#525252" strokeWidth="0.95" strokeDasharray="2.5 2.5" />
          <path
            d={`M ${(geo.failEnd[0] - 2.8).toFixed(1)} ${(geo.failEnd[1] - 2.8).toFixed(1)} L ${(geo.failEnd[0] + 2.8).toFixed(1)} ${(geo.failEnd[1] + 2.8).toFixed(1)} M ${(geo.failEnd[0] + 2.8).toFixed(1)} ${(geo.failEnd[1] - 2.8).toFixed(1)} L ${(geo.failEnd[0] - 2.8).toFixed(1)} ${(geo.failEnd[1] + 2.8).toFixed(1)}`}
            stroke="#B5B5B5"
            strokeWidth="1.05"
          />
          <motion.path
            d={geo.branchMid}
            stroke={isLit ? "#FFFFFF" : "#B5B5B5"}
            strokeWidth="1.05"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: SMOOTH_EASE }}
          />
          <motion.path
            d={geo.branchRight}
            stroke={isLit ? "#D4D4D4" : "#7A7A7A"}
            strokeWidth="1"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: 0.08, ease: SMOOTH_EASE }}
          />
        </g>

        {/* Top isometric prompt slab (>_) */}
        <g strokeLinejoin="round" strokeLinecap="round">
          <path d={geo.promptSlab.left} fill="#090909" stroke="#595959" strokeWidth="1" />
          <path d={geo.promptSlab.right} fill="#050505" stroke="#595959" strokeWidth="1" />
          <path d={geo.promptSlab.top} fill="#141414" stroke={isLit ? "#FFFFFF" : "#D4D4D4"} strokeWidth="1.05" />
          <path d={geo.chev} stroke="#FFFFFF" strokeWidth="1.3" />
          <path d={geo.bar} stroke="#D4D4D4" strokeWidth="1.3" />
        </g>

        {/* Crisp 3 punchy hairline callouts */}
        <g>
          <path
            d={`M ${(geo.failEnd[0] - 6).toFixed(1)} ${geo.failEnd[1].toFixed(1)} L 66 ${geo.failEnd[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="61"
            y={geo.failEnd[1] + 3}
            textAnchor="end"
            fill="#A3A3A3"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Fast retries
          </text>

          <path
            d={`M ${(geo.docsAnchor[0] + 5).toFixed(1)} ${geo.docsAnchor[1].toFixed(1)} L 214 ${geo.docsAnchor[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="219"
            y={geo.docsAnchor[1] + 3}
            textAnchor="start"
            fill="#A3A3A3"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Live docs
          </text>

          <path
            d={`M ${(geo.mockAnchor[0] + 6).toFixed(1)} ${geo.mockAnchor[1].toFixed(1)} L 214 ${geo.mockAnchor[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="219"
            y={geo.mockAnchor[1] + 3}
            textAnchor="start"
            fill="#A3A3A3"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Mock data
          </text>
        </g>
      </svg>

      <div className="mt-1 space-y-0.5">
        <div className="text-xs font-medium tracking-[-0.01em] text-[#F5F5F5]">
          AI Agents
        </div>
        <div className="text-[11px] font-mono text-[#737373]">
          sbx_ Sandbox · Isolated
        </div>
      </div>
    </div>
  );
}

/**
 * Visual 2 (Center Bridge) — Custom Monochrome 30° Isometric Deploy Bridge
 *
 * Outer isometric bridge deck holding 2 side-by-side isometric sub-boxes
 * (Direct Zip + GitHub). Used inside both the desktop elbow-connected row
 * and the mobile vertical stack.
 */
export function DeployBridgeVisual({ className }: { className?: string }) {
  const geo = useMemo(() => {
    const bridgeProj: Projection = {
      origin: [160, 74],
      scale: 11.4,
      azimuth: 45,
      elevation: 30,
    };
    const { P: BP, isoBox: bBox } = makeIsoHelpers(bridgeProj);

    // Matching 30° isometric outer wireframe box (same language as Left & Right wings)
    const outer = bBox(-2.65, -2.65, -1.35, 2.65, 2.65, 0.75);

    // 2 crisp isometric sub-boxes seated cleanly inside the outer isometric box
    // Sub-box 1 (Left-back): Direct Zip
    const zipBox = bBox(-1.95, 0.25, -0.9, -0.35, 1.85, 0.05);
    const zipTopCenter = BP(-1.15, 1.05, 0.05);
    const zipCallout = BP(-1.95, 1.05, -0.35);

    // Sub-box 2 (Right-front): GitHub
    const ghBox = bBox(0.35, -1.95, -0.9, 1.95, -0.35, 0.05);
    const ghTopCenter = BP(1.15, -1.15, 0.05);
    const ghCallout = BP(1.95, -1.15, -0.35);

    return {
      outer,
      zipBox,
      zipTopCenter,
      zipCallout,
      ghBox,
      ghTopCenter,
      ghCallout,
    };
  }, []);

  return (
    <div
      className={cn(
        "flex flex-col items-center text-center select-none opacity-85 hover:opacity-100 transition-opacity duration-300",
        className,
      )}
    >
      <svg
        viewBox="0 0 320 144"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Deploy bridge isometric box with Direct Zip and GitHub sub-boxes auto-swapping sbx_ to prod"
        className="w-[280px] sm:w-[308px] h-auto block overflow-visible"
      >
        {/* Back isometric outer box edges */}
        <g stroke="#2C2C2C" strokeWidth="0.95">
          <path d={geo.outer.bottom} />
          <path d={geo.outer.backV} />
        </g>

        {/* Sub-box 1 (Left): Direct Zip */}
        <g strokeLinejoin="round">
          <path d={geo.zipBox.left} fill="#090909" stroke="#595959" strokeWidth="1" />
          <path d={geo.zipBox.right} fill="#050505" stroke="#595959" strokeWidth="1" />
          <path d={geo.zipBox.top} fill="#141414" stroke="#E5E5E5" strokeWidth="1.05" />
          <g
            transform={`translate(${(geo.zipTopCenter[0] - 6).toFixed(1)}, ${(geo.zipTopCenter[1] - 6).toFixed(1)})`}
            style={{ color: "#F5F5F5" }}
          >
            <FolderArchive size={12} strokeWidth={1.65} aria-hidden="true" />
          </g>
        </g>

        {/* Sub-box 2 (Right): GitHub */}
        <g strokeLinejoin="round">
          <path d={geo.ghBox.left} fill="#090909" stroke="#595959" strokeWidth="1" />
          <path d={geo.ghBox.right} fill="#050505" stroke="#595959" strokeWidth="1" />
          <path d={geo.ghBox.top} fill="#141414" stroke="#E5E5E5" strokeWidth="1.05" />
          <g
            transform={`translate(${(geo.ghTopCenter[0] - 6).toFixed(1)}, ${(geo.ghTopCenter[1] - 6).toFixed(1)})`}
            style={{ color: "#F5F5F5" }}
          >
            <SiGithub size={12} aria-hidden="true" />
          </g>
        </g>

        {/* Front isometric outer box wireframe (matches Left & Right wings) */}
        <g stroke="#6E6E6E" strokeWidth="1.05" strokeLinecap="round">
          <path d={geo.outer.top} />
          <path d={geo.outer.leftV} />
          <path d={geo.outer.rightV} />
          <path d={geo.outer.frontV} />
        </g>

        {/* Hairline callouts for Direct Zip & GitHub */}
        <g>
          <path
            d={`M ${(geo.zipCallout[0] - 6).toFixed(1)} ${geo.zipCallout[1].toFixed(1)} L 66 ${geo.zipCallout[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="61"
            y={geo.zipCallout[1] + 3}
            textAnchor="end"
            fill="#D4D4D4"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Direct Zip
          </text>

          <path
            d={`M ${(geo.ghCallout[0] + 6).toFixed(1)} ${geo.ghCallout[1].toFixed(1)} L 254 ${geo.ghCallout[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="259"
            y={geo.ghCallout[1] + 3}
            textAnchor="start"
            fill="#D4D4D4"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            GitHub
          </text>
        </g>
      </svg>

      <div className="mt-0.5 space-y-0.5">
        <div className="text-xs font-medium tracking-[-0.01em] text-[#F5F5F5]">
          Deploy Bridge
        </div>
        <div className="text-[11px] font-mono text-[#737373]">
          sbx_ → prod
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop Responsive Bridge Row:
 * Uses pure CSS border elbows inside the exact same 3-column grid
 * (`1fr | minmax(0,32rem) | 1fr`) so the left dashed elbow ALWAYS drops from
 * dead-center of AI Agents into Direct Zip, and the right solid elbow ALWAYS
 * rises cleanly with an attached arrowhead into dead-center of Humans & Apps.
 */
export function DesktopBridgeRow() {
  return (
    <div className="hidden lg:grid lg:grid-cols-[1fr_minmax(0,32rem)_1fr] items-start gap-6 xl:gap-14 2xl:gap-20">
      {/* Left dashed elbow: drops from exact 50% of col 1 -> curves right into dead-center of Deploy Bridge (y=96px) */}
      <div className="relative">
        <div
          className="ml-[50%] -mr-[76px] xl:-mr-[104px] 2xl:-mr-[128px] h-[96px] border-l border-b border-dashed border-[#2E2E2E] rounded-bl-2xl relative"
          aria-hidden="true"
        >
          <span className="absolute -right-[1px] -bottom-[4px] size-[7px] border-t border-r border-[#444444] rotate-45" />
        </div>
      </div>

      {/* Center isometric Deploy Bridge (pt-6 = 24px + 72px SVG center = 96px exact alignment) */}
      <div className="flex items-center justify-center relative z-10 pt-6">
        <DeployBridgeVisual />
      </div>

      {/* Right solid elbow: exits Deploy Bridge at y=96px -> rises cleanly into exact 50% of col 3 */}
      <div className="relative">
        <div
          className="mr-[50%] -ml-[76px] xl:-ml-[104px] 2xl:-ml-[128px] h-[96px] border-r border-b border-[#383838] rounded-br-2xl relative"
          aria-hidden="true"
        >
          <span className="absolute -right-[4px] -top-[1px] size-[7px] border-t border-l border-[#5A5A5A] rotate-45" />
        </div>
      </div>
    </div>
  );
}

/**
 * Visual 3 (Right) — Humans & Apps (Clean Production)
 * Pure whitish monochrome 30° isometric art + crisp 1–2 word hairline callouts.
 */
export function HumanProductionWing({ focused, className }: WingProps) {
  const reduceMotion = Boolean(useReducedMotion());

  const geo = useMemo(() => {
    const appSlab = isoBox(-1.45, -1.15, 2.55, 1.45, 1.15, 3.0);
    const winHeader = pathOf([P(-1.15, -0.55, 3.0), P(1.15, -0.55, 3.0)], false);
    const winLine1 = pathOf([P(-1.15, 0.05, 3.0), P(0.75, 0.05, 3.0)], false);
    const winLine2 = pathOf([P(-1.15, 0.55, 3.0), P(0.2, 0.55, 3.0)], false);

    const straightLine = pathOf([P(0, 0, 2.55), P(0, 0, 0.35)], false);
    const vault = isoBox(-2.7, -2.7, -2.25, 2.7, 2.7, 0.35);

    const db = isoCylinder(-0.8, -0.55, 0.95, -1.75, -0.25);
    const lockBody = isoBox(0.55, 0.25, -1.7, 1.85, 1.35, -0.75);
    const shackleStart = P(0.9, 0.8, -0.75);
    const shackleMid = P(1.2, 0.8, -0.15);
    const shackleEnd = P(1.5, 0.8, -0.75);
    const lockShackle = `M${shackleStart[0].toFixed(1)} ${shackleStart[1].toFixed(1)} Q${shackleMid[0].toFixed(1)} ${shackleMid[1].toFixed(1)} ${shackleEnd[0].toFixed(1)} ${shackleEnd[1].toFixed(1)}`;

    const usersAnchor = P(-1.45, -0.1, 2.8);
    const cleanAnchor = P(-1.75, -0.45, -0.85);
    const rlsAnchor = P(1.85, 0.9, -0.95);

    return {
      appSlab,
      winHeader,
      winLine1,
      winLine2,
      straightLine,
      vault,
      db,
      lockBody,
      lockShackle,
      usersAnchor,
      cleanAnchor,
      rlsAnchor,
    };
  }, []);

  const isDimmed = focused === false;
  const isLit = focused === true;

  return (
    <div
      className={cn(
        "flex flex-col items-center text-center select-none transition-opacity duration-300",
        isDimmed ? "opacity-75 hover:opacity-100" : isLit ? "opacity-95 hover:opacity-100" : "opacity-85 hover:opacity-100",
        className,
      )}
    >
      <svg
        viewBox="0 0 280 222"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Humans and Apps: clean app window with Clean data and Auth with RLS inside a solid production vault"
        className="w-[244px] xl:w-[272px] h-auto block overflow-visible"
      >
        {/* Back solid production walls */}
        <g stroke="#2C2C2C" strokeWidth="0.95">
          <path d={geo.vault.bottom} />
          <path d={geo.vault.backV} />
        </g>

        {/* Inside vault: clean seated DB cylinder */}
        <g strokeLinejoin="round">
          <path d={geo.db.body} fill="#080808" stroke="none" />
          <path d={geo.db.sideL} stroke={isLit ? "#D4D4D4" : "#8A8A8A"} strokeWidth="1" />
          <path d={geo.db.sideR} stroke={isLit ? "#D4D4D4" : "#8A8A8A"} strokeWidth="1" />
          <path d={geo.db.rimBot} stroke={isLit ? "#D4D4D4" : "#8A8A8A"} strokeWidth="1" />
          <path d={geo.db.top} fill="#141414" stroke={isLit ? "#FFFFFF" : "#E5E5E5"} strokeWidth="1.05" />
        </g>

        {/* Inside vault: minimal isometric padlock */}
        <g strokeLinejoin="round" strokeLinecap="round">
          <path d={geo.lockShackle} stroke={isLit ? "#FFFFFF" : "#B5B5B5"} strokeWidth="1.2" fill="none" />
          <path d={geo.lockBody.left} fill="#0A0A0A" stroke="#666666" strokeWidth="1" />
          <path d={geo.lockBody.right} fill="#050505" stroke="#666666" strokeWidth="1" />
          <path d={geo.lockBody.top} fill="#161616" stroke={isLit ? "#FFFFFF" : "#C4C4C4"} strokeWidth="1" />
        </g>

        {/* Front solid production vault frame */}
        <g
          stroke={isLit ? "#E5E5E5" : "#6E6E6E"}
          strokeWidth="1.05"
          strokeLinecap="round"
        >
          <path d={geo.vault.top} />
          <path d={geo.vault.leftV} />
          <path d={geo.vault.rightV} />
          <path d={geo.vault.frontV} />
        </g>

        {/* Single calm straight connection */}
        <motion.path
          d={geo.straightLine}
          stroke={isLit ? "#FFFFFF" : "#B5B5B5"}
          strokeWidth="1.1"
          strokeLinecap="round"
          initial={reduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: SMOOTH_EASE }}
        />

        {/* Top isometric clean app window slab */}
        <g strokeLinejoin="round" strokeLinecap="round">
          <path d={geo.appSlab.left} fill="#090909" stroke="#595959" strokeWidth="1" />
          <path d={geo.appSlab.right} fill="#050505" stroke="#595959" strokeWidth="1" />
          <path d={geo.appSlab.top} fill="#141414" stroke={isLit ? "#FFFFFF" : "#D4D4D4"} strokeWidth="1.05" />
          <path d={geo.winHeader} stroke="#444444" strokeWidth="0.95" />
          <path d={geo.winLine1} stroke="#F5F5F5" strokeWidth="1.15" />
          <path d={geo.winLine2} stroke="#999999" strokeWidth="1.05" />
        </g>

        {/* Crisp 3 punchy hairline callouts */}
        <g>
          <path
            d={`M ${(geo.usersAnchor[0] - 5).toFixed(1)} ${geo.usersAnchor[1].toFixed(1)} L 66 ${geo.usersAnchor[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="61"
            y={geo.usersAnchor[1] + 3}
            textAnchor="end"
            fill="#A3A3A3"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Real users
          </text>

          <path
            d={`M ${(geo.cleanAnchor[0] - 5).toFixed(1)} ${geo.cleanAnchor[1].toFixed(1)} L 66 ${geo.cleanAnchor[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="61"
            y={geo.cleanAnchor[1] + 3}
            textAnchor="end"
            fill="#A3A3A3"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Clean data
          </text>

          <path
            d={`M ${(geo.rlsAnchor[0] + 6).toFixed(1)} ${geo.rlsAnchor[1].toFixed(1)} L 214 ${geo.rlsAnchor[1].toFixed(1)}`}
            stroke="#333333"
            strokeWidth="0.9"
          />
          <text
            x="219"
            y={geo.rlsAnchor[1] + 3}
            textAnchor="start"
            fill="#A3A3A3"
            fontSize="9.5"
            style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
          >
            Auth &amp; RLS
          </text>
        </g>
      </svg>

      <div className="mt-1 space-y-0.5">
        <div className="text-xs font-medium tracking-[-0.01em] text-[#F5F5F5]">
          Humans &amp; Apps
        </div>
        <div className="text-[11px] font-mono text-[#737373]">
          Production · Live
        </div>
      </div>
    </div>
  );
}
