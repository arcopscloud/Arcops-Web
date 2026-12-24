"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Smartphone } from "lucide-react";
import { inkDoubleRibbon } from "@/lib/art/line-art/paths";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

type RouteId = "all" | "email" | "mobile";
type Pt2 = [number, number];

function FlatPin({
  at,
  size = 38,
  iconSize = 18,
  active = false,
  label,
  onClick,
  ariaLabel,
  children,
}: {
  at: Pt2;
  size?: number;
  iconSize?: number;
  active?: boolean;
  label?: string;
  onClick?: () => void;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const cx = at[0];
  const cy = at[1];
  const half = size / 2;
  const rx = Math.round(size * 0.24);

  return (
    <g
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel ?? label}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={onClick ? { cursor: "pointer" } : undefined}
    >
      <rect
        x={cx - half}
        y={cy - half}
        width={size}
        height={size}
        rx={rx}
        fill={active ? "#161616" : "#111111"}
        stroke={active ? "#525252" : "#2E2E2E"}
        strokeWidth={active ? 1.25 : 1}
      />
      <g
        transform={`translate(${cx - iconSize / 2}, ${cy - iconSize / 2})`}
        style={{ color: active ? "#F5F5F5" : "#A3A3A3" }}
      >
        {children}
      </g>
      {label ? (
        <text
          x={cx}
          y={cy + half + 14}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={500}
          fill={active ? "#F5F5F5" : "#A3A3A3"}
          style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function PaperplaneOrigamiHero() {
  const reduceMotion = Boolean(useReducedMotion());
  const [route, setRoute] = useState<RouteId>("all");

  const scene = useMemo(() => {
    const emailStart: Pt2 = [138, 144];
    const emailMid: Pt2 = [286, 84];
    const emailEnd: Pt2 = [428, 82];
    const emailRibbon = inkDoubleRibbon(
      [emailStart, emailMid, emailEnd],
      6.4,
      1.2,
      [0.35, 0.85],
      22
    );

    const mobileStart: Pt2 = [138, 156];
    const mobileMid: Pt2 = [286, 216];
    const mobileEnd: Pt2 = [428, 218];
    const mobileRibbon = inkDoubleRibbon(
      [mobileStart, mobileMid, mobileEnd],
      6.4,
      1.2,
      [0.35, 0.85],
      22
    );

    return {
      emailEnd,
      emailRibbon,
      mobileEnd,
      mobileRibbon,
    };
  }, []);

  const emailLit = route === "all" || route === "email";
  const mobileLit = route === "all" || route === "mobile";

  return (
    <div className="w-full select-none">
      {/* Pure Flat 2D Editorial Paperplane Line-Art */}
      <div className="w-full">
        <svg
          viewBox="0 0 580 300"
          className="block w-full h-auto"
          role="img"
          aria-label="Flat 2D Paperplane diagram routing verification codes to Email OTP and Mobile OTP"
        >
          {/* Left Dispatch Pad */}
          <rect
            x={36}
            y={98}
            width={102}
            height={104}
            rx={14}
            fill="#0A0A0A"
            stroke="#525252"
            strokeWidth={1.25}
          />

          {/* Top-Right Email OTP Station */}
          <rect
            x={428}
            y={34}
            width={116}
            height={96}
            rx={14}
            fill="#0A0A0A"
            stroke={emailLit ? "#525252" : "#262626"}
            strokeWidth={emailLit ? 1.25 : 1}
          />

          {/* Bottom-Right Mobile OTP Station */}
          <rect
            x={428}
            y={170}
            width={116}
            height={96}
            rx={14}
            fill="#0A0A0A"
            stroke={mobileLit ? "#525252" : "#262626"}
            strokeWidth={mobileLit ? 1.25 : 1}
          />

          {/* Two 2D Open Double-Stroke Ink Trajectories */}
          {[
            { id: "email", rib: scene.emailRibbon, on: emailLit, end: scene.emailEnd },
            { id: "mobile", rib: scene.mobileRibbon, on: mobileLit, end: scene.mobileEnd },
          ].map((arc, idx) => (
            <g key={arc.id}>
              <path
                d={arc.rib.body}
                fill={arc.on ? "#13101B" : "#0A090E"}
                className="arc-node-interactive"
              />
              <path
                d={arc.rib.leftStroke}
                fill="none"
                stroke={arc.on ? (arc.id === "email" ? "#8B67F2" : "#A78BFA") : "#241F30"}
                strokeWidth={arc.on ? 1.2 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              <path
                d={arc.rib.rightStroke}
                fill="none"
                stroke={arc.on ? (arc.id === "email" ? "#7950EE" : "#A78BFA") : "#1E1928"}
                strokeWidth={arc.on ? 1.2 : 0.95}
                strokeLinecap="round"
                className="arc-node-interactive"
              />
              {arc.on && (
                <>
                  <motion.path
                    key={`pp-arc-${arc.id}-${route}`}
                    d={arc.rib.centerLine}
                    fill="none"
                    stroke={arc.id === "email" ? "#DCD0FC" : "#C4B5FD"}
                    strokeOpacity={0.35}
                    strokeWidth={1.15}
                    strokeLinecap="round"
                    initial={reduceMotion ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.56, delay: idx * 0.08, ease: SMOOTH_EASE }
                    }
                  />
                  <path
                    d={arc.rib.centerLine}
                    className="arc-flow-pulse"
                    stroke={arc.id === "email" ? "#DCD0FC" : "#C4B5FD"}
                    strokeWidth={1.8}
                    style={{ animationDelay: `${idx * 0.65}s` }}
                  />
                </>
              )}
              <circle
                cx={arc.end[0]}
                cy={arc.end[1]}
                r={2.8}
                fill={arc.on ? (arc.id === "email" ? "#DCD0FC" : "#C4B5FD") : "#3E3452"}
                style={{ transition: "fill 220ms ease" }}
              />
            </g>
          ))}

          {/* Upright 2D Icon Medallions */}
          <FlatPin
            at={[87, 142]}
            size={40}
            iconSize={22}
            active
            label="Paperplane"
            onClick={() => setRoute("all")}
            ariaLabel="Show both Email and Mobile OTP routes"
          >
            <image
              href="/paperplane.png"
              width={22}
              height={22}
              preserveAspectRatio="xMidYMid meet"
            />
          </FlatPin>

          <FlatPin
            at={[486, 74]}
            size={38}
            iconSize={18}
            active={emailLit}
            label="Email OTP"
            onClick={() => setRoute(route === "email" ? "all" : "email")}
            ariaLabel="Highlight Email OTP route"
          >
            <Mail size={18} strokeWidth={1.75} />
          </FlatPin>

          <FlatPin
            at={[486, 210]}
            size={38}
            iconSize={18}
            active={mobileLit}
            label="Mobile OTP"
            onClick={() => setRoute(route === "mobile" ? "all" : "mobile")}
            ariaLabel="Highlight Mobile OTP route"
          >
            <Smartphone size={18} strokeWidth={1.75} />
          </FlatPin>
        </svg>
      </div>
    </div>
  );
}
