import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmButton from "@/components/ConfirmButton";
import { requireAdmin } from "@/lib/admin";
import { isWritten, postShareSummary, type Post } from "@/lib/posts";
import { SITE_URL } from "@/lib/jobPosting";
import AdminShare from "../../AdminShare";
import { deletePost } from "../../actions";
import PostForm from "../PostForm";
import PastQuestionForm from "../PastQuestionForm";

export default async function EditPost({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const post = data as Post;
  const saved = (await searchParams).saved;
  const share = postShareSummary(post);
  const shareProps = { url: `${SITE_URL}/blog/${post.slug}`, title: post.title, summary: share.long, short: share.short, kind: "article" as const };
  return (
    <div style={{ maxWidth: 860 }}>
      <Link prefetch={false} className="back" href="/admin/posts">← All posts</Link>
      <h1>Edit post</h1>
      {saved && !post.published && <div className="ok" style={{ marginBottom: 14 }}>Draft saved.</div>}
      {post.published && (
        <div className={saved ? "ok" : ""} style={{ marginBottom: 14, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <span>{saved ? "Published. Share it now: " : ""}<Link prefetch={false} href={`/blog/${post.slug}`} target="_blank">View it on the site ↗</Link></span>
          <AdminShare {...shareProps} startOpen={Boolean(saved)} />
        </div>
      )}
      {isWritten(post.category) ? <PostForm post={post} /> : <PastQuestionForm post={post} />}
      <form action={deletePost} style={{ marginTop: 28 }}>
        <input type="hidden" name="id" value={post.id} />
        <ConfirmButton message="Delete this post for good? This can't be undone.">Delete post</ConfirmButton>
      </form>
    </div>
  );
}
