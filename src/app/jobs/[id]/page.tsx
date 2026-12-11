import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JobCard, { Avatar } from "@/components/JobCard";
import SetupNotice from "@/components/SetupNotice";
import { closingDate, daysAgo, isNew, pay, place, shareSummary, type Job } from "@/lib/jobs";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import ApplyForm from "./ApplyForm";
import ApplyLink from "./ApplyLink";
import CvTailor from "./CvTailor";
import { isMjcJob } from "@/lib/mjc";
import { LANDINGS } from "@/lib/landings";
import { NativeAd } from "@/components/Ads";
import ShareJob from "@/components/ShareJob";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import { jobPostingJsonLd, SITE_URL } from "@/lib/jobPosting";

const UUID = /^[0-9a-f-]{36}$/i;

async function getJob(id: string) {
  if (!UUID.test(id)) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("jobs").select("*").eq("id", id).maybeSingle();
  return data as Job | null;
}

export async function generateMetadata({ params }: PageProps<"/jobs/[id]">): Promise<Metadata> {
  if (!supabaseConfigured) return {};
  const job = await getJob((await params).id);
  // Link previews follow the same hiring format as the share text: the "Hiring: …" line, then what the company does.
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
    // Closed or hidden jobs should drop out of Google.
    ...(job.status === "live" && new Date(job.expires_at) > new Date() ? {} : { robots: { index: false } }),
  } : {};
}

export default async function JobPage({ params }: PageProps<"/jobs/[id]">) {
  if (!supabaseConfigured) return <SetupNotice />;
  const job = await getJob((await params).id);
  if (!job) notFound();
  const open = job.status === "live" && new Date(job.expires_at) > new Date();
  const share = shareSummary(job);

  const supabase = await createClient();
  // Similar jobs: same industry and city first, then same industry, then same city, then the newest jobs.
  const now = new Date().toISOString();
  const live = () => supabase.from("jobs").select("*").eq("status", "live").gt("expires_at", now).neq("id", job.id);
  const [{ data: near }, { data: newest }] = await Promise.all([
    live().or(`industry.eq."${job.industry.replace(/"/g, "")}",city.eq."${job.city.replace(/"/g, "")}"`).order("created_at", { ascending: false }).limit(40),
    live().order("created_at", { ascending: false }).limit(8),
  ]);
  const score = (j: Job) => (j.industry === job.industry ? 2 : 0) + (j.city === job.city ? 1 : 0);
  const similar: Job[] = [];
  for (const j of [...((near as Job[]) ?? []).sort((a, b) => score(b) - score(a)), ...((newest as Job[]) ?? [])]) {
    if (similar.length >= 6) break;
    if (!similar.some((x) => x.id === j.id)) similar.push(j);
  }
  const sameIndustry = similar.some((j) => j.industry === job.industry);
  // Links to the matching landing pages (helps people and Google find more jobs like this).
  const related = Object.entries(LANDINGS)
    .filter(([, l]) => l.industry === job.industry || l.city === job.city)
    .map(([slug, l]) => ({ href: `/${slug}`, label: l.label }));

  return (
    <div className="wrap detail">
      {open && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jobPostingJsonLd(job) }} />}
      <div>
        <Link className="back" href="/">← All jobs</Link>
        <div className="dhead">
          <Avatar company={job.company} />
          <div><div className="co">{job.company}</div><h1>{job.title}</h1></div>
        </div>
        <div className="meta">
          {isNew(job.created_at) && <span className="tag new">New</span>}
          <span className="tag ind">{job.industry}</span>
          <span className="tag">{job.city}</span>
          <span className="tag">{job.job_type}</span>
          <span className="tag">{job.level}</span>
        </div>
        <h2>About the role</h2>
        <p className="prose">{job.description}</p>
        {job.requirements.length > 0 && (
          <>
            <h2>What you&apos;ll need</h2>
            <ul>{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </>
        )}
        <NativeAd />
      </div>
      <div>
        <div className="box">
          <dl>
            <dt>Salary</dt><dd>{pay(job)}</dd>
            <dt>Location</dt><dd>{place(job)}</dd>
            <dt>Job type</dt><dd>{job.job_type}</dd>
            <dt>Experience</dt><dd>{job.level}</dd>
            <dt>Posted</dt><dd>{daysAgo(job.created_at)}</dd>
            <dt>Closing date</dt><dd><strong>{closingDate(job.expires_at)}</strong></dd>
          </dl>
          <div id="apply">{!open ? <p className="err">This job is no longer taking applications.</p>
            : job.apply_url ? <ApplyLink jobId={job.id} url={job.apply_url} mjc={isMjcJob(job)} />
            : <ApplyForm jobId={job.id} mjc={isMjcJob(job)} />}</div>
          {open && <a className="tailor-link" href="#tailor">✨ Tailor your CV for this job with AI</a>}
          <ShareJob url={`${SITE_URL}/jobs/${job.id}`} title={`${job.title} at ${job.company}, ${job.city}`} summary={share.long} short={share.short} />
          <WhatsAppFollow />
          <p className="note">Never pay an employer or agent directly to get a job. <Link href="/terms">Report a problem</Link>.</p>
        </div>
      </div>
      {open && <CvTailor jobId={job.id} jobTitle={job.title} canApply={open && !job.apply_url} mjc={isMjcJob(job)} />}
      {similar.length > 0 && (
        <section className="similar">
          <h2>{sameIndustry ? `Similar jobs in ${job.industry}` : "More jobs you may like"}</h2>
          <div className="list">{similar.map((j) => <JobCard key={j.id} job={j} />)}</div>
          {related.length > 0 && (
            <p className="note">See more: {related.map((r, i) => <span key={r.href}>{i > 0 && " · "}<Link href={r.href}>{r.label}</Link></span>)}</p>
          )}
        </section>
      )}
    </div>
  );
}
