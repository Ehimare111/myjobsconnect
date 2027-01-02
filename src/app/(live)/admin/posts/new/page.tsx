import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import PostForm from "../PostForm";

export default async function NewPost({ searchParams }: { searchParams: Promise<{ section?: string }> }) {
  await requireAdmin();
  const scholarship = (await searchParams).section === "scholarship";
  return (
    <div style={{ maxWidth: 860 }}>
      <Link prefetch={false} className="back" href="/admin/posts">← All posts</Link>
      <h1>{scholarship ? "Add a scholarship" : "Write a blog post"}</h1>
      <p className="co">Past questions are uploaded as PDFs instead: <Link prefetch={false} href="/admin/posts/past-questions">Upload past questions</Link>.</p>
      {scholarship && <p className="co">Include who can apply, the award (amount or what it covers), the closing date and the official link to apply.</p>}
      <PostForm category={scholarship ? "scholarship" : "blog"} />
    </div>
  );
}
