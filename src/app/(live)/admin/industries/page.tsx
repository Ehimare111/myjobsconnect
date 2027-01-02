import Link from "next/link";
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
  // Industries that were removed from the list but still have jobs, so those jobs stay findable.
  const removed = Object.keys(used).filter((n) => n && !names.includes(n)).sort();
  const jobsLink = (n: string) => `/admin?${new URLSearchParams({ industry: n })}`;

  return (
    <div style={{ maxWidth: 760 }}>
      <h1>Industries</h1>
      <p className="co">Click an industry or its job count to see its jobs. These appear in the search, the filters, the &ldquo;Browse by industry&rdquo; tiles and the job form. Removing one doesn&apos;t delete any jobs: jobs already in it keep it, but new jobs can&apos;t choose it.</p>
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
                    <td>{used[n] ? <Link prefetch={false} href={jobsLink(n)}>{n}</Link> : n}</td>
                    <td>{used[n] ? <Link prefetch={false} href={jobsLink(n)}>{used[n]}</Link> : 0}</td>
                    <td style={{ textAlign: "right" }}>
                      <form action={removeIndustry}>
                        <input type="hidden" name="name" value={n} />
                        <ConfirmButton message={`Remove "${n}" from the list of industries?`}>Remove</ConfirmButton>
                      </form>
                    </td>
                  </tr>
                ))}
                {removed.map((n) => (
                  <tr key={`removed-${n}`}>
                    <td><Link prefetch={false} href={jobsLink(n)}>{n}</Link> <span className="co">(removed from list)</span></td>
                    <td><Link prefetch={false} href={jobsLink(n)}>{used[n]}</Link></td>
                    <td></td>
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
