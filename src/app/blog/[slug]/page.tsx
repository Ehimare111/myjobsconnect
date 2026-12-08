import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import PdfDownload from "@/components/PdfDownload";
import { SITE_URL } from "@/lib/jobPosting";
import { CATEGORIES, postDate, postImages, summary } from "@/lib/posts";
import { publishedPost } from "@/lib/postsData";

export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await publishedPost((await params).slug);
  if (!post) return {};
  const description = summary(post);
  const images = postImages(post.body, SITE_URL);
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description, url: `${SITE_URL}/blog/${post.slug}`, publishedTime: post.published_at ?? undefined, modifiedTime: post.updated_at, ...(images.length ? { images } : {}) },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await publishedPost((await params).slug);
  if (!post) notFound();
  const cat = CATEGORIES[post.category];
  const images = postImages(post.body, SITE_URL);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: summary(post),
    datePublished: post.published_at ?? post.created_at,
    dateModified: post.updated_at,
    ...(images.length ? { image: images } : {}),
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Organization", name: "myjobsconnect", url: SITE_URL },
    publisher: { "@type": "Organization", name: "myjobsconnect", url: SITE_URL },
  }).replace(/</g, "\\u003c");

  return (
    <article className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Link className="back" href={cat.path}>← {cat.label}</Link>
      <h1>{post.title}</h1>
      <p className="when">{postDate(post)}</p>
      <Markdown source={post.body} />
      {post.pdf_name && post.category !== "blog" && <PdfDownload postId={post.id} fileName={post.pdf_name} />}
      <div className="promo">
        <strong>Looking for a job?</strong>
        <p style={{ margin: "6px 0 12px" }}>Browse open jobs in every industry across Nigeria, updated every day.</p>
        <Link className="btn blue" href="/">Find jobs</Link>
      </div>
    </article>
  );
}
