import { ImageResponse } from "next/og";

export const alt = "Somicus | Automation infrastructure for existing business software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function EnglishOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0a1012",
          color: "#f1f5f6",
          fontFamily: "sans-serif",
          padding: "80px 88px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "32px",
            fontSize: "28px",
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          <span style={{ color: "#9b72f6" }}>[</span>
          <span>Somicus</span>
          <span style={{ color: "#9b72f6" }}>]</span>
        </div>
        <div
          style={{
            fontSize: "58px",
            fontWeight: 600,
            letterSpacing: "-0.025em",
            lineHeight: 1.08,
            maxWidth: "960px",
          }}
        >
          Automation for existing business software
        </div>
        <div
          style={{
            marginTop: "28px",
            fontSize: "24px",
            color: "#c7d3d6",
            maxWidth: "880px",
            lineHeight: 1.45,
          }}
        >
          Somicus turns details from emails and PDFs into drafts that you can check, in the software your business already uses.
        </div>
        <div
          style={{
            marginTop: "32px",
            fontSize: "19px",
            color: "#93a7ad",
          }}
        >
          Now in the pilot phase
        </div>
      </div>
    ),
    { ...size },
  );
}
