import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import PostForm from "../PostForm";

export default async function NewPost() {
  await requireAdmin();
  return (
    <div style={{ maxWidth: 860 }}>
      <Link className="back" href="/admin/posts">← All posts</Link>
      <h1>Write a post</h1>
      <PostForm />
      <section className="pdfbox" id="pdf">
        <h2>PDF download</h2>
        <p className="co">Save the post first (as a draft or published). The <strong>Attach PDF</strong> button then appears here.</p>
      </section>
    </div>
  );
}
