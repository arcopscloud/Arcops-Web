"use client";
import React from "react";
import { cn } from "@/lib/utils";

export interface PopButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "purple" | "dark" | "pink" | "default";
}

export function PopButton({ className, children = "Learn More", variant = "purple", ...props }: PopButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-center rounded-lg font-semibold transition-colors duration-150 cursor-pointer select-none whitespace-nowrap";

  const purpleStyles =
    "text-white bg-[#7950ee] hover:bg-[#6940de] active:bg-[#5a35c8] border border-[#9d7cf4]/30 px-5 py-2.5 text-sm";

  const darkStyles =
    "text-zinc-100 bg-[#0B0B0B] hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-5 py-2.5 text-sm";

  const selectedVariant = variant === "dark" ? darkStyles : purpleStyles;

  return (
    <button
      className={cn(baseStyles, selectedVariant, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export default PopButton;
