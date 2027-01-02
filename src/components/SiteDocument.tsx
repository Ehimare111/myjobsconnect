import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import SupportChat from "@/components/SupportChat";
import SiteAnalytics from "@/components/SiteAnalytics";
import ApplyGate from "@/components/ApplyGate";
import DataJaraBar from "@/components/DataJaraBar";
import "@/app/globals.css";

/** Google Analytics measurement ID, only if it looks like G-XXXX. */
const GA_ID = /^G-[A-Z0-9]+$/i.test((process.env.GA_MEASUREMENT_ID || "").trim()) ? (process.env.GA_MEASUREMENT_ID || "").trim() : "";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["400", "500", "600", "800"] });

/** The site is designed in light colours only: ask browsers not to switch it to dark mode. */
export const siteViewport: Viewport = { colorScheme: "light", themeColor: "#0f4c9c" };

/**
 * The preview shown when a link is shared on WhatsApp, Facebook, LinkedIn and X. Next.js fills in each page's own title and description.
 * A page that sets its own `openGraph` replaces all of this, so it needs its own picture too.
 */
export const siteShare = {
  type: "website",
  siteName: "myjobsconnect",
  locale: "en_NG",
  images: [{ url: "/images/share/home.png", width: 1200, height: 630, alt: "myjobsconnect: find jobs in every industry across Nigeria" }],
} satisfies Metadata["openGraph"];

export const siteMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://myjobsconnect.co"),
  title: { default: "myjobsconnect: jobs in every industry across Nigeria", template: "%s | myjobsconnect" },
  description: "Find jobs in every industry across Nigeria, from banking to oil and gas, tech, NGOs and government.",
  openGraph: siteShare,
};

/** The page around every page: <html>, analytics, the header and footer it is given, and the help chat and popups. */
export default function SiteDocument({ htmlLang, header, footer, children }: { htmlLang: string; header: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
  return (
    <html lang={htmlLang} className={archivo.variable}>
      {GA_ID && (
        // eslint-disable-next-line @next/next/no-head-element -- this is the root <html>, shared by both layouts
        <head>
          {/* Google tag, in the page itself so Google can detect it. The owner's browser (marked in Admin) is opted out. */}
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
          <script
            dangerouslySetInnerHTML={{
              __html: `try{if(localStorage.getItem("mjc-no-track"))window["ga-disable-${GA_ID}"]=true}catch(e){}window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${GA_ID}");`,
            }}
          />
        </head>
      )}
      <body>
        {header}
        <main>{children}</main>
        {footer}
        <SupportChat />
        <SiteAnalytics />
        <ApplyGate />
        <DataJaraBar />
        {/* Turns the "Listed on yourhack" link in the footer into their badge, which also counts visitors. Its address is allowed in next.config.ts. */}
        <script async src="https://yourhack.ai/snippet.js" data-listing="myjobsconnect" />
      </body>
    </html>
  );
}
