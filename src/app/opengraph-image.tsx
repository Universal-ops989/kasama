import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: Different Strengths. One Greater Possibility.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social sharing image (Facebook, LinkedIn, X…), generated from the brand settings. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #101D35 0%, #172A46 100%)",
          color: "#FFFFFF",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 40 40">
            <rect x="6" y="5" width="7.5" height="30" rx="3.75" fill="#FFFFFF" />
            <path d="M31 8.5 L19.5 20 L31 31.5" fill="none" stroke="#F5B94C" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="19.5" cy="20" r="1.6" fill="#FFFFFF" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>Different Strengths.</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, color: "#F5B94C", fontStyle: "italic" }}>
            One Greater Possibility.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.7)", fontFamily: "sans-serif" }}>
          <div>Virtual assistant services · USA &amp; Canada</div>
          <div style={{ color: "#F5B94C" }}>Trust · Collaboration · Growth</div>
        </div>
      </div>
    ),
    size,
  );
}
