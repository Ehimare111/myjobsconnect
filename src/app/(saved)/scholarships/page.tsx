import type { Metadata } from "next";
import Link from "next/link";
import Guide from "@/components/Guide";
import PostList from "@/components/PostList";
import { SCHOLARSHIPS_GUIDE } from "@/lib/guides/pages";
import { publishedPosts } from "@/lib/postsData";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Scholarships for Nigerian students: undergraduate, masters and international",
  description: "Open scholarships for Nigerian students: local and international, undergraduate, masters and PhD, with who can apply, what each covers and closing dates.",
  alternates: { canonical: "/scholarships" },
};

export default async function Scholarships() {
  const posts = await publishedPosts("scholarship");
  return (
    <div className="wrap page">
      <h1>Scholarships for Nigerians</h1>
      <p className="lead">Open scholarships for Nigerian students and graduates, at home and abroad. Each one says who can apply, what it covers, the closing date and where to apply.</p>
      <PostList posts={posts} empty="New scholarships are on their way. Check back soon." />
      <Guide sections={SCHOLARSHIPS_GUIDE} />
      <p className="co" style={{ marginTop: 24 }}>Genuine scholarships never ask you to pay a fee to apply or to receive the award. Always apply on the official website linked in each post. Finished studying? <Link prefetch={false} href="/graduate-trainee-jobs">See graduate trainee jobs</Link>.</p>
    </div>
  );
}
