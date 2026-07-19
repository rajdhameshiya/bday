import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "M ❤️";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 52% 36%, rgba(243,183,204,.32), transparent 300px), radial-gradient(circle at 22% 78%, rgba(246,213,139,.2), transparent 260px), linear-gradient(135deg, #050509 0%, #0b0b16 54%, #04050b 100%)",
          color: "white",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            background: "rgba(255,255,255,.08)",
            border: "1px solid rgba(255,255,255,.18)",
            borderRadius: 64,
            boxShadow: "0 36px 120px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.18)",
            display: "flex",
            flexDirection: "column",
            height: 430,
            justifyContent: "center",
            padding: 56,
            width: 760,
          }}
        >
          <div
            style={{
              color: "#f8fafc",
              fontSize: 172,
              fontWeight: 800,
              letterSpacing: 0,
              lineHeight: 1,
            }}
          >
            M ❤️
          </div>
          <div
            style={{
              color: "rgba(255,255,255,.76)",
              fontSize: 42,
              fontWeight: 600,
              marginTop: 34,
            }}
          >
            Happy Birthday Manali
          </div>
          <div
            style={{
              color: "rgba(255,255,255,.52)",
              fontSize: 30,
              marginTop: 14,
            }}
          >
            To the beautiful person out there
          </div>
        </div>
      </div>
    ),
    size,
  );
}
