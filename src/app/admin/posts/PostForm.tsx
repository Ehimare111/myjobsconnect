"use client";
import { useActionState, useState } from "react";
import type { FormState } from "@/components/JobForm";
import { CATEGORIES, slugify, type Post } from "@/lib/posts";
import { savePost } from "../actions";

export default function PostForm({ post, defaultCategory = "blog" }: { post?: Post; defaultCategory?: string }) {
  const [state, run, pending] = useActionState<FormState, FormData>(savePost, {});
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!post);
  const shownSlug = slugTouched ? slug : slugify(title);

  return (
    <form action={run}>
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="grid2">
        <div className="fld full"><label htmlFor="title">Title *</label>
          <input id="title" name="title" required maxLength={140} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. 20 GTBank graduate trainee aptitude test questions" />
        </div>
        <div className="fld"><label htmlFor="category">Show it under *</label>
          <select id="category" name="category" defaultValue={post?.category ?? defaultCategory}>
            {Object.entries(CATEGORIES).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}
          </select>
        </div>
        <div className="fld"><label htmlFor="slug">Web address</label>
          <input id="slug" name="slug" maxLength={90} value={shownSlug} onChange={(e) => { setSlugTouched(true); setSlug(e.target.value); }} />
          <small className="co">myjobsconnect.co/blog/{slugify(shownSlug) || "…"}</small>
        </div>
        <div className="fld full"><label htmlFor="excerpt">Summary for Google (optional)</label>
          <textarea id="excerpt" name="excerpt" maxLength={300} style={{ minHeight: 70 }} defaultValue={post?.excerpt} placeholder="One or two sentences. Shown under the title in Google search results." />
        </div>
        <div className="fld full"><label htmlFor="body">Write-up *</label>
          <textarea id="body" name="body" maxLength={100000} style={{ minHeight: 420, fontFamily: "inherit" }} defaultValue={post?.body} />
          <small className="co">Leave a blank line between paragraphs. Start a line with <code>## </code> for a heading, <code>- </code> for a bullet or <code>1. </code> for a numbered list. Use <code>**bold**</code> and <code>[link text](https://...)</code>.</small>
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
