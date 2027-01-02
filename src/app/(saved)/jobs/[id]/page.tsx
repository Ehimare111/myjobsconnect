import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cardSummary, type CardJob } from "@/components/JobCardView";
import SetupNotice from "@/components/SetupNotice";
import { shareSummary, type Job } from "@/lib/jobs";
import { supabaseConfigured } from "@/lib/supabase/server";
import { publicClient } from "@/lib/postsData";
import { isMjcJob } from "@/lib/mjc";
import { LANDINGS } from "@/lib/landings";
import { jobPostingJsonLd, SITE_URL } from "@/lib/jobPosting";
import JobView, { type ShownJob } from "./JobView";

/**
 * Saved for up to a day. Posting, editing, closing or deleting a job refreshes its page straight away (src/lib/refreshJobs.ts),
 * and JobView works out in the browser whether the job has closed since the page was saved.
 */
export const revalidate = 86400;

/** Job pages are saved the first time someone opens them. Without this, Next.js would build them for every visitor. */
export function generateStaticParams() {
  return [];
}

const UUID = /^[0-9a-f-]{36}$/i;

/** The job if it is open. Read without the visitor's login, so the database only returns live jobs that haven't closed. */
const getJob = cache(async (id: string) => {
  if (!UUID.test(id)) return null;
  const { data, error } = await publicClient().from("jobs").select("*").eq("id", id).maybeSingle();
  // Thrown, so a database hiccup keeps the last good copy of the page instead of saving a 404.
  if (error) throw error;
  return data as Job | null;
});

export async function generateMetadata({ params }: PageProps<"/jobs/[id]">): Promise<Metadata> {
  if (!supabaseConfigured) return {};
  const job = await getJob((await params).id);
  // Link previews follow the same hiring format as the share text: the "We are hiring: …" line, then what the company does.
  const share = job && shareSummary(job);
  const preview = share ? (share.lead ? `${share.headline}. ${share.lead}` : share.headline).slice(0, 200) : "";
  return job ? {
    title: `${job.title} at ${job.company}, ${job.city}`,
    description: job.description.slice(0, 160),
    alternates: { canonical: `${SITE_URL}/jobs/${job.id}` },
    // Previews when the job is shared on WhatsApp, Facebook, LinkedIn and X.
    openGraph: {
      type: "website",
      siteName: "myjobsconnect",
      url: `${SITE_URL}/jobs/${job.id}`,
      title: `${job.title} at ${job.company}, ${job.city}`,
      description: preview,
      images: [{ url: `${SITE_URL}/logo.png`, width: 512, height: 512, alt: "myjobsconnect" }],
    },
    twitter: { card: "summary", title: `${job.title} at ${job.company}`, description: preview, images: [`${SITE_URL}/logo.png`] },
  } : {};
}

export default async function JobPage({ params }: PageProps<"/jobs/[id]">) {
  if (!supabaseConfigured) return <SetupNotice />;
  const job = await getJob((await params).id);
  if (!job) notFound();
  const share = shareSummary(job);

  const supabase = publicClient();
  // Similar jobs: same industry and city first, then same industry, then same city, then the newest jobs.
  const savedAt = new Date().getTime();
  const now = new Date(savedAt).toISOString();
  const live = () => supabase.from("jobs").select("*").eq("status", "live").gt("expires_at", now).neq("id", job.id);
  const [{ data: near, error: nearError }, { data: newest, error: newestError }] = await Promise.all([
    live().or(`industry.eq."${job.industry.replace(/"/g, "")}",city.eq."${job.city.replace(/"/g, "")}"`).order("created_at", { ascending: false }).limit(40),
    live().order("created_at", { ascending: false }).limit(8),
  ]);
  if (nearError || newestError) throw nearError ?? newestError;
  const score = (j: Job) => (j.industry === job.industry ? 2 : 0) + (j.city === job.city ? 1 : 0);
  const similar: Job[] = [];
  for (const j of [...((near as Job[]) ?? []).sort((a, b) => score(b) - score(a)), ...((newest as Job[]) ?? [])]) {
    if (similar.length >= 6) break;
    if (!similar.some((x) => x.id === j.id)) similar.push(j);
  }
  // Links to the matching landing pages (helps people and Google find more jobs like this).
  const related = Object.entries(LANDINGS)
    .filter(([, l]) => l.industry === job.industry || l.city === job.city)
    .map(([slug, l]) => ({ href: `/${slug}`, label: l.label }));

  // Only what the page shows goes to the browser: the employer's email and phone number stay on the server.
  const shown: ShownJob = {
    id: job.id, title: job.title, company: job.company, city: job.city, town: job.town, state: job.state, industry: job.industry,
    job_type: job.job_type, level: job.level, salary_min: job.salary_min, salary_max: job.salary_max, description: job.description,
    requirements: job.requirements, apply_url: job.apply_url, created_at: job.created_at, expires_at: job.expires_at,
  };
  const cards: CardJob[] = similar.map((j) => ({
    id: j.id, title: j.title, company: j.company, city: j.city, town: j.town, state: j.state, industry: j.industry,
    job_type: j.job_type, level: j.level, salary_min: j.salary_min, salary_max: j.salary_max, description: cardSummary(j.description ?? ""),
    created_at: j.created_at, expires_at: j.expires_at, featured_until: j.featured_until,
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jobPostingJsonLd(job) }} />
      <JobView job={shown} similar={cards} related={related} share={{ long: share.long, short: share.short }} url={`${SITE_URL}/jobs/${job.id}`} mjc={isMjcJob(job)} savedAt={savedAt} />
    </>
  );
}
