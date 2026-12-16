import { ImageResponse } from "next/og";

export const alt = "Iniyan Manimaran, software engineer and founder";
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
          justifyContent: "space-between",
          background: "#f3f1ec",
          color: "#141413",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              background: "#141413",
              color: "#d4ff3f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontStyle: "italic",
              fontFamily: "serif",
              fontSize: 30,
            }}
          >
            im
          </div>
          Iniyan Manimaran
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 0.95 }}>
          <span>I build software and</span>
          <span style={{ display: "flex" }}>
            the&nbsp;
            <span style={{ background: "#d4ff3f", padding: "0 10px" }}>businesses</span>
          </span>
          <span>that run on it.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#55534d" }}>
          <span>TypeScript · React · Next.js · Firebase</span>
          <span>Sri Lanka · Open to remote</span>
        </div>
      </div>
    ),
    size,
  );
}
