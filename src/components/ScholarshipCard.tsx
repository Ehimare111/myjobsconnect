import Link from "next/link";
import { postDate, summary, type Post } from "@/lib/posts";

/** A scholarship post shown in the job list, styled like a job card. */
export default function ScholarshipCard({ post }: { post: Post }) {
  return (
    <Link prefetch={false} className="job schol" href={`/blog/${post.slug}`}>
      <div className="av" style={{ background: "#7a4fd6" }} aria-hidden>🎓</div>
      <div>
        <h4>{post.title}</h4>
        <div className="co">Scholarship · myjobsconnect</div>
        <p className="snip long">{summary(post, 420)}</p>
        <div className="meta">
          <span className="tag schol">🎓 Scholarship</span>
          <span className="tag">Education</span>
        </div>
      </div>
      <div className="side">
        <div className="pay">Scholarship</div>
        <div className="when">Posted {postDate(post)}</div>
      </div>
    </Link>
  );
}
