import { ImageResponse } from "next/og";

export const alt = "Somicus — Automation infrastructure for existing enterprise software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 50% 62%, #2c3e42 0%, #14191b 42%, #0a0a0a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
            fontSize: "26px",
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          <span style={{ color: "#a78bfa" }}>[</span>
          <span>Somicus</span>
          <span style={{ color: "#a78bfa" }}>]</span>
        </div>
        <div
          style={{
            fontSize: "62px",
            fontWeight: 500,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            textAlign: "center",
            maxWidth: "900px",
          }}
        >
          Automation for existing software.
        </div>
        <div
          style={{
            marginTop: "24px",
            fontSize: "24px",
            color: "#b4c0c2",
            textAlign: "center",
            maxWidth: "820px",
          }}
        >
          Reusable integration infrastructure for established enterprise software · Vienna / DACH
        </div>
      </div>
    ),
    { ...size },
  );
}
