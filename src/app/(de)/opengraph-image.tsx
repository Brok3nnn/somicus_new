import { ImageResponse } from "next/og";

export const alt = "Somicus | Automatisierungsinfrastruktur für bestehende Unternehmenssoftware";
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
          justifyContent: "center",
          background: "#6e3fd8",
          color: "#ffffff",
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
          <span style={{ color: "#dccffa" }}>[</span>
          <span>Somicus</span>
          <span style={{ color: "#dccffa" }}>]</span>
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
          KI für die Software, die Sie schon haben
        </div>
        <div
          style={{
            marginTop: "28px",
            fontSize: "24px",
            color: "#ffffff",
            maxWidth: "880px",
            lineHeight: 1.45,
          }}
        >
          Somicus ist die Schicht zwischen moderner KI und bestehender Unternehmenssoftware.
        </div>
        <div
          style={{
            marginTop: "32px",
            fontSize: "19px",
            color: "#dccffa",
          }}
        >
          Jetzt in der Pilotphase
        </div>
      </div>
    ),
    { ...size },
  );
}
