import Link from "next/link";
import Form from "next/form";
import { requireAdmin } from "@/lib/admin";
import { CATEGORIES, isWritten, postDate, postShareSummary, type Post } from "@/lib/posts";
import { SITE_URL } from "@/lib/jobPosting";
import AdminShare from "../AdminShare";

// Search filters: one section, or both kinds of past questions together.
const SECTIONS = {
  blog: { label: "Blog", cats: ["blog"] },
  scholarship: { label: "Scholarships", cats: ["scholarship"] },
  "past-questions": { label: "All past questions", cats: ["graduate-trainee", "civil-service"] },
  "graduate-trainee": { label: "Graduate trainee past questions", cats: ["graduate-trainee"] },
  "civil-service": { label: "Civil service past questions", cats: ["civil-service"] },
} as const;
type Section = keyof typeof SECTIONS;

export default async function AdminPosts({ searchParams }: PageProps<"/admin/posts">) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const q = (typeof sp.q === "string" ? sp.q : "").slice(0, 80);
  const section = typeof sp.section === "string" && sp.section in SECTIONS ? (sp.section as Section) : "";
  const status = typeof sp.status === "string" && ["live", "draft"].includes(sp.status) ? sp.status : "";

  let query = supabase.from("posts").select("*").order("updated_at", { ascending: false });
  const safeQ = q.replace(/[%_,().*\\]/g, " ").trim();
  if (safeQ) query = query.or(`title.ilike.%${safeQ}%,slug.ilike.%${safeQ}%,excerpt.ilike.%${safeQ}%,body.ilike.%${safeQ}%,pdf_name.ilike.%${safeQ}%`);
  if (section) query = query.in("category", [...SECTIONS[section].cats]);
  if (status) query = query.eq("published", status === "live");
  const { data, error } = await query;
  const posts = (data ?? []) as Post[];
  const filtered = Boolean(safeQ || section || status);
  return (
    <>
      <div className="bar"><h1 style={{ margin: 0 }}>Blog, past questions &amp; scholarships</h1><div className="acts"><Link prefetch={false} className="btn blue small" href="/admin/posts/past-questions">Upload past questions (PDF)</Link><Link prefetch={false} className="btn ghost small" href="/admin/posts/new">Write a blog post</Link><Link prefetch={false} className="btn ghost small" href="/admin/posts/new?section=scholarship">Add a scholarship</Link></div></div>
      {error && <p className="err">The posts table isn&apos;t set up yet. Run the SQL in supabase/migrations/0004_posts.sql.</p>}
      <Form prefetch={false} action="/admin/posts" className="toolbar">
        <input name="q" type="search" defaultValue={q} placeholder="Search blogs, past questions and scholarships" aria-label="Search posts" />
        <select name="section" defaultValue={section} aria-label="Section">
          <option value="">All sections</option>
          {Object.entries(SECTIONS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
        <select name="status" defaultValue={status} aria-label="Status">
          <option value="">Live and drafts</option><option value="live">Live</option><option value="draft">Draft</option>
        </select>
        <button className="btn blue" type="submit">Search</button>
        {filtered && <Link prefetch={false} className="btn ghost" href="/admin/posts">Clear</Link>}
      </Form>
      {!error && <p className="co">{posts.length} {posts.length === 1 ? "result" : "results"}{filtered ? " found" : ""}</p>}
      <div className="scroll">
        <table className="table stack">
          <thead><tr><th>Title</th><th>Section</th><th>Status</th><th>PDF</th><th>Views</th><th>Date</th></tr></thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td data-l="Title"><Link prefetch={false} href={`/admin/posts/${p.id}`}><strong>{p.title}</strong></Link><div className="co">/blog/{p.slug}</div>{p.published && <div className="acts" style={{ marginTop: 6 }}><AdminShare url={`${SITE_URL}/blog/${p.slug}`} title={p.title} summary={postShareSummary(p).long} short={postShareSummary(p).short} kind="article" /></div>}</td>
                <td data-l="Section">{CATEGORIES[p.category].label}</td>
                <td data-l="Status"><span className={`status ${p.published ? "live" : ""}`}>{p.published ? "Live" : "Draft"}</span></td>
                <td data-l="PDF">{isWritten(p.category) ? "—" : p.pdf_name ? <span title={p.pdf_name}>Attached</span> : <Link prefetch={false} href={`/admin/posts/${p.id}`}>Add PDF</Link>}</td>
                <td data-l="Views">{p.published ? (p.views ?? 0).toLocaleString("en-NG") : "—"}</td>
                <td data-l="Date" style={{ whiteSpace: "nowrap" }}>{postDate(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!posts.length && !error && filtered && <div className="empty">Nothing matches your search. <Link prefetch={false} href="/admin/posts">Show everything</Link>.</div>}
      {!posts.length && !error && !filtered && <div className="empty">No posts yet. <Link prefetch={false} href="/admin/posts/new">Write your first one</Link>.</div>}
    </>
  );
}
