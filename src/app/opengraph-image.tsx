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
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          backgroundColor: "#111520",
          color: "#f2f4f8",
          fontFamily: "sans-serif",
          borderTop: "10px solid #6b9eff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#9aa5bd",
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
            gap: 24,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#f5f7fb",
            }}
          >
            Software engineer crafting interactive web systems, graphics, and
            full-stack tools.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#9aa5bd",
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
            color: "#8eb5ff",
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
    ),
    {
      ...size,
    },
  );
}
