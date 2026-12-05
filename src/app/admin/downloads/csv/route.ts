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
    const { data } = await supabase.from("downloads").select("created_at, name, email, phone, post_title").order("created_at", { ascending: false }).range(from, from + 999);
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  const csv = [["Date", "Name", "Email", "Phone", "PDF"], ...rows.map((r) => [r.created_at, r.name, r.email, r.phone, r.post_title])]
    .map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="myjobsconnect-downloads.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
