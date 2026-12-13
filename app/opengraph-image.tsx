import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "S. Gowri Shankar — Cybersecurity Enthusiast | Developer | Technology Explorer";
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
          justifyContent: "space-between",
          padding: "68px",
          background: "linear-gradient(135deg, #32145F 0%, #240B47 65%, #32145F 100%)",
          color: "#FFFFFF",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "20px",
              letterSpacing: "4px",
              color: "#D7C3FF",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            DIGITAL EXPLORATION SYSTEM
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(215,195,255,0.45)",
              color: "#FFFFFF",
              fontSize: "18px",
              fontFamily: "sans-serif",
            }}
          >
            Tamil Nadu, India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 600,
              letterSpacing: "-2px",
              lineHeight: 0.95,
              color: "#FFFFFF",
            }}
          >
            S. GOWRI SHANKAR
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#D7C3FF",
              fontFamily: "sans-serif",
            }}
          >
            Cybersecurity Enthusiast | Developer | Technology Explorer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(215,195,255,0.3)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#F3EDFF",
            fontFamily: "sans-serif",
          }}
        >
          <span>Karunya Institute of Technology · B.Tech CSE (Cyber Security)</span>
          <span style={{ color: "#D7C3FF" }}>github.com/notyourgowri-ai</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
