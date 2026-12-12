"use client";
import { useActionState, useRef, useState } from "react";
import type { FormState } from "@/components/JobForm";
import { createClient } from "@/lib/supabase/browser";
import { IMAGE_BUCKET, slugify, type Post } from "@/lib/posts";
import { savePost, scholarshipFromText } from "../actions";

export default function PostForm({ post, category = "blog" }: { post?: Post; category?: "blog" | "scholarship" }) {
  const [state, run, pending] = useActionState<FormState, FormData>(savePost, {});
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!post);
  const shownSlug = slugTouched ? slug : slugify(title);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const picRef = useRef<HTMLInputElement>(null);
  const [pic, setPic] = useState<{ busy?: boolean; error?: string }>({});
  const [section, setSection] = useState<string>(post?.category ?? category);
  const pasteRef = useRef<HTMLTextAreaElement>(null);
  const excerptRef = useRef<HTMLTextAreaElement>(null);
  const [sort, setSort] = useState<{ busy?: boolean; error?: string; ok?: string }>({});

  // Sorts pasted scholarship text into the title, summary and write-up sections.
  async function sortScholarship() {
    const text = pasteRef.current?.value ?? "";
    setSort({ busy: true });
    const res = await scholarshipFromText(text);
    if (res.error || !res.body) return setSort({ error: res.error ?? "Couldn't sort the text. Please try again." });
    if (res.title) { setTitle(res.title); setSlugTouched(false); }
    if (excerptRef.current) excerptRef.current.value = res.excerpt ?? "";
    if (bodyRef.current) bodyRef.current.value = res.body;
    setSort({ ok: "Done. Check every detail against the official website, then save or publish." });
  }

  // Uploads a picture to storage and puts a line for it in the write-up where the cursor is.
  async function addPicture(file: File | undefined) {
    if (picRef.current) picRef.current.value = "";
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return setPic({ error: "Please choose a JPG, PNG, WebP or GIF picture." });
    if (file.size > 5 * 1024 * 1024) return setPic({ error: "That picture is over 5 MB. Please use a smaller one." });
    setPic({ busy: true });
    const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
    const path = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
    const storage = createClient().storage.from(IMAGE_BUCKET);
    const up = await storage.upload(path, file, { contentType: file.type });
    if (up.error) return setPic({ error: `Upload failed: ${up.error.message}` });
    const url = storage.getPublicUrl(path).data.publicUrl;
    const caption = file.name.replace(/\.[^.]+$/, "").replace(/[\[\]()_-]+/g, " ").trim();
    const box = bodyRef.current;
    if (box) {
      box.focus();
      box.setRangeText(`\n\n![${caption}](${url})\n\n`, box.selectionStart, box.selectionEnd, "end");
    }
    setPic({});
  }

  return (
    <form action={run}>
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="grid2">
        <div className="fld full"><label htmlFor="title">Title *</label>
          <input id="title" name="title" required maxLength={140} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. 20 GTBank graduate trainee aptitude test questions" />
        </div>
        <div className="fld"><label htmlFor="category">Section *</label>
          <select id="category" name="category" value={section} onChange={(e) => setSection(e.target.value)}>
            <option value="blog">Blog</option>
            <option value="scholarship">Scholarships</option>
          </select>
        </div>
        <div className="fld"><label htmlFor="slug">Web address</label>
          <input id="slug" name="slug" maxLength={90} value={shownSlug} onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }} />
          <small className="co">myjobsconnect.co/blog/{slugify(shownSlug) || "…"}</small>
        </div>
        {section === "scholarship" && (
          <div className="fld full"><label htmlFor="paste">Paste the scholarship details</label>
            <textarea ref={pasteRef} id="paste" style={{ minHeight: 160 }} placeholder="Paste the whole scholarship announcement here (from the official website, an email or WhatsApp), then click Sort into sections." />
            <div className="acts" style={{ marginTop: 8 }}>
              <button type="button" className="btn blue small" onClick={sortScholarship} disabled={sort.busy}>{sort.busy ? "Sorting…" : "✨ Sort into sections"}</button>
            </div>
            <small className="co">Fills in the title, summary and write-up below with headings: what it covers, who can apply, documents, how to apply, closing date and the official link. Nothing is saved until you click save.</small>
            {sort.error && <p className="err" role="alert">{sort.error}</p>}
            {sort.ok && <p className="ok" role="status">{sort.ok}</p>}
          </div>
        )}
        <div className="fld full"><label htmlFor="excerpt">Summary for Google (optional)</label>
          <textarea ref={excerptRef} id="excerpt" name="excerpt" maxLength={300} style={{ minHeight: 70 }} defaultValue={post?.excerpt} placeholder="One or two sentences. Shown under the title in Google search results." />
        </div>
        <div className="fld full"><label htmlFor="body">Write-up *</label>
          <textarea ref={bodyRef} id="body" name="body" maxLength={100000} style={{ minHeight: 420, fontFamily: "inherit" }} defaultValue={post?.body} />
          <small className="co">Leave a blank line between paragraphs. Start a line with <code>## </code> for a heading, <code>- </code> for a bullet or <code>1. </code> for a numbered list. Use <code>**bold**</code> and <code>[link text](https://...)</code>.</small>
          <div className="acts" style={{ marginTop: 8 }}>
            <input ref={picRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(e) => addPicture(e.target.files?.[0])} />
            <button className="btn ghost" type="button" disabled={pic.busy} onClick={() => picRef.current?.click()}>{pic.busy ? "Uploading picture…" : "Add picture"}</button>
            <small className="co">Goes where your cursor is. The words in <code>![…]</code> show as the caption and help Google; edit them to describe the picture.</small>
          </div>
          {pic.error && <p className="err" role="alert">{pic.error}</p>}
        </div>
      </div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      {state.ok && <div className="ok" role="status">{state.ok}</div>}
      <div className="acts" style={{ marginTop: 12 }}>
        <button className="btn blue" type="submit" name="intent" value="publish" disabled={pending}>{pending ? "Saving…" : post?.published ? "Update live post" : "Publish"}</button>
        <button className="btn ghost" type="submit" name="intent" value="draft" disabled={pending}>{post?.published ? "Unpublish (back to draft)" : "Save draft"}</button>
      </div>
    </form>
  );
}
