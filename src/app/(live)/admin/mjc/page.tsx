import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { MJC_INDUSTRIES } from "@/lib/mjc";
import { mjcList } from "@/lib/mjcList";
import { whatsappNumber } from "@/lib/jobs";

export default async function MjcList() {
  const { supabase } = await requireAdmin();
  const { people, jobCount } = await mjcList(supabase);
  const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: "Africa/Lagos", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  return (
    <>
      <div className="bar">
        <h1 style={{ margin: 0 }}>MJC recruitment list</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a file download, not a page */}
        {people.length > 0 && <a className="btn blue small" href="/admin/mjc/csv">Download CSV</a>}
      </div>
      <p className="co">
        Applicants for jobs in <strong>{MJC_INDUSTRIES.join(" and ")}</strong> located in <strong>Edo, Lagos or Abuja</strong> or <strong>remote</strong> ({jobCount} job{jobCount === 1 ? "" : "s"} so far).
        One row per person, most recent first. These applicants see the VIP job placement offer when they apply.
        Everyone here is also in the general <Link prefetch={false} href="/admin/talent">Applicants list</Link>.
      </p>
      {people.length ? (
        <div className="scroll">
          <table className="table stack">
            <thead><tr><th>Last applied</th><th>Name</th><th>Phone</th><th>Email</th><th>Profession</th><th>State of residence</th><th>MJC jobs applied for</th></tr></thead>
            <tbody>
              {people.map((p) => (
                <tr key={p.email}>
                  <td data-l="Last applied" style={{ whiteSpace: "nowrap" }}>{when(p.last)}</td>
                  <td data-l="Name"><strong>{p.name}</strong></td>
                  <td data-l="Phone"><a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`}>{p.phone}</a> · <a href={`https://wa.me/${whatsappNumber(p.phone)}`} target="_blank" rel="noopener">WhatsApp</a></td>
                  <td data-l="Email"><a href={`mailto:${p.email}`}>{p.email}</a></td>
                  <td data-l="Profession">{p.profession}</td>
                  <td data-l="State of residence">{p.state || "–"}</td>
                  <td data-l="MJC jobs">{p.jobs.map((j) => <div key={j.id}><Link prefetch={false} href={`/admin/jobs/${j.id}`}>{j.title}</Link></div>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="co">No one yet. People appear here as soon as they apply for a Transport or Sales &amp; Marketing job in Edo, Lagos or Abuja, or a remote one.</p>}
    </>
  );
}
