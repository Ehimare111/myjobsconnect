import { ImageResponse } from "next/og";
import { CV_REVAMP_PRICE, naira, PORTFOLIO_PRICE } from "@/lib/support";

export const alt = "CV revamp and portfolio building on myjobsconnect";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The share image's built-in font has no ₦ sign, so prices use N here. */
const price = (n: number) => naira(n).replace("₦", "N");

/** Share image for the CV revamp and portfolio page (Facebook, WhatsApp, X, LinkedIn). */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0f4c9c", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 56, height: 40, borderRadius: 8, background: "#ffc93c", marginRight: 18 }} />
          myjobs<span style={{ color: "#ffc93c" }}>connect</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>You’re qualified. So</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#ffc93c" }}>why is nobody calling?</div>
          <div style={{ fontSize: 32, marginTop: 26, color: "#d3e2f6" }}>{`CV revamp ${price(CV_REVAMP_PRICE)} · Portfolio building ${price(PORTFOLIO_PRICE)}`}</div>
        </div>
        <div style={{ fontSize: 30, color: "#d3e2f6" }}>myjobsconnect.co/cv-writing</div>
      </div>
    ),
    size,
  );
}
