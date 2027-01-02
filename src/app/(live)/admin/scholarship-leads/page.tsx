import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { scholarshipLeads } from "@/lib/scholarshipLeads";

export const dynamic = "force-dynamic";

const when = (d: string | null) => (d ? new Date(d).toLocaleDateString("en-NG", { day: "numeric", month: "short", timeZone: "Africa/Lagos" }) : "");

export default async function ScholarshipLeads() {
  await requireAdmin();
  const { leads, failed } = await scholarshipLeads();
  return (
    <>
      <div className="bar"><h1 style={{ margin: 0 }}>Scholarship leads</h1><Link prefetch={false} className="btn blue small" href="/admin/posts/new?section=scholarship">Add a scholarship</Link></div>
      <p className="co">The newest scholarships from scholarship news sites, with ones for Nigerians first. Updated every hour. Open a lead, follow it to the <strong>official website</strong>, copy the official details, then click <strong>Add a scholarship</strong> and paste them into &ldquo;Sort into sections&rdquo;. Don&apos;t copy these sites&apos; own write-ups.</p>
      {failed.length > 0 && <p className="err">Couldn&apos;t load: {failed.join(", ")}. Try again later.</p>}
        <table className="table stack">
          <thead><tr><th>Scholarship</th><th>For</th><th>Source</th><th>Posted</th></tr></thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.link}>
                <td data-l="Scholarship"><a href={l.link} target="_blank" rel="noopener noreferrer"><strong>{l.title}</strong></a></td>
                <td data-l="For">{l.otherCountry ? <span className="co">Another country</span> : l.nigeria ? <span className="tag schol">Nigerians</span> : <span className="tag">Africans / international</span>}</td>
                <td data-l="Source">{l.source}</td>
                <td data-l="Posted">{when(l.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      {!leads.length && !failed.length && <div className="empty">No leads right now.</div>}
    </>
  );
}
