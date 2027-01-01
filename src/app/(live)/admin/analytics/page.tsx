import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { allRows } from "@/lib/allRows";
import { CV_PAGE_BUTTONS } from "@/lib/cvOffer";

export const metadata = { title: "Analytics" };

type Row = { place: string; shown: number; taps: number; shown_7d: number; taps_7d: number };

const CV_PLACES: Record<string, string> = { "apply-popup": "Popup after the Apply details form (old)", "apply-gate": "Link in the Apply details form", "job-page": "Job page card", "apply-form": "Email apply form", "past-questions": "Past questions pages", home: "Home page", download: "After a PDF download", banner: "Red bar on job, blog and past questions pages" };
const CHANNEL_PLACES: Record<string, string> = { "channel-apply": "Popup after the Apply details form (old)", "channel-application": "Popup after sending a CV application (old)", "channel-download": "Popup after a PDF download (old)", "channel-banner": "Green bar on job, blog and past questions pages (old)", "channel-gate": "Link in the Apply details form (old)", "channel-home": "Home page card", "channel-job-page": "Job page card", "channel-apply-form": "Card in the email apply form (old)", "channel-applied": "Card after sending a CV application (old)", "channel-past-questions": "Past questions pages card", "channel-download-card": "Card after a PDF download (old)" };
const DATA_PLACES: Record<string, string> = { "data-apply": "Popup after the Apply details form", "data-application": "Popup after sending a CV application", "data-download": "Popup after a PDF download", "data-banner": "Bar on job, blog and past questions pages", "data-gate": "Line in the Apply details form", "data-apply-form": "Card in the email apply form", "data-applied": "Card after sending a CV application", "data-download-card": "Card after a PDF download" };

const num = (n: number) => n.toLocaleString("en-NG");
const rate = (taps: number, shown: number) => (shown ? `${Math.round((taps / shown) * 1000) / 10}%` : "–");

