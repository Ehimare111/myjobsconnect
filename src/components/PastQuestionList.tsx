import PastQuestionDownloads from "@/components/PastQuestionDownloads";
import PostList from "@/components/PostList";
import type { Post } from "@/lib/posts";

/** Past questions sets on their main page: PDFs download here, and a set without a PDF links to its own page. */
export default function PastQuestionList({ posts, empty }: { posts: Post[]; empty: string }) {
  const pdfs = posts.filter((p) => p.pdf_name);
  const pages = posts.filter((p) => !p.pdf_name);
  return (
    <>
      {pdfs.length > 0 && <PastQuestionDownloads items={pdfs.map((p) => ({ id: p.id, slug: p.slug, title: p.title, fileName: p.pdf_name! }))} />}
      {(pages.length > 0 || !pdfs.length) && <PostList posts={pages} empty={empty} />}
    </>
  );
}
