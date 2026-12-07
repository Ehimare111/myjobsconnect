import { requireAdmin } from "@/lib/admin";
import { jobApplicants } from "@/lib/jobApplicants";

// Excel treats cells starting with = + - @ as formulas, so those are prefixed with a quote.
const cell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

/** CSV of the people who left their details when clicking Apply on this job. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return new Response("Not found", { status: 404 });
  const { data: job } = await supabase.from("jobs").select("title, company").eq("id", id).maybeSingle();
  const people = await jobApplicants(supabase, id);
  const csv = [["Name", "Email", "Phone", "Profession", "State of residence", "First clicked Apply", "Last clicked Apply", "Times"],
    ...people.map((p) => [p.name, p.email, p.phone, p.profession, p.state, p.first, p.last, p.times])]
    .map((r) => r.map(cell).join(",")).join("\r\n");
  const slug = `${job?.title ?? "job"}-${job?.company ?? ""}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="applicants-${slug}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
