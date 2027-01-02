import Link from "next/link";
import SiteMenu from "@/components/SiteMenu";
import LangPicker from "@/components/LangPicker";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import { LANG_NAMES, type Dict, type Lang } from "@/lib/i18n";
import { OTHER_LANGS } from "@/lib/langLandings";

// The site's header and footer. They are drawn on the server for the live pages and in the browser for the saved
// pages (SavedChrome), so nothing here may read the visitor's cookies.
// Links don't load their pages ahead of time: with this many on every page, that ran the server many times per visit.

function Logo() {
  return (
    <Link prefetch={false} className="logo" href="/" aria-label="myjobsconnect home">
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

type HeaderProps = {
  t: Dict;
  lang: Lang;
  signedIn: boolean;
  admin: boolean;
  /** Saved pages change language in the browser instead of asking the server for the page again. */
  onPick?: (lang: Lang) => void;
};

export function SiteHeader({ t, lang, signedIn, admin, onPick }: HeaderProps) {
  return (
    <header className="top">
      <div className="wrap">
        <nav>
          <Logo />
          <Link prefetch={false} className="l home" href="/" aria-label={t.home}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 10v10h5v-6h3v6h5V10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" /></svg>
            <span>{t.home}</span>
          </Link>
          <Link prefetch={false} className="l" href="/">{t.findJobs}</Link>
          <Link prefetch={false} className="l" href="/#industries">{t.industries}</Link>
          {admin && (
            <Link prefetch={false} className="l home" href="/admin" aria-label="Admin" title="Admin">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span>Admin</span>
            </Link>
          )}
          <LangPicker lang={lang} label={t.language} onPick={onPick} />
          <div className="navbtns">
            {signedIn ? <Link prefetch={false} className="btn navbtn acct" href="/dashboard">{t.myJobs}</Link> : <Link prefetch={false} className="btn navbtn acct" href="/login">{t.employerSignIn}</Link>}
            <Link prefetch={false} className="btn sun navbtn" href="/post">{t.postJob}</Link>
            <Link prefetch={false} className="btn navbtn acct" href="/contact">{t.contact}</Link>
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
  );
}

export function SiteFooter({ t, year }: { t: Dict; year: number }) {
  return (
    <footer>
      <div className="wrap fcols">
        <div>
          <div className="logo" style={{ marginBottom: 8 }}><span>myjobs<b>connect</b></span></div>
          <p style={{ margin: 0, maxWidth: "36ch" }}>{t.tagline}</p>
          <WhatsAppFollow />
        </div>
        <div><h2>{t.jobSeekers}</h2><Link prefetch={false} href="/">{t.browseJobs}</Link><Link prefetch={false} href="/#industries">{t.byIndustry}</Link><Link prefetch={false} href="/remote-jobs-in-nigeria">{t.remoteJobs}</Link><Link prefetch={false} href="/graduate-trainee-jobs">{t.gradJobs}</Link><Link prefetch={false} href="/jobs-in-lagos">{t.jobsLagos}</Link><Link prefetch={false} href="/jobs-in-abuja">{t.jobsAbuja}</Link></div>
        <div><h2>{t.employers}</h2><Link prefetch={false} href="/employers">{t.forEmployers}</Link><Link prefetch={false} href="/post">{t.postJob}</Link><Link prefetch={false} href="/dashboard">{t.myJobs}</Link><Link prefetch={false} href="/terms">{t.postingRules}</Link></div>
        <div><h2>{t.resources}</h2><Link prefetch={false} href="/cv-writing">{t.cvWriting}</Link><Link prefetch={false} href="/past-questions/graduate-trainee">{t.menuGt}</Link><Link prefetch={false} href="/past-questions/civil-service">{t.menuCs}</Link><Link prefetch={false} href="/scholarships">{t.menuSch}</Link><Link prefetch={false} href="/blog">{t.menuBlog}</Link></div>
        <div><h2>{t.about}</h2><Link prefetch={false} href="/about">{t.menuAbout}</Link><Link prefetch={false} href="/contact">{t.contact}</Link><Link prefetch={false} href="/terms">{t.terms}</Link><Link prefetch={false} href="/privacy">{t.privacy}</Link></div>
        <div><h2>{t.language}</h2><Link prefetch={false} href="/" hrefLang="en-NG">{LANG_NAMES.en}</Link>{OTHER_LANGS.map((l) => <Link prefetch={false} key={l} href={`/${l}`} hrefLang={l}>{LANG_NAMES[l]}</Link>)}</div>
      </div>
      <div className="wrap" style={{ marginTop: 22, fontSize: 14 }}>© {year} myjobsconnect. {t.neverPay}</div>
      <div className="wrap" style={{ marginTop: 10, fontSize: 14 }}>
        <a href="https://yourhack.ai/directory/myjobsconnect" data-yh-badge="myjobsconnect" target="_blank" rel="noopener">Listed on yourhack</a>
      </div>
    </footer>
  );
}
