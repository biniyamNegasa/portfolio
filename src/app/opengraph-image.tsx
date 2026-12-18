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
          backgroundColor: "#11100e",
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
            backgroundColor: "#171512",
            color: "#ece7dd",
            fontFamily: "sans-serif",
            border: "1.5px solid #3c362e",
            borderRadius: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 22,
              color: "#ada598",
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
              maxWidth: 920,
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#f0ebe1",
              }}
            >
              Interactive web systems, WebGL2 physics, and full-stack tools.
            </div>
            <div
              style={{
                fontSize: 26,
                lineHeight: 1.4,
                color: "#b3aa9c",
              }}
            >
              TypeScript · React · Next.js · WebGL2 · Ruby on Rails · Python
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 16,
              fontSize: 20,
              color: "#dfb26b",
            }}
          >
            <span>Bereha</span>
            <span>·</span>
            <span>Seleda</span>
            <span>·</span>
            <span>Qusaqus</span>
            <span>·</span>
            <span>Photo Translate</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
