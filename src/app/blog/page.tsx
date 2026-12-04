import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { publishedPosts } from "@/lib/postsData";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog: career tips and job news for Nigeria",
  description: "Career advice, CV and interview tips, and job market news for job seekers in Nigeria, from myjobsconnect.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await publishedPosts("blog");
  return (
    <div className="wrap page">
      <h1>Blog</h1>
      <p className="lead">Career tips, interview advice and job news for Nigeria.</p>
      <PostList posts={posts} empty="The first posts are on their way. Check back soon." />
    </div>
  );
}
