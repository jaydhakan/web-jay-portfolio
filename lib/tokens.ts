/**
 * Hex twins of the OKLCH colour tokens in app/globals.css, for the places
 * that can't read CSS variables: canvases (2D + three.js), GSAP colour
 * tweens, `themeColor`, the web manifest, OG images and email templates.
 *
 * Computed from the OKLCH values (OKLab -> linear sRGB -> sRGB, rounded),
 * not eyeballed. If a token changes in globals.css, recompute it here too.
 */
export const hex = {
  base: "#090a0f",
  surface: "#111219",
  elevated: "#1a1b23",
  ink: "#ebecf5",
  inkDim: "#a0a3b7",
  inkDecor: "#454752",
  accent: "#6077ff",
  accentSolid: "#4959e9",
  accentViolet: "#8a7bff",
  accentCyan: "#66e6f7",
  positive: "#5eead4",
  err: "#f3625d",
} as const;

export type HexToken = keyof typeof hex;
