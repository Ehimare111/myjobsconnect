import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Atkinson_Hyperlegible_Next, Bitter } from "next/font/google";
import { getUser, isAdmin } from "@/lib/supabase/server";
import SupportChat from "@/components/SupportChat";
import SiteMenu from "@/components/SiteMenu";
import SiteAnalytics from "@/components/SiteAnalytics";

/** Google Analytics measurement ID, only if it looks like G-XXXX. */
const GA_ID = /^G-[A-Z0-9]+$/i.test((process.env.GA_MEASUREMENT_ID || "").trim()) ? (process.env.GA_MEASUREMENT_ID || "").trim() : "";
import ApplyGate from "@/components/ApplyGate";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import "./globals.css";

/* Body: Atkinson Hyperlegible Next, drawn for people with low vision, so it stays clear on small, cheap phone screens.
   Headings: Bitter, a slab serif with the feel of a newspaper's vacancies page. Both are variable (one file each),
   self-hosted by next/font with font-display: swap, and the files are preloaded. */
const body = Atkinson_Hyperlegible_Next({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const display = Bitter({ variable: "--font-display", subsets: ["latin"], display: "swap" });

/** The site is designed in light colours only: ask browsers not to switch it to dark mode. */
export const viewport: Viewport = { colorScheme: "light", themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://myjobsconnect.co"),
  title: { default: "myjobsconnect: jobs in every industry across Nigeria", template: "%s | myjobsconnect" },
  description: "Find jobs in every industry across Nigeria, from banking to oil and gas, tech, NGOs and government.",
};

function Logo() {
  return (
    <Link className="logo" href="/" aria-label="myjobsconnect home">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
        <rect x="2" y="8" width="26" height="19" rx="4" fill="#ffc93c" />
        <path d="M10 8V6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v2" fill="none" stroke="#ffc93c" strokeWidth="2.5" />
        <rect x="2" y="14" width="26" height="3" fill="#c79500" />
        <circle cx="15" cy="15.5" r="2.6" fill="#0f4c9c" />
      </svg>
      <span>myjobs<b>connect</b></span>
    </Link>
  );
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getUser();
  const admin = user ? await isAdmin() : false;
  return (
    <html lang="en-NG" className={`${body.variable} ${display.variable}`}>
      {GA_ID && (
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
        <header className="top">
          <div className="wrap">
            <nav>
              <Logo />
              <Link className="l home" href="/" aria-label="Home">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 10v10h5v-6h3v6h5V10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" /></svg>
                <span>Home</span>
              </Link>
              <Link className="l" href="/">Find jobs</Link>
              <Link className="l" href="/#industries">Industries</Link>
              {admin && (
                <Link className="l home" href="/admin" aria-label="Admin" title="Admin">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span>Admin</span>
                </Link>
              )}
              {user ? <Link className="l" href="/dashboard">My jobs</Link> : <Link className="l" href="/login">Employer sign in</Link>}
              <Link className="btn outline" href="/post">Post a job</Link>
              <SiteMenu />
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="wrap fcols">
            <div>
              <div className="logo" style={{ marginBottom: 8 }}><span>myjobs<b>connect</b></span></div>
              <p style={{ margin: 0, maxWidth: "36ch" }}>Jobs in every industry across Nigeria.</p>
              <WhatsAppFollow />
            </div>
            <div><h5>Job seekers</h5><Link href="/">Browse jobs</Link><Link href="/#industries">By industry</Link><Link href="/remote-jobs-in-nigeria">Remote jobs</Link><Link href="/graduate-trainee-jobs">Graduate trainee jobs</Link><Link href="/jobs-in-lagos">Jobs in Lagos</Link><Link href="/jobs-in-abuja">Jobs in Abuja</Link></div>
            <div><h5>Employers</h5><Link href="/employers">For employers</Link><Link href="/post">Post a job</Link><Link href="/dashboard">My jobs</Link><Link href="/terms">Posting rules</Link></div>
            <div><h5>Resources</h5><Link href="/cv-writing">CV writing</Link><Link href="/past-questions/graduate-trainee">Graduate trainee past questions</Link><Link href="/past-questions/civil-service">Civil service past questions</Link><Link href="/blog">Blog</Link></div>
            <div><h5>About</h5><Link href="/about">About us</Link><Link href="/terms">Terms</Link><Link href="/privacy">Privacy</Link></div>
          </div>
          <div className="wrap" style={{ marginTop: 22, fontSize: 13 }}>© {new Date().getFullYear()} myjobsconnect. Never pay an employer or agent directly to get a job.</div>
        </footer>
        <SupportChat />
        <SiteAnalytics />
        <ApplyGate />
      </body>
    </html>
  );
}
