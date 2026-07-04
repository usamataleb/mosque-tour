import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #082220 0%, #0e3733 55%, #124a44 100%)",
          padding: 80,
        }}
      >
        <svg width="56" height="56" viewBox="0 0 32 32" style={{ marginBottom: 28 }}>
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#d9b34a"
          />
        </svg>
        <div
          style={{
            fontSize: 64,
            fontWeight: 600,
            color: "#fbf7ee",
            textAlign: "center",
            lineHeight: 1.15,
          }}
        >
          Zanzibar Mosque Tour
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 28,
            color: "#d2f0e9",
            textAlign: "center",
          }}
        >
          Historic mosques of the Swahili coast
        </div>
      </div>
    ),
    { ...size },
  );
}
