import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Karthik Gourav Visinigiri, backend developer and computer science student";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 80, background: "#6650C4", color: "#fff" }}>
    <div style={{ fontSize: 60, color: "#B0DDD4" }}>VKG</div><div style={{ fontSize: 64 }}>Karthik Gourav Visinigiri</div><div style={{ fontSize: 34 }}>Backend, distributed systems and AI</div></div>, size);
}
