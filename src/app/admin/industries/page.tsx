import ConfirmButton from "@/components/ConfirmButton";
import { requireAdmin } from "@/lib/admin";
import { removeIndustry } from "../actions";
import AddIndustry from "./AddIndustry";

export default async function AdminIndustries() {
  const { supabase } = await requireAdmin();
  const [{ data, error }, { data: jobs }] = await Promise.all([
    supabase.from("industries").select("name").order("sort").order("name"),
    supabase.from("jobs").select("industry"),
  ]);
  const used: Record<string, number> = {};
  for (const j of jobs ?? []) used[j.industry] = (used[j.industry] || 0) + 1;
  const names = (data ?? []).map((r) => r.name as string);

  return (
    <div style={{ maxWidth: 760 }}>
      <h1>Industries</h1>
      <p className="co">These appear in the search, the filters, the &ldquo;Browse by industry&rdquo; tiles and the job form. Removing one doesn&apos;t delete any jobs: jobs already in it keep it, but new jobs can&apos;t choose it.</p>
      {error ? (
        <p className="err">The industries table isn&apos;t set up yet. Run the SQL in supabase/migrations/0005_industries.sql.</p>
      ) : (
        <>
          <AddIndustry />
          <div className="scroll">
            <table className="table">
              <thead><tr><th>Industry</th><th>Jobs</th><th></th></tr></thead>
              <tbody>
                {names.map((n) => (
                  <tr key={n}>
                    <td>{n}</td>
                    <td>{used[n] || 0}</td>
                    <td style={{ textAlign: "right" }}>
                      <form action={removeIndustry}>
                        <input type="hidden" name="name" value={n} />
                        <ConfirmButton message={`Remove "${n}" from the list of industries?`}>Remove</ConfirmButton>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
