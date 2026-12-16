import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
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
          background: "#141413",
          borderRadius: 32,
          color: "#d4ff3f",
          fontSize: 34,
          fontStyle: "italic",
          fontFamily: "serif",
          letterSpacing: -1,
        }}
      >
        im
      </div>
    ),
    size,
  );
}
