"use client";
import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import { PDF_BUCKET } from "@/lib/posts";
import { attachPdf, removePdf } from "../actions";

const MAX_MB = 50;

export default function PdfUpload({ postId, pdfName }: { postId: string; pdfName?: string | null }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ error?: string; ok?: string }>({});
  const [pending, start] = useTransition();

  const upload = (file: File) => start(async () => {
    setMsg({});
    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return setMsg({ error: "Please choose a PDF file." });
    if (file.size > MAX_MB * 1024 * 1024) return setMsg({ error: `That file is over ${MAX_MB} MB. Please compress it first.` });
    const path = `${postId}/${crypto.randomUUID()}.pdf`;
    const { error } = await createClient().storage.from(PDF_BUCKET).upload(path, file, { contentType: "application/pdf" });
    if (error) return setMsg({ error: `Upload failed: ${error.message}` });
    const res = await attachPdf(postId, path, file.name, file.size);
    if (res.error) return setMsg({ error: res.error });
    setMsg({ ok: "PDF attached. Visitors can download it after leaving their details." });
    if (input.current) input.current.value = "";
    router.refresh();
  });

  const remove = () => start(async () => {
    setMsg({});
    await removePdf(postId);
    setMsg({ ok: "PDF removed." });
    router.refresh();
  });

  return (
    <section className="pdfbox" id="pdf">
      <h2>PDF download</h2>
      {pdfName
        ? <p>Attached: <strong>{pdfName}</strong></p>
        : <p className="co">Attach a PDF (up to {MAX_MB} MB). Visitors give their name, email and phone to download it.</p>}
      <div className="acts">
        <label className="btn ghost" style={{ cursor: pending ? "wait" : "pointer" }}>
          {pending ? "Working…" : pdfName ? "Replace PDF" : "Attach PDF"}
          <input ref={input} type="file" accept="application/pdf,.pdf" hidden disabled={pending} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </label>
        {pdfName && <button type="button" className="btn ghost" onClick={remove} disabled={pending}>Remove PDF</button>}
      </div>
      {msg.error && <p className="err" role="alert">{msg.error}</p>}
      {msg.ok && <div className="ok" role="status">{msg.ok}</div>}
    </section>
  );
}
