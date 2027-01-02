"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/browser";
import { PDF_BUCKET } from "@/lib/posts";
import { attachPdf, discardUnpublished, savePastQuestion } from "../actions";

const MAX_MB = 50;
type Row = { file: File; title: string; status: "ready" | "working" | "done" | "error"; note?: string; id?: string };

/** "GTB_aptitude-test 2024 (1).pdf" → "GTB aptitude test 2024 past questions" */
function titleFrom(name: string) {
  let t = name.replace(/\.pdf$/i, "").replace(/\(\d+\)$/, "").replace(/[_\-.]+/g, " ").replace(/\s+/g, " ").trim();
  if (t && !/past question/i.test(t)) t += " past questions";
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** Upload many past-question PDFs at once: each file becomes its own live post, titled from its file name. */
export default function BulkPastQuestions({ defaultCategory = "graduate-trainee" }: { defaultCategory?: string }) {
  const [category, setCategory] = useState(defaultCategory);
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);
  const pickRef = useRef<HTMLInputElement>(null);
  const set = (i: number, patch: Partial<Row>) => setRows((r) => r.map((row, j) => (j === i ? { ...row, ...patch } : row)));

  function pick(files: FileList | null) {
    const list = Array.from(files ?? []).filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    setRows((r) => [...r, ...list.map((file): Row => (file.size > MAX_MB * 1024 * 1024
      ? { file, title: titleFrom(file.name), status: "error", note: `Over ${MAX_MB} MB, compress it first` }
      : { file, title: titleFrom(file.name), status: "ready" }))]);
    if (pickRef.current) pickRef.current.value = "";
  }

  async function publishAll() {
    setBusy(true);
    const storage = createClient().storage.from(PDF_BUCKET);
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (row.status !== "ready") continue;
      if (row.title.trim().length < 3) { set(i, { status: "error", note: "Add a title" }); continue; }
      set(i, { status: "working", note: "Uploading…" });
      const saved = await savePastQuestion({ title: row.title, category, excerpt: "", publish: false });
      if (!saved.id) { set(i, { status: "error", note: saved.error ?? "Couldn't save" }); continue; }
      const path = `${saved.id}/${crypto.randomUUID()}.pdf`;
      const up = await storage.upload(path, row.file, { contentType: "application/pdf" });
      const attached = up.error ? { error: `Upload failed: ${up.error.message}` } : await attachPdf(saved.id, path, row.file.name, row.file.size);
      if (attached.error) { await discardUnpublished(saved.id); set(i, { status: "error", note: attached.error }); continue; }
      const live = await savePastQuestion({ id: saved.id, title: row.title, category, excerpt: "", publish: true });
      set(i, live.error ? { status: "error", note: live.error, id: saved.id } : { status: "done", note: "Live", id: saved.id });
    }
    setBusy(false);
  }

  const ready = rows.filter((r) => r.status === "ready").length;
  const done = rows.filter((r) => r.status === "done").length;

  return (
    <div>
      <div className="grid2">
        <div className="fld"><label htmlFor="bulk-cat">Section for all these files *</label>
          <select id="bulk-cat" value={category} onChange={(e) => setCategory(e.target.value)} disabled={busy}>
            <option value="graduate-trainee">Graduate trainee past questions</option>
            <option value="civil-service">Civil service past questions</option>
          </select>
        </div>
        <div className="fld"><label htmlFor="bulk-pdf">PDF files *</label>
          <input id="bulk-pdf" ref={pickRef} type="file" accept="application/pdf,.pdf" multiple disabled={busy} onChange={(e) => pick(e.target.files)} />
          <small className="co">Select as many as you like (hold Ctrl or Shift, or tap several on a phone). Up to {MAX_MB} MB each.</small>
        </div>
      </div>
      {rows.length > 0 && (
        <>
          <p className="co" style={{ marginTop: 14 }}>Titles are made from the file names. Fix any that read badly, then publish.</p>
          <table className="table stack">
            <thead><tr><th>Title</th><th>File</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={`${r.file.name}-${i}`}>
                  <td data-l="Title"><input value={r.title} maxLength={140} disabled={r.status !== "ready" || busy} onChange={(e) => set(i, { title: e.target.value })} style={{ width: "100%" }} /></td>
                  <td data-l="File" className="co">{r.file.name} · {(r.file.size / 1024 / 1024).toFixed(1)} MB</td>
                  <td data-l="Status">
                    {r.status === "done" && r.id ? <Link prefetch={false} href={`/admin/posts/${r.id}`}>✓ Live</Link>
                      : r.status === "error" ? <span className="err" style={{ margin: 0 }}>{r.note}</span>
                      : r.status === "working" ? r.note : "Ready"}
                  </td>
                  <td>{r.status === "ready" && !busy && <button type="button" className="btn ghost small" onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>Remove</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="acts" style={{ marginTop: 12 }}>
            <button type="button" className="btn blue" disabled={busy || !ready} onClick={publishAll}>{busy ? `Uploading ${done + 1} of ${rows.length}…` : `Publish ${ready} file${ready === 1 ? "" : "s"}`}</button>
            {done > 0 && !busy && <span className="ok" style={{ margin: 0 }}>{done} published. They&apos;re live on the site.</span>}
          </div>
          <p className="note">Keep this page open until every row shows ✓ Live.</p>
        </>
      )}
    </div>
  );
}
