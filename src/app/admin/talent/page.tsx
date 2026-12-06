import { requireAdmin } from "@/lib/admin";

type Apply = { job: string | null; created_at: string };
type Row = { id: number; name: string; email: string; phone: string; profession: string; last_job: string | null; clicks: number; updated_at: string; talent_applies?: Apply[] };
const COLS = "id, name, email, phone, profession, last_job, clicks, updated_at";

export default async function Talent() {
  const { supabase } = await requireAdmin();
  const list = (cols: string) => supabase.from("talent").select(cols).order("updated_at", { ascending: false }).order("created_at", { ascending: false, referencedTable: "talent_applies" }).limit(500);
  const [first, { count }] = await Promise.all([
    list(`${COLS}, talent_applies(job, created_at)`),
    supabase.from("talent").select("id", { count: "exact", head: true }),
  ]);
  // Before the history SQL (0014) is run, fall back to the list without history.
  const { data, error } = first.error ? await supabase.from("talent").select(COLS).order("updated_at", { ascending: false }).limit(500) : first;
  const rows = (data ?? []) as unknown as Row[];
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
      <p className="co">{count ?? 0} job seekers have left their details when clicking Apply, on your jobs and partner jobs. One row per person (by email), with every job they&apos;ve applied for; most recent first{(count ?? 0) > 500 ? ", showing the latest 500; the CSV has everyone" : ""}.</p>
      {error && <p className="err">Couldn&apos;t load the list. Has the applicants list SQL (0013) been run?</p>}
      {rows.length > 0 ? (
        <table className="table">
          <thead><tr><th>Last seen</th><th>Name</th><th>Email</th><th>Phone</th><th>Profession</th><th>Jobs applied for (newest first)</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{when(r.updated_at)}</td><td>{r.name}</td>
                <td><a href={`mailto:${r.email}`}>{r.email}</a></td>
                <td><a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{r.phone}</a></td>
                <td>{r.profession}</td>
                <td>
                  {r.talent_applies?.length ? (
                    <details>
                      <summary>{r.talent_applies.length} job{r.talent_applies.length === 1 ? "" : "s"}: {r.talent_applies[0].job}</summary>
                      <ol style={{ margin: "6px 0 0", paddingLeft: 18 }}>
                        {r.talent_applies.map((a, i) => <li key={i}>{a.job} <span className="co">({when(a.created_at)})</span></li>)}
                      </ol>
                    </details>
                  ) : <>{r.last_job} ({r.clicks})</>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : !error && <p>No one yet.</p>}
    </>
  );
}
