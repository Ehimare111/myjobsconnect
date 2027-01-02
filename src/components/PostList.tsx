import Link from "next/link";
import { postDate, summary, type Post } from "@/lib/posts";

export default function PostList({ posts, empty }: { posts: Post[]; empty: string }) {
  if (!posts.length) return <div className="empty">{empty}</div>;
  return (
    <div className="posts">
      {posts.map((p) => (
        <Link prefetch={false} key={p.id} className="post" href={`/blog/${p.slug}`}>
          <h3>{p.title}</h3>
          <p>{summary(p, 200)}</p>
          <span className="when">{p.pdf_name && <span className="tag">PDF</span>} {postDate(p)}</span>
        </Link>
      ))}
    </div>
  );
}
