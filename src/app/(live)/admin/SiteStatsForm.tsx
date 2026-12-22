import { saveSiteStats } from "./actions";

type Stats = { open_jobs: number; employers: number; added_today: number; published: boolean; updated_at: string } | null;
type Actual = { open_jobs: number; employers: number; added_today: number };

const FIELDS = [
  ["open_jobs", "Open jobs"],
  ["employers", "Employers"],
  ["added_today", "Added in the last day"],
] as const;

export default function SiteStatsForm({ stats, actual }: { stats: Stats; actual: Actual }) {
  if (!stats) {
    return <div className="statsbox"><h2>Homepage numbers</h2><p className="err">The homepage numbers table isn&apos;t set up yet. Run the SQL in supabase/migrations/0003_site_stats.sql.</p></div>;
  }
  return (
    <form action={saveSiteStats} className="statsbox">
      <h2>Homepage numbers</h2>
      <p className="co">
        These show under the search bar on the home page only after you publish them.{" "}
        <span className={`status ${stats.published ? "live" : ""}`}>{stats.published ? "Showing on site" : "Hidden from site"}</span>
      </p>
      <div className="grid3">
        {FIELDS.map(([name, label]) => (
          <label key={name}>
            <span>{label}</span>
            <input type="number" name={name} min={0} max={10000000} step={1} defaultValue={stats[name]} required />
            <small className="co">Actual on site: {actual[name]}</small>
          </label>
        ))}
      </div>
      <div className="acts">
        <button className="btn blue" type="submit" name="intent" value="publish">{stats.published ? "Update on site" : "Publish to site"}</button>
        {stats.published && <button className="btn ghost" type="submit" name="intent" value="hide">Hide from site</button>}
        {!stats.published && <button className="btn ghost" type="submit" name="intent" value="hide">Save without publishing</button>}
      </div>
    </form>
  );
}
