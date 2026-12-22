"use client";
import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import { PDF_BUCKET, type Post } from "@/lib/posts";
import { attachPdf, discardUnpublished, savePastQuestion } from "../actions";

const MAX_MB = 50;

/** Past questions are published as a PDF with a title: no write-up and no drafts. */
export default function PastQuestionForm({ post, defaultCategory = "graduate-trainee" }: { post?: Post; defaultCategory?: string }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ error?: string; ok?: string }>({});
  const [pending, start] = useTransition();
  const [step, setStep] = useState("");

  const submit = (form: FormData) => start(async () => {
    setMsg({});
    const title = String(form.get("title") ?? "");
    const category = String(form.get("category") ?? "");
    const excerpt = String(form.get("excerpt") ?? "");
    const file = fileRef.current?.files?.[0];
    if (!file && !post?.pdf_name) return setMsg({ error: "Please choose the PDF to publish." });
    if (file && file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return setMsg({ error: "Please choose a PDF file." });
    if (file && file.size > MAX_MB * 1024 * 1024) return setMsg({ error: `That file is over ${MAX_MB} MB. Please compress it first.` });

    setStep("Saving…");
    const saved = await savePastQuestion({ id: post?.id, title, category, excerpt, publish: !file });
    if (!saved.id) { setStep(""); return setMsg({ error: saved.error }); }
    const id = saved.id;

    if (file) {
      setStep("Uploading PDF…");
      const path = `${id}/${crypto.randomUUID()}.pdf`;
      const up = await createClient().storage.from(PDF_BUCKET).upload(path, file, { contentType: "application/pdf" });
      const attached = up.error ? { error: `Upload failed: ${up.error.message}` } : await attachPdf(id, path, file.name, file.size);
      if (attached.error) {
        if (!post) await discardUnpublished(id);
        setStep("");
        return setMsg({ error: attached.error });
      }
      setStep("Publishing…");
      const live = await savePastQuestion({ id, title, category, excerpt, publish: true });
      if (live.error) { setStep(""); return setMsg({ error: live.error }); }
    }
    setStep("");
    if (!post) return router.push(`/admin/posts/${id}?saved=1`);
    if (fileRef.current) fileRef.current.value = "";
    setMsg({ ok: "Saved. It's live on the site." });
    router.refresh();
  });

  return (
    <form action={submit}>
      <div className="grid2">
        <div className="fld full"><label htmlFor="title">Title *</label>
          <input id="title" name="title" required minLength={3} maxLength={140} defaultValue={post?.title} placeholder="e.g. GTBank graduate trainee aptitude test past questions 2026" />
        </div>
        <div className="fld"><label htmlFor="category">Section *</label>
          <select id="category" name="category" defaultValue={post?.category ?? defaultCategory}>
            <option value="graduate-trainee">Graduate trainee past questions</option>
            <option value="civil-service">Civil service past questions</option>
          </select>
        </div>
        <div className="fld"><label htmlFor="pdf">{post?.pdf_name ? "Replace PDF" : "PDF *"}</label>
          <input id="pdf" ref={fileRef} type="file" accept="application/pdf,.pdf" required={!post?.pdf_name} />
          <small className="co">{post?.pdf_name ? <>Current: <strong>{post.pdf_name}</strong>. Leave empty to keep it.</> : `Up to ${MAX_MB} MB.`}</small>
        </div>
        <div className="fld full"><label htmlFor="excerpt">Short description (optional)</label>
          <textarea id="excerpt" name="excerpt" maxLength={300} style={{ minHeight: 70 }} defaultValue={post?.excerpt} placeholder="One or two sentences on what's inside. Shown on the site and in Google." />
        </div>
      </div>
      {msg.error && <p className="err" role="alert">{msg.error}</p>}
      {msg.ok && <div className="ok" role="status">{msg.ok}</div>}
      <div className="acts" style={{ marginTop: 12 }}>
        <button className="btn blue" type="submit" disabled={pending}>{pending ? step || "Working…" : post ? "Save changes" : "Publish"}</button>
      </div>
      <p className="note">Visitors enter their name, email and phone to download. You&apos;ll find them in Admin → Downloads.</p>
    </form>
  );
}
