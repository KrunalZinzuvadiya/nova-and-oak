import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const alt = `${brand.name} — ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const c = brand.colors.light;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: c.background, color: c.foreground, fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: c.mutedForeground, fontFamily: "sans-serif" }}>
          Lifestyle · Fashion · Home
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1, letterSpacing: -6 }}>
            {brand.wordmark.left}
            <span style={{ color: c.accent, fontStyle: "italic", margin: "0 24px" }}>{brand.wordmark.joiner}</span>
            {brand.wordmark.right}
          </div>
          <div style={{ display: "flex", fontSize: 48, marginTop: 24, fontStyle: "italic", color: c.mutedForeground }}>{brand.tagline}</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 220, background: c.accent, borderRadius: 10 }} />
      </div>
    ),
    size,
  );
}
