import { ImageResponse } from "next/og";

import { business } from "@/data/business";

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
          background: "linear-gradient(135deg, #06232c 0%, #0b5c73 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.12)",
            marginBottom: 32,
          }}
        >
          <svg
            width={52}
            height={52}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
            <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
            <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
          </svg>
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700 }}>
          {business.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            marginTop: 16,
            color: "#e7a93b",
          }}
        >
          Piscinas, Spas e Área de Lazer em Brusque - SC
        </div>
      </div>
    ),
    { ...size }
  );
}
