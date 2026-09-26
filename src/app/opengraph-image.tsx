import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/seo";

export const alt = siteConfig.ogImageAlt;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const GRAPHITE = "#23272A";
const TEAL = "#409C94";
const TEAL_LIGHT = "#5CB8AF";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: GRAPHITE,
          color: "white",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#B5B6B8",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div style={{ width: 56, height: 4, backgroundColor: TEAL }} />
            Makopa Bau GmbH · Leverkusen
          </div>
          <div style={{ letterSpacing: "0.04em", textTransform: "none" }}>
            www.makopa.de
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 104,
              fontWeight: 800,
              lineHeight: 0.95,
            }}
          >
            <span>Bauen mit&nbsp;</span>
            <span style={{ color: TEAL_LIGHT }}>Zukunft</span>
            <span>.</span>
          </div>
          <div
            style={{
              display: "flex",
              gap: "28px",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#E8E8E6",
            }}
          >
            {[
              ["Ma", "rktorientiert"],
              ["Ko", "mpetent"],
              ["Pa", "rtnerschaftlich"],
            ].map(([initials, rest]) => (
              <div key={initials} style={{ display: "flex" }}>
                <span style={{ color: TEAL_LIGHT }}>{initials}</span>
                <span>{rest}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "28px",
            gap: "32px",
            fontSize: 22,
            color: "#C9CACB",
          }}
        >
          {[
            ["01", "Baustellenmanagement"],
            ["02", "Erdarbeiten & Außenanlagen"],
            ["03", "Abbruch"],
            ["04", "Vermietung"],
          ].map(([num, label]) => (
            <div key={num} style={{ display: "flex" }}>
              <span style={{ color: TEAL_LIGHT, marginRight: 12 }}>{num}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
