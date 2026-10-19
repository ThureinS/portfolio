import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/siteConfig";

export const alt = `${siteConfig.name} — Frontend & Full-Stack Developer`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0f0f0f",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle accent glow in the corner */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "450px",
            height: "450px",
            borderRadius: "50%",
            background: "rgba(45, 212, 191, 0.12)",
            filter: "blur(90px)",
          }}
        />

        {/* Top Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 36, fontWeight: 800, color: "#2dd4bf", letterSpacing: "-0.03em" }}>
            thurein.
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#a8a29e",
              border: "1px solid #292524",
              padding: "6px 16px",
              borderRadius: "20px",
              background: "#141414",
            }}
          >
            {siteConfig.location}
          </div>
        </div>

        {/* Center Main Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              color: "#e7e5e4",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 30, color: "#2dd4bf", fontWeight: 600 }}>
            {siteConfig.tagline}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#a8a29e",
              lineHeight: 1.5,
              maxWidth: "920px",
              marginTop: "8px",
            }}
          >
            Building fast, reliable web applications with React, Next.js, Vue.js, TypeScript &amp; Laravel.
          </div>
        </div>

        {/* Bottom Tech Pills */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Laravel"].map((tech) => (
            <div
              key={tech}
              style={{
                padding: "8px 18px",
                borderRadius: "8px",
                background: "#1c1917",
                border: "1px solid rgba(45, 212, 191, 0.3)",
                color: "#e7e5e4",
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
