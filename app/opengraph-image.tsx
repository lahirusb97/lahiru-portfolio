import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Social preview card. Uses Midnight theme values directly: ImageResponse can't read CSS variables.
export const alt = `${site.name}: ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0b1a2e",
          color: "#e6edf7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 40, color: "#3ee6c0", marginTop: 16 }}>{site.role}</div>
        <div style={{ fontSize: 28, color: "#8a9bb4", marginTop: 32, maxWidth: 900, lineHeight: 1.4 }}>{site.tagline}</div>
        <div style={{ display: "flex", gap: 16, marginTop: 48, fontSize: 24 }}>
          {site.proof.slice(0, 3).map((p) => (
            <div key={p.label} style={{ display: "flex", background: "#13324a", padding: "10px 18px", borderRadius: 10 }}>
              {p.label} · {p.detail}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
