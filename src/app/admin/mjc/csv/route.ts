import { requireAdmin } from "@/lib/admin";
import { mjcList } from "@/lib/mjcList";

// Excel treats cells starting with = + - @ as formulas, so those are prefixed with a quote.
const cell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  const { supabase } = await requireAdmin();
  const { people } = await mjcList(supabase);
  const csv = [["Name", "Phone", "Email", "Profession", "State of residence", "First applied", "Last applied", "MJC jobs applied for"],
    ...people.map((p) => [p.name, p.phone, p.email, p.profession, p.state, p.first, p.last, p.jobs.map((j) => j.title).join("; ")])]
    .map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="mjc-recruitment-list.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
