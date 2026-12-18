import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TITLE } from "@/lib/site";

export const alt = SITE_TITLE;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "24px",
          backgroundColor: "#0b0d11",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "58px 70px",
            backgroundColor: "#101319",
            color: "#eef2f7",
            fontFamily: "sans-serif",
            border: "1.5px solid #2b3342",
            borderRadius: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 22,
              color: "#94a3b8",
              letterSpacing: "0.04em",
            }}
          >
            <span>{SITE_NAME}</span>
            <span>biniyamnegasa.com</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              maxWidth: 940,
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#f1f5f9",
              }}
            >
              Software engineer, web developer, and computer scientist.
            </div>
            <div
              style={{
                fontSize: 26,
                lineHeight: 1.4,
                color: "#94a3b8",
              }}
            >
              TypeScript · React · Next.js · Python · FastAPI · Ruby on Rails ·
              PostgreSQL
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              fontSize: 20,
              color: "#4ade9e",
            }}
          >
            <span>BSc CS (3.88)</span>
            <span>·</span>
            <span>2x ICPC / ACPC</span>
            <span>·</span>
            <span>1,300+ DSA</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
