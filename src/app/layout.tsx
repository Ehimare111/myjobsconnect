import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Archivo } from "next/font/google";
import { getUser, isAdmin } from "@/lib/supabase/server";
import SupportChat from "@/components/SupportChat";
import SiteMenu from "@/components/SiteMenu";
import SiteAnalytics from "@/components/SiteAnalytics";
import LangPicker from "@/components/LangPicker";
import { getLang } from "@/lib/lang";
import { dict, HTML_LANG, LANG_NAMES } from "@/lib/i18n";
import { OTHER_LANGS } from "@/lib/langLandings";

/** Google Analytics measurement ID, only if it looks like G-XXXX. */
const GA_ID = /^G-[A-Z0-9]+$/i.test((process.env.GA_MEASUREMENT_ID || "").trim()) ? (process.env.GA_MEASUREMENT_ID || "").trim() : "";
import ApplyGate from "@/components/ApplyGate";
import ChannelBanner from "@/components/ChannelBanner";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["400", "500", "600", "800"] });

/** The site is designed in light colours only: ask browsers not to switch it to dark mode. */
export const viewport: Viewport = { colorScheme: "light", themeColor: "#0f4c9c" };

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
        <rect x="2" y="14" width="26" height="3" fill="#e0a800" />
        <circle cx="15" cy="15.5" r="2.6" fill="#0f4c9c" />
      </svg>
      <span>myjobs<b>connect</b></span>
    </Link>
  );
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await getUser();
  const admin = user ? await isAdmin() : false;
  const lang = await getLang();
  const t = dict(lang);
  return (
    <html lang={HTML_LANG[lang]} className={archivo.variable}>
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
              <Link className="l home" href="/" aria-label={t.home}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 10v10h5v-6h3v6h5V10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" /></svg>
                <span>{t.home}</span>
              </Link>
              <Link className="l" href="/">{t.findJobs}</Link>
              <Link className="l" href="/#industries">{t.industries}</Link>
              {admin && (
                <Link className="l home" href="/admin" aria-label="Admin" title="Admin">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span>Admin</span>
                </Link>
              )}
              <LangPicker lang={lang} label={t.language} />
              <div className="navbtns">
                {user ? <Link className="btn navbtn acct" href="/dashboard">{t.myJobs}</Link> : <Link className="btn navbtn acct" href="/login">{t.employerSignIn}</Link>}
                <Link className="btn sun navbtn" href="/post">{t.postJob}</Link>
                <Link className="btn navbtn acct" href="/contact">{t.contact}</Link>
                <SiteMenu label={t.resources} items={[
                  { href: "/cv-writing", label: t.menuCv, sub: t.menuCvSub },
                  { href: "/past-questions/graduate-trainee", label: t.menuGt, sub: t.menuGtSub },
                  { href: "/past-questions/civil-service", label: t.menuCs, sub: t.menuCsSub },
                  { href: "/blog", label: t.menuBlog, sub: t.menuBlogSub },
                  { href: "/scholarships", label: t.menuSch, sub: t.menuSchSub },
                  { href: "/about", label: t.menuAbout, sub: t.menuAboutSub },
                ]} />
              </div>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="wrap fcols">
            <div>
              <div className="logo" style={{ marginBottom: 8 }}><span>myjobs<b>connect</b></span></div>
              <p style={{ margin: 0, maxWidth: "36ch" }}>{t.tagline}</p>
              <WhatsAppFollow />
            </div>
            <div><h5>{t.jobSeekers}</h5><Link href="/">{t.browseJobs}</Link><Link href="/#industries">{t.byIndustry}</Link><Link href="/remote-jobs-in-nigeria">{t.remoteJobs}</Link><Link href="/graduate-trainee-jobs">{t.gradJobs}</Link><Link href="/jobs-in-lagos">{t.jobsLagos}</Link><Link href="/jobs-in-abuja">{t.jobsAbuja}</Link></div>
            <div><h5>{t.employers}</h5><Link href="/employers">{t.forEmployers}</Link><Link href="/post">{t.postJob}</Link><Link href="/dashboard">{t.myJobs}</Link><Link href="/terms">{t.postingRules}</Link></div>
            <div><h5>{t.resources}</h5><Link href="/cv-writing">{t.cvWriting}</Link><Link href="/past-questions/graduate-trainee">{t.menuGt}</Link><Link href="/past-questions/civil-service">{t.menuCs}</Link><Link href="/scholarships">{t.menuSch}</Link><Link href="/blog">{t.menuBlog}</Link></div>
            <div><h5>{t.about}</h5><Link href="/about">{t.menuAbout}</Link><Link href="/contact">{t.contact}</Link><Link href="/terms">{t.terms}</Link><Link href="/privacy">{t.privacy}</Link></div>
            <div><h5>{t.language}</h5><Link href="/" hrefLang="en-NG">{LANG_NAMES.en}</Link>{OTHER_LANGS.map((l) => <Link key={l} href={`/${l}`} hrefLang={l}>{LANG_NAMES[l]}</Link>)}</div>
          </div>
          <div className="wrap" style={{ marginTop: 22, fontSize: 13 }}>© {new Date().getFullYear()} myjobsconnect. {t.neverPay}</div>
        </footer>
        <SupportChat />
        <SiteAnalytics />
        <ApplyGate />
        <ChannelBanner />
      </body>
    </html>
  );
}
