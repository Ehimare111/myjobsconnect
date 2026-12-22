import { companyPQLabel } from "@/components/CompanyPastQuestions";
import { requireAdmin } from "@/lib/admin";
import { COMPANY_PQ } from "@/lib/companyPQ";
import { LANG_NAMES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/jobPosting";
import { LANDINGS } from "@/lib/landings";
import { LANG_LANDINGS, langPath, OTHER_LANGS } from "@/lib/langLandings";
import CopyLink from "./CopyLink";

type Row = { label: string; path: string };
type Group = { title: string; note: string; rows: Row[] };

// Built from the same lists that make the pages, so a new landing page shows up here by itself.
// The hiring pages are files of their own, so add a new one to this list when it is made.
const GROUPS: Group[] = [
  {
    title: "Job landing pages",
    note: "Jobs by type and city. These are in Google's index.",
    rows: Object.entries(LANDINGS).map(([slug, l]) => ({ label: l.label, path: `/${slug}` })),
  },
  ...OTHER_LANGS.map((lang) => ({
    title: `${LANG_NAMES[lang]} job pages`,
    note: `The same job pages written in ${LANG_NAMES[lang]}.`,
    rows: Object.entries(LANG_LANDINGS[lang]).map(([slug, l]) => ({ label: slug ? l.label : `${l.label} (${LANG_NAMES[lang]} home)`, path: langPath(lang, slug) })),
  })),
  {
    title: "Hiring ad pages",
    note: "Pages made for paid ads. Hidden from Google, so share these links directly.",
    rows: [
      { label: "Graduate Trainee Programme, Limeswood (Lagos)", path: "/hiring/graduate-trainee" },
      { label: "Driver jobs in Lagos and Benin City", path: "/hiring/drivers" },
      { label: "Cleaner jobs in Ibadan", path: "/hiring/cleaners-ibadan" },
    ],
  },
  {
    title: "Past questions pages",
    note: "Aptitude test practice and PDF downloads.",
    rows: [
      { label: "Graduate trainee past questions", path: "/past-questions/graduate-trainee" },
      { label: "Civil service past questions", path: "/past-questions/civil-service" },
      ...Object.keys(COMPANY_PQ).map((kind) => ({ label: companyPQLabel(kind), path: `/past-questions/${kind}` })),
    ],
  },
  {
    title: "Other main pages",
    note: "",
    rows: [
      { label: "Home page (all jobs)", path: "/" },
      { label: "For employers", path: "/employers" },
      { label: "Post a job", path: "/post" },
      { label: "CV writing", path: "/cv-writing" },
      { label: "Scholarships", path: "/scholarships" },
      { label: "Blog", path: "/blog" },
      { label: "About", path: "/about" },
    ],
  },
];

export default async function LandingPages() {
  await requireAdmin();
  const total = GROUPS.reduce((n, g) => n + g.rows.length, 0);
  return (
    <>
      <h1 style={{ marginTop: 0 }}>Landing pages</h1>
      <p className="co">All {total} public landing pages on the site. Open one to check it, or copy its link for an ad, a post or WhatsApp.</p>
      {GROUPS.map((g) => (
        <section key={g.title} style={{ marginTop: 28 }}>
          <h2 style={{ marginBottom: 4 }}>{g.title} <span className="co" style={{ fontWeight: 400, fontSize: 15 }}>({g.rows.length})</span></h2>
          {g.note && <p className="co" style={{ marginTop: 0 }}>{g.note}</p>}
          <table className="table">
            <thead><tr><th>Page</th><th>Link</th><th></th></tr></thead>
            <tbody>
              {g.rows.map((r) => (
                <tr key={r.path}>
                  <td>{r.label}</td>
                  <td><a href={r.path} target="_blank" rel="noopener">{SITE_URL.replace(/^https?:\/\//, "")}{r.path === "/" ? "" : r.path}</a></td>
                  <td style={{ textAlign: "right" }}><CopyLink url={`${SITE_URL}${r.path}`} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </>
  );
}
