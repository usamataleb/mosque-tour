import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0e3733",
          borderRadius: 6,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 32 32">
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#d9b34a"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
