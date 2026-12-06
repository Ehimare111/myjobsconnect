import { requireAdmin } from "@/lib/admin";

type Row = { id: number; name: string; email: string; phone: string; profession: string; last_job: string | null; clicks: number; updated_at: string };

export default async function Talent() {
  const { supabase } = await requireAdmin();
  const [{ data, error }, { count }] = await Promise.all([
    supabase.from("talent").select("id, name, email, phone, profession, last_job, clicks, updated_at").order("updated_at", { ascending: false }).limit(500),
    supabase.from("talent").select("id", { count: "exact", head: true }),
  ]);
  const rows = (data ?? []) as Row[];
  const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: "Africa/Lagos", day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" });
  return (
    <>
      <div className="bar">
        <h1 style={{ margin: 0 }}>Applicants list</h1>
        {rows.length > 0 && (
          // A file download, not a page, so a plain link is right here.
          // eslint-disable-next-line @next/next/no-html-link-for-pages
          <a className="btn ghost small" href="/admin/talent/csv">Download as spreadsheet (CSV)</a>
        )}
      </div>
      <p className="co">{count ?? 0} job seekers have left their details when clicking Apply, on your jobs and partner jobs. One row per email, most recent first{(count ?? 0) > 500 ? ", showing the latest 500; the CSV has everyone" : ""}.</p>
      {error && <p className="err">Couldn&apos;t load the list. Has the applicants list SQL (0013) been run?</p>}
      {rows.length > 0 ? (
        <table className="table">
          <thead><tr><th>Last seen</th><th>Name</th><th>Email</th><th>Phone</th><th>Profession</th><th>Latest job clicked</th><th>Clicks</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{when(r.updated_at)}</td><td>{r.name}</td>
                <td><a href={`mailto:${r.email}`}>{r.email}</a></td>
                <td><a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{r.phone}</a></td>
                <td>{r.profession}</td><td>{r.last_job}</td><td>{r.clicks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : !error && <p>No one yet.</p>}
    </>
  );
}
