import { ImageResponse } from "next/og";

/** 180×180 touch icon for iOS home-screen saves — Apple requires PNG, not SVG. */
export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const alt = "Vinit Kumar";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#090B10",
          borderRadius: 40,
          color: "#F5F3F0",
          fontSize: 96,
          fontWeight: 700,
          fontFamily: "sans-serif",
          letterSpacing: "-0.06em",
        }}
      >
        V
        <div
          style={{
            position: "absolute",
            right: 28,
            bottom: 24,
            width: 16,
            height: 16,
            borderRadius: 999,
            background: "#FFA15C",
          }}
        />
      </div>
    ),
    { ...size, debug: false },
  );
}
