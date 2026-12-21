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
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.16)",
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "999px",
                border: "3px solid #F5F5F7",
                marginRight: "-6px",
              }}
            />
            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "999px",
                border: "3px solid #38BDF8",
              }}
            />
          </div>
          <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Duibits
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 18,
              color: "#38BDF8",
              border: "1px solid rgba(56,189,248,0.35)",
              borderRadius: "999px",
              padding: "8px 18px",
              background: "rgba(56,189,248,0.08)",
            }}
          >
            2-Developer Web Studio
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            Websites & Web Apps Built by Two Developers. Zero Middlemen.
          </div>
          <div style={{ fontSize: 26, color: "#9CA3AF", lineHeight: 1.4 }}>
            Full-stack platforms, fast business websites, and interactive 3D web experiences shipped directly from idea to production.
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
