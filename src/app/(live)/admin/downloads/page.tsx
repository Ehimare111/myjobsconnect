import { requireAdmin } from "@/lib/admin";

type Row = { id: number; post_title: string | null; name: string; email: string; phone: string; created_at: string };

export default async function Downloads() {
  const { supabase } = await requireAdmin();
  const [{ data, error }, { count }] = await Promise.all([
    supabase.from("downloads").select("id, post_title, name, email, phone, created_at").order("created_at", { ascending: false }).limit(500),
    supabase.from("downloads").select("id", { count: "exact", head: true }),
  ]);
  const rows = (data ?? []) as Row[];
  const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: "Africa/Lagos", day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" });
  return (
    <>
      <div className="bar">
        <h1 style={{ margin: 0 }}>PDF downloads</h1>
        {rows.length > 0 && (
          // A file download, not a page, so a plain link is right here.
          // eslint-disable-next-line @next/next/no-html-link-for-pages
          <a className="btn ghost small" href="/admin/downloads/csv">Download as spreadsheet (CSV)</a>
        )}
      </div>
      <p className="co">{count ?? 0} people have left their details to download a PDF. Newest first{(count ?? 0) > 500 ? ", showing the latest 500; the CSV has everyone" : ""}.</p>
      {error && <p className="err">Couldn&apos;t load downloads. Has the PDF setup SQL been run?</p>}
      {rows.length > 0 ? (
        <table className="table">
          <thead><tr><th>When</th><th>Name</th><th>Email</th><th>Phone</th><th>PDF from</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{when(r.created_at)}</td><td>{r.name}</td>
                <td><a href={`mailto:${r.email}`}>{r.email}</a></td>
                <td><a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>{r.phone}</a></td>
                <td>{r.post_title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : !error && <p>No downloads yet.</p>}
    </>
  );
}
