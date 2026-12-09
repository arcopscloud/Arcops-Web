/**
 * Centralized Application Gateway Configuration
 * All API clients and UI components import GATEWAY_URL from this single file.
 */
export const GATEWAY_URL =
  (typeof process !== "undefined" && (process.env.NEXT_PUBLIC_GATEWAY_URL || process.env.VITE_GATEWAY_URL)) ||
  "https://api.arcopscloud.in";