export default async function Analytics() {
  const { supabase } = await requireAdmin();
  const [events, bySource, api, articles] = await Promise.all([
    supabase.rpc("admin_cv_offer_stats"),
    supabase.rpc("admin_applies_by_source"),
    // Clicks on API (partner) jobs: they have no job of ours, so group them by the job's name.
    allRows<{ job: string | null }>((f, t) => supabase.from("talent_applies").select("job").like("job", "%(partner)").order("id", { ascending: false }).range(f, t)),
    supabase.from("posts").select("id, title, slug, views").eq("published", true).gt("views", 0).order("views", { ascending: false }).limit(20),
  ]);

  // One table holds four kinds of rows: "cvpage-" (the CV and portfolio page), "channel-" (WhatsApp Channel
  // invites), "data-" (DataJara adverts), and no prefix (the old CV revamp offers, which are no longer shown).
  const rows = (events.data ?? []) as Row[];
  const byPlace = new Map(rows.map((r) => [r.place, r]));
  const get = (place: string): Row => byPlace.get(place) ?? { place, shown: 0, taps: 0, shown_7d: 0, taps_7d: 0 };
  const visits = get("cvpage-visit");
  const views = get("cvpage-view");
  const buttons = Object.keys(CV_PAGE_BUTTONS).map((b) => get(`cvpage-${b}`));
  const buttonNames = Object.fromEntries(Object.entries(CV_PAGE_BUTTONS).map(([b, name]) => [`cvpage-${b}`, name]));
  const clicks = buttons.reduce((n, r) => n + r.taps, 0);
  const clicks7 = buttons.reduce((n, r) => n + r.taps_7d, 0);
  const channelRows = rows.filter((r) => r.place.startsWith("channel-"));
  const dataRows = rows.filter((r) => r.place.startsWith("data-"));
  const oldRows = rows.filter((r) => !r.place.startsWith("channel-") && !r.place.startsWith("data-") && !r.place.startsWith("cvpage-"));

  // Apply clicks and CV applications by where the visitor came from.
  const sources = (bySource.data ?? []) as { source: string | null; clicks: number; applications: number }[];
  const apiClicks = new Map<string, number>();
  for (const r of api.data ?? []) { const name = String(r.job ?? "").replace(/ \(partner\)$/, ""); apiClicks.set(name, (apiClicks.get(name) ?? 0) + 1); }
  const apiTop = [...apiClicks].sort((a, b) => b[1] - a[1]).slice(0, 30);

  return (
    <>
      <h1 style={{ marginTop: 0 }}>Analytics</h1>
      <p className="co">Visits, views and clicks across the site. Your own browser isn&apos;t counted.</p>

      <Section title="CV and portfolio page" note={<>Everything on <a href="/cv-writing" target="_blank" rel="noopener">the CV and portfolio page</a>, counted from 30 December 2026. Someone who opens the page three times in one sitting is 1 visit and 3 page views.</>}>
        {events.error ? <LoadError /> : (
          <>
            <div className="figs" style={{ marginTop: 12 }}>
              <div><strong>{num(visits.shown)}</strong>visits<br />{num(visits.shown_7d)} in the last 7 days</div>
              <div><strong>{num(views.shown)}</strong>page views<br />{num(views.shown_7d)} in the last 7 days</div>
              <div><strong>{num(clicks)}</strong>button clicks<br />{num(clicks7)} in the last 7 days</div>
            </div>
            <PlaceTable rows={buttons} names={buttonNames} where="Button" />
          </>
        )}
      </Section>

      <Section title="WhatsApp Channel invites" note="How many people tapped to join your WhatsApp Channel, by where they saw the invite. Rows marked old are the popups, bar and cards that DataJara adverts replaced; their past numbers are kept.">
        {events.error ? <LoadError /> : <PlaceTable rows={channelRows} names={CHANNEL_PLACES} where="Where" />}
      </Section>

      <Section title="DataJara adverts" note="How many people saw and tapped the adverts for your sister site, datajara.com.ng, by where they saw them. Cards count taps only, so they have no click rate.">
        {events.error ? <LoadError /> : <PlaceTable rows={dataRows} names={DATA_PLACES} where="Where" />}
      </Section>

      <Section title="Where applicants come from" note={<>The site or link each visitor arrived from. A later direct visit keeps their earlier source. &ldquo;Before tracking&rdquo; is everything recorded before source tracking began.</>}>
        {bySource.error ? <LoadError /> : sources.length ? (
          <table className="table stack">
            <thead><tr><th>Source</th><th>Data submissions (Apply clicks)</th><th>Email applications</th></tr></thead>
            <tbody>{sources.map((r) => {
              const name = !r.source ? "Before tracking" : r.source === "x" ? "X (Twitter)" : r.source[0].toUpperCase() + r.source.slice(1);
              return <tr key={r.source ?? ""}><td data-l="Source">{name}</td><td data-l="Data submissions">{num(r.clicks)}</td><td data-l="Email applications">{num(r.applications)}</td></tr>;
            })}</tbody>
          </table>
        ) : <p className="co">No applications yet.</p>}
      </Section>

      <Section title="Most viewed articles" note={<>The top 20. Views for every article are in <Link href="/admin/posts">Blog, past questions &amp; scholarships</Link>.</>}>
        {articles.error ? <LoadError /> : articles.data?.length ? (
          <table className="table stack">
            <thead><tr><th>Article</th><th>Views</th></tr></thead>
            <tbody>{articles.data.map((p) => <tr key={p.id}><td data-l="Article"><a href={`/blog/${p.slug}`} target="_blank" rel="noopener">{p.title}</a></td><td data-l="Views">{num(p.views)}</td></tr>)}</tbody>
          </table>
        ) : <p className="co">No views yet.</p>}
      </Section>

      <Section title={`API data submissions (${num(api.data?.length ?? 0)})`} note={<>Clicks on jobs from Jooble, Careerjet, JSearch and Active Jobs DB. People apply on the job site itself. See who in <Link href="/admin/talent">Applicants list</Link>.</>}>
        {api.error ? <LoadError /> : apiTop.length ? (
          <table className="table stack">
            <thead><tr><th>API job</th><th>Data submissions</th></tr></thead>
            <tbody>{apiTop.map(([name, n]) => <tr key={name}><td data-l="API job">{name}</td><td data-l="Data submissions">{num(n)}</td></tr>)}</tbody>
          </table>
        ) : <p className="co">No clicks on API jobs yet.</p>}
      </Section>

      <Section title="Old CV revamp offer taps" note="Taps on the ₦1,000 CV revamp offers before WhatsApp Channel invites replaced them. Kept for your records.">
        {events.error ? <LoadError /> : <PlaceTable rows={oldRows} names={CV_PLACES} where="Where" />}
      </Section>
    </>
  );
}

function Section({ title, note, children }: { title: string; note: React.ReactNode; children: React.ReactNode }) {
  return (
    <section style={{ margin: "28px 0" }}>
      <h2 style={{ fontSize: 20, marginBottom: 4 }}>{title}</h2>
      <p className="co" style={{ marginTop: 0 }}>{note}</p>
      {children}
    </section>
  );
}

const LoadError = () => <p className="err">Couldn&apos;t load these numbers. Refresh the page to try again.</p>;

/** Times seen and clicked, one row per button or placement. */
function PlaceTable({ rows, names, where }: { rows: Row[]; names: Record<string, string>; where: string }) {
  if (!rows.length) return <p className="co">Nothing yet.</p>;
  return (
    <table className="table stack">
      <thead><tr><th>{where}</th><th>Clicks, last 7 days</th><th>Clicks, all time</th><th>Seen, last 7 days</th><th>Seen, all time</th><th>Click rate</th></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.place}>
          <td data-l={where}>{names[r.place] ?? r.place}</td>
          <td data-l="Clicks, last 7 days">{num(r.taps_7d)}</td>
          <td data-l="Clicks, all time">{num(r.taps)}</td>
          <td data-l="Seen, last 7 days">{r.shown ? num(r.shown_7d) : "–"}</td>
          <td data-l="Seen, all time">{r.shown ? num(r.shown) : "–"}</td>
          <td data-l="Click rate">{rate(r.taps, r.shown)}</td>
        </tr>
      ))}</tbody>
    </table>
  );
}
