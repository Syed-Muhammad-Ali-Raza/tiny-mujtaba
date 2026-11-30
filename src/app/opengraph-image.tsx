import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const size = { width: 1200, height: 630 } as const;
export const contentType = "image/png" as const;
export const alt = site.ogImageAlt;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fffbf6",
          color: "#403540",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -120,
            top: -120,
            width: 440,
            height: 440,
            borderRadius: 999,
            background: "#f9d5e5",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            bottom: -180,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "#dcefff",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 130,
            top: 70,
            width: 120,
            height: 120,
            borderRadius: 999,
            background: "#fff0b8",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 980,
            padding: "64px 76px",
            borderRadius: 64,
            border: "2px solid #eadfe7",
            background: "rgba(255,255,255,0.88)",
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#b84076", letterSpacing: 4 }}>
            {site.handle.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
            {site.nickname}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#6d6070", lineHeight: 1.3 }}>
            Tiny milestones, big smiles.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              padding: "14px 30px",
              borderRadius: 999,
              background: "#f9d5e5",
              color: "#b84076",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Playful brand stories made with love
          </div>
        </div>
      </div>
    ),
    size,
  );
}
