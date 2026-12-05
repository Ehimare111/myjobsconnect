import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import PostForm from "../PostForm";

export default async function NewPost() {
  await requireAdmin();
  return (
    <div style={{ maxWidth: 860 }}>
      <Link className="back" href="/admin/posts">← All posts</Link>
      <h1>Write a blog post</h1>
      <p className="co">Past questions are uploaded as PDFs instead: <Link href="/admin/posts/past-questions">Upload past questions</Link>.</p>
      <PostForm />
    </div>
  );
}
