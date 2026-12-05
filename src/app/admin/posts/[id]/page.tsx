import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmButton from "@/components/ConfirmButton";
import { requireAdmin } from "@/lib/admin";
import type { Post } from "@/lib/posts";
import { deletePost } from "../../actions";
import PostForm from "../PostForm";
import PdfUpload from "../PdfUpload";
import PastQuestionForm from "../PastQuestionForm";

export default async function EditPost({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const post = data as Post;
  const saved = (await searchParams).saved;
  return (
    <div style={{ maxWidth: 860 }}>
      <Link className="back" href="/admin/posts">← All posts</Link>
      <h1>Edit post</h1>
      {saved && <div className="ok" style={{ marginBottom: 14 }}>{post.published ? "Published." : "Draft saved."}</div>}
      {post.published && <p><Link href={`/blog/${post.slug}`} target="_blank">View it on the site ↗</Link></p>}
      {post.category === "blog" ? (
        <>
          <PostForm post={post} />
          <PdfUpload postId={post.id} pdfName={post.pdf_name} />
        </>
      ) : <PastQuestionForm post={post} />}
      <form action={deletePost} style={{ marginTop: 28 }}>
        <input type="hidden" name="id" value={post.id} />
        <ConfirmButton message="Delete this post for good? This can't be undone.">Delete post</ConfirmButton>
      </form>
    </div>
  );
}
