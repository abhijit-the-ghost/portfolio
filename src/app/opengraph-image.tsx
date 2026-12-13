import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
// import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export const alt = `${profile.name} — Frontend Developer · React, Next.js & TypeScript`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// const ogSummary =
// ("Frontend Developer with 3+ years building fast, accessible React, Next.js & TypeScript web applications.");

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#0b0c0f",
        padding: "64px 76px",
        gap: "64px",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 240,
          height: 240,
          borderRadius: 44,
          background: "#15181f",
          border: "2px solid #262934",
          flexShrink: 0,
        }}
      >
        <svg
          width="160"
          height="160"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11 45L19.5 19L28 45"
            stroke="#f3f1ed"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 36.5H24.5"
            stroke="#2dd4bf"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M51.5 24C49.5 20.5 46 19 42.2 19C36.6 19 33.5 23.8 33.5 32C33.5 40.2 36.6 45 42.5 45C47.5 45 51.4 41.8 52 36.5V32.5"
            stroke="#f3f1ed"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M43 32.5H52"
            stroke="#e09f3e"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>,
    { ...size },
  );
}
