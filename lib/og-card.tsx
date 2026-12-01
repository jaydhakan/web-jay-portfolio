import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/content";
import { hex } from "@/lib/tokens";

/**
 * Shared share-card layout (1200×630) for notes and case studies: eyebrow,
 * title, and the headline metric. Same palette and contour motif as the
 * site-wide card in app/opengraph-image.tsx.
 */
export const ogSize = { width: 1200, height: 630 };

const BASE = hex.base;
const INK = hex.ink;
const INK_DIM = hex.inkDim;
const ACCENT = hex.accent;
const OK = hex.positive;

export function metricCard({
  eyebrow,
  title,
  metric,
  metricLabel,
}: {
  eyebrow: string;
  title: string;
  metric: string;
  metricLabel: string;
}) {
  const titleSize = title.length > 60 ? 50 : title.length > 40 ? 58 : 66;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BASE,
          padding: "64px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: -120, right: -120, display: "flex" }}>
          {[420, 320, 220, 120].map((d) => (
            <div
              key={d}
              style={{
                position: "absolute",
                top: 240 - d / 2,
                right: 240 - d / 2,
                width: d,
                height: d,
                borderRadius: d,
                border: `1px solid ${ACCENT}`,
                opacity: 0.22,
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 2, background: ACCENT }} />
          <div style={{ color: INK_DIM, fontSize: 22, letterSpacing: 6, textTransform: "uppercase" }}>
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 1000 }}>
          <div style={{ color: INK, fontSize: titleSize, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: metric ? 20 : 0 }}>
            {metric ? (
              <div style={{ color: OK, fontSize: 72, fontWeight: 800, letterSpacing: -2 }}>{metric}</div>
            ) : null}
            <div style={{ color: metric ? INK_DIM : OK, fontSize: metric ? 28 : 36 }}>{metricLabel}</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(235,236,250,0.10)",
            paddingTop: 24,
          }}
        >
          <div style={{ color: INK, fontSize: 28, fontWeight: 700 }}>{siteConfig.name}</div>
          <div style={{ color: INK_DIM, fontSize: 24 }}>{siteConfig.siteUrl.replace("https://", "")}</div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
