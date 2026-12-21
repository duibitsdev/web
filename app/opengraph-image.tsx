import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Duibits — Two-Developer Web Studio";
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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 78% 28%, rgba(56, 189, 248, 0.24), rgba(7, 7, 10, 0) 48%), linear-gradient(140deg, #07070A 0%, #0D111A 60%, #07070A 100%)",
          color: "#F5F5F7",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              background: "#F6F5F0",
            }}
          >
            <div style={{ width: "16px", height: "32px", background: "#0E1C37", borderTopLeftRadius: "4px", borderBottomLeftRadius: "4px" }} />
            <div style={{ width: "16px", height: "32px", background: "#028B81", borderTopRightRadius: "16px", borderBottomRightRadius: "16px" }} />
          </div>
          <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Duibits
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            Crafting Fast Websites & Modern Web Apps.
          </div>
          <div style={{ fontSize: 26, color: "#9CA3AF", lineHeight: 1.4 }}>
            Full-stack platforms, fast websites, and interactive 3D experiences.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#9CA3AF",
          }}
        >
          <span>Md Samin Yasir Sami · Rayeed Ashrafee</span>
          <span style={{ color: "#F5F5F7" }}>duibits.dev@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
