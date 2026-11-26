import { ImageResponse } from "next/og";
import { identity } from "@/data/portfolio";

export const runtime = "edge";
export const alt = `${identity.name} — Backend and systems software engineer`;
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000000",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Aurora blobs */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -100,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(94,92,230,0.5) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -150,
            left: -100,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(191,90,242,0.35) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 100,
            left: 100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(100,210,255,0.25) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            zIndex: 1,
            padding: "0 80px",
            textAlign: "center",
          }}
        >
          {/* Monogram */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "rgba(10, 132, 255, 0.2)",
              border: "1px solid rgba(10, 132, 255, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "#0A84FF",
            }}
          >
            SK
          </div>

          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              color: "#F5F5F7",
              lineHeight: 1,
            }}
          >
            {identity.name}
          </div>

          <div
            style={{
              fontSize: 24,
              color: "#A1A1A6",
              fontWeight: 400,
              lineHeight: 1.4,
              maxWidth: 700,
            }}
          >
            {identity.subhead}
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 8,
            }}
          >
            {identity.coreLanguages.map((lang) => (
              <div
                key={lang}
                style={{
                  padding: "6px 16px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  fontSize: 16,
                  color: "#F5F5F7",
                  fontWeight: 500,
                }}
              >
                {lang}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
