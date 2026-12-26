import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F6F7F5",
          color: "#17201C",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          border: "12px solid #D9DEDA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: "#55605A" }}>
          avinashpathak.vercel.app
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 34, color: "#1D6B4F" }}>
            {siteConfig.role}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            fontSize: 22,
            color: "#55605A",
          }}
        >
          <span>commit</span>
          <span>—</span>
          <span>lint</span>
          <span>—</span>
          <span>types</span>
          <span>—</span>
          <span>docker</span>
          <span>—</span>
          <span>smoke</span>
          <span>—</span>
          <span style={{ color: "#1D6B4F", fontWeight: 600 }}>deploy</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
