import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import Markdown from "@/components/Markdown";
import PostViewCounter from "@/components/PostViewCounter";
import ShareJob from "@/components/ShareJob";
import { SITE_URL } from "@/lib/jobPosting";
import { CATEGORIES, isWritten, postDate, postImages, postShareSummary, summary } from "@/lib/posts";
import { popularPosts, publishedPost } from "@/lib/postsData";
import { pastQuestionsPage, relatedPages } from "@/lib/relatedPages";

export const revalidate = 300;

/** Articles are saved the first time someone opens them. Without this, Next.js would build them for every visitor. */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await publishedPost((await params).slug);
  if (!post) return {};
  const description = summary(post);
  const shareDescription = summary(post, 200);
  const found = postImages(post.body, SITE_URL);
  // Previews when the article is shared on WhatsApp, Facebook, LinkedIn and X; the logo stands in when a post has no picture.
  const images = found.length ? found : [`${SITE_URL}/logo.png`];
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", siteName: "myjobsconnect", title: post.title, description: shareDescription, url: `${SITE_URL}/blog/${post.slug}`, publishedTime: post.published_at ?? undefined, modifiedTime: post.updated_at, images },
    twitter: { card: found.length ? "summary_large_image" : "summary", title: post.title, description: shareDescription, images },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await publishedPost((await params).slug);
  if (!post) notFound();
  const main = pastQuestionsPage(post);
  if (main) permanentRedirect(`${main}#${post.slug}`);
  const cat = CATEGORIES[post.category];
  const more = (await popularPosts(isWritten(post.category) ? post.category : "blog", 5)).filter((p) => p.slug !== post.slug).slice(0, 4);
  const images = postImages(post.body, SITE_URL);
  const share = postShareSummary(post);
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
      <PostViewCounter postId={post.id} />
      <Link prefetch={false} className="back" href={cat.path}>← {cat.label}</Link>
      <h1>{post.title}</h1>
      <p className="when">{postDate(post)}</p>
      <Markdown source={post.body} />
      <ShareJob kind="article" url={`${SITE_URL}/blog/${post.slug}`} title={post.title} summary={share.long} short={share.short} />
      <div className="promo">
        <strong>Looking for a job?</strong>
        <p style={{ margin: "6px 0 12px" }}>Browse open jobs in every industry across Nigeria, updated every day.</p>
        <Link prefetch={false} className="btn blue" href="/">Find jobs</Link>
      </div>
      <section className="more">
        <h2>Jobs and resources for you</h2>
        <div className="cats">{relatedPages(post).map((r) => <Link prefetch={false} className="cat" key={r.href} href={r.href}>{r.label}</Link>)}</div>
        {more.length > 0 && (
          <>
            <h2>{post.category === "scholarship" ? "More scholarships" : "Popular articles"}</h2>
            <div className="cats">{more.map((p) => <Link prefetch={false} className="cat" key={p.slug} href={`/blog/${p.slug}`}>{p.title}</Link>)}</div>
          </>
        )}
      </section>
    </article>
  );
}
