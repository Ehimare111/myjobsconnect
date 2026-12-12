import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { CATEGORIES, isWritten, postDate, postShareSummary, type Post } from "@/lib/posts";
import { SITE_URL } from "@/lib/jobPosting";
import AdminShare from "../AdminShare";

export default async function AdminPosts() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("posts").select("*").order("updated_at", { ascending: false });
  const posts = (data ?? []) as Post[];
  return (
    <>
      <div className="bar"><h1 style={{ margin: 0 }}>Blog, past questions &amp; scholarships</h1><div className="acts"><Link className="btn blue small" href="/admin/posts/past-questions">Upload past questions (PDF)</Link><Link className="btn ghost small" href="/admin/posts/new">Write a blog post</Link><Link className="btn ghost small" href="/admin/posts/new?section=scholarship">Add a scholarship</Link></div></div>
      {error && <p className="err">The posts table isn&apos;t set up yet. Run the SQL in supabase/migrations/0004_posts.sql.</p>}
      <div className="scroll">
        <table className="table stack">
          <thead><tr><th>Title</th><th>Section</th><th>Status</th><th>PDF</th><th>Views</th><th>Date</th></tr></thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td data-l="Title"><Link href={`/admin/posts/${p.id}`}><strong>{p.title}</strong></Link><div className="co">/blog/{p.slug}</div>{p.published && <div className="acts" style={{ marginTop: 6 }}><AdminShare url={`${SITE_URL}/blog/${p.slug}`} title={p.title} summary={postShareSummary(p).long} short={postShareSummary(p).short} kind="article" /></div>}</td>
                <td data-l="Section">{CATEGORIES[p.category].label}</td>
                <td data-l="Status"><span className={`status ${p.published ? "live" : ""}`}>{p.published ? "Live" : "Draft"}</span></td>
                <td data-l="PDF">{isWritten(p.category) ? "—" : p.pdf_name ? <span title={p.pdf_name}>Attached</span> : <Link href={`/admin/posts/${p.id}`}>Add PDF</Link>}</td>
                <td data-l="Views">{p.published ? (p.views ?? 0).toLocaleString("en-NG") : "—"}</td>
                <td data-l="Date" style={{ whiteSpace: "nowrap" }}>{postDate(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!posts.length && !error && <div className="empty">No posts yet. <Link href="/admin/posts/new">Write your first one</Link>.</div>}
    </>
  );
}
