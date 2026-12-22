import { requireAdmin } from "@/lib/admin";

// Excel treats cells starting with = + - @ as formulas, so those are prefixed with a quote.
const cell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  const { supabase } = await requireAdmin();
  const rows: Record<string, unknown>[] = [];
  for (let from = 0; ; from += 1000) {
    const cols = "created_at, updated_at, name, email, phone, profession, first_job, last_job, clicks";
    const q = (c: string) => supabase.from("talent").select(c).order("updated_at", { ascending: false }).order("created_at", { ascending: false, referencedTable: "talent_applies" }).range(from, from + 999);
    // Before the state SQL (0016) is run, export without the state.
    const withState = await q(`${cols}, state, talent_applies(job, created_at)`);
    const withHistory = withState.error ? await q(`${cols}, talent_applies(job, created_at)`) : withState;
    const data: Record<string, unknown>[] | null = withHistory.error
      ? (await supabase.from("talent").select(cols).order("updated_at", { ascending: false }).range(from, from + 999)).data
      : (withHistory.data as unknown as Record<string, unknown>[] | null);
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  const jobs = (r: Record<string, unknown>) => {
    const list = r.talent_applies as { job: string | null }[] | undefined;
    return list?.length ? list.map((a) => a.job).filter(Boolean).join("; ") : [r.last_job, r.first_job].filter((v, i, a) => v && a.indexOf(v) === i).join("; ");
  };
  const csv = [["First seen", "Last seen", "Name", "Email", "Phone", "Profession", "State of residence", "Times applied", "Jobs applied for (newest first)"],
    ...rows.map((r) => [r.created_at, r.updated_at, r.name, r.email, r.phone, r.profession, r.state, (r.talent_applies as unknown[] | undefined)?.length ?? r.clicks, jobs(r)])]
    .map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="myjobsconnect-applicants.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
