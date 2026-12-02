import { ImageResponse } from "next/og";

export const alt =
  "Daniel Hansson, developer in Malmö. Available from January 2027.";
export const size = { width: 1200, height: 630 };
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
          background: "#ffffff",
          color: "#111111",
          padding: "68px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
          }}
        >
          <span>Daniel Hansson</span>
          <span>Malmö</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            maxWidth: 960,
          }}
        >
          I build the app, then I stay until it ships.
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
          }}
        >
          <span>Developer</span>
          <span style={{ color: "#883021" }}>January 2027</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
