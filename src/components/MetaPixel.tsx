"use client";
import Script from "next/script";

/** Meta (Facebook) pixel for ad landing pages. Set NEXT_PUBLIC_META_PIXEL_ID to use a different pixel. */
export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "1219665729906232").trim();

type Fbq = (...args: unknown[]) => void;

/** Sends a standard pixel event, such as Lead, if the pixel has loaded. The owner's own browser (marked in Admin) is skipped. */
export function trackPixel(event: string, params?: Record<string, unknown>) {
  try {
    if (localStorage.getItem("mjc-no-track")) return;
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (fbq) fbq("track", event, params);
  } catch {}
}

/** Loads the pixel and records a PageView, plus a ViewContent for the job shown on the page. */
export default function MetaPixel({ content }: { content?: { name: string; category: string; id: string } }) {
  if (!/^\d+$/.test(META_PIXEL_ID)) return null;
  const view = content ? `fbq("track","ViewContent",${JSON.stringify({ content_name: content.name, content_category: content.category, content_ids: [content.id], content_type: "job" })});` : "";
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`(function(){try{if(localStorage.getItem("mjc-no-track"))return}catch(e){}
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');${view}})();`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}
