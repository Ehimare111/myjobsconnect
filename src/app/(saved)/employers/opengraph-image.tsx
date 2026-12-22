import { ImageResponse } from "next/og";

export const alt = "Post jobs in Nigeria on myjobsconnect";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share image for the employers page (Facebook, WhatsApp, X, LinkedIn). */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0f4c9c", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 56, height: 40, borderRadius: 8, background: "#ffc93c", marginRight: 18 }} />
          myjobs<span style={{ color: "#ffc93c" }}>connect</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Post jobs in Nigeria</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#ffc93c" }}>and hire faster</div>
          <div style={{ fontSize: 32, marginTop: 26, color: "#d3e2f6" }}>Verified employers · CVs by email · Listed on Google for Jobs</div>
        </div>
        <div style={{ fontSize: 30, color: "#d3e2f6" }}>myjobsconnect.co/employers</div>
      </div>
    ),
    size,
  );
}
