"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import ChannelCard from "@/components/ChannelCard";
import JobCardView, { Avatar, type CardJob } from "@/components/JobCardView";
import { useLang } from "@/components/SavedChrome";
import ShareJob from "@/components/ShareJob";
import { dict } from "@/lib/i18n";
import { closingDate, daysAgo, isNew, pay, place, type Job } from "@/lib/jobs";
import ApplyForm from "./ApplyForm";
import ApplyLink from "./ApplyLink";

export type ShownJob = Omit<Job, "employer_id" | "contact_email" | "contact_phone" | "street_address" | "postal_code" | "status" | "featured_until">;

const noop = () => () => {};
const openedAt = Date.now();

type Props = {
  job: ShownJob;
  similar: CardJob[];
  related: { href: string; label: string }[];
  share: { long: string; short: string };
  url: string;
  mjc: boolean;
  savedAt: number;
};

/**
 * The job page. The saved copy is in English and as of when it was saved; the browser then puts in the visitor's language,
 * the right number of days, and whether the job has closed since.
 */
export default function JobView({ job, similar, related, share, url, mjc, savedAt }: Props) {
  const t = dict(useLang());
  const now = useSyncExternalStore(noop, () => Math.max(savedAt, openedAt), () => savedAt);
  const isOpen = (j: { expires_at: string }) => new Date(j.expires_at).getTime() > now;
  const others = similar.filter(isOpen);
  const sameIndustry = others.some((j) => j.industry === job.industry);

  return (
    <div className="wrap detail">
      <div>
        <Link prefetch={false} className="back" href="/">{t.allJobs}</Link>
        <div className="dhead">
          <Avatar company={job.company} />
          <div><div className="co">{job.company}</div><h1>{job.title}</h1></div>
        </div>
        <div className="meta">
          {isNew(job.created_at, now) && <span className="tag new">{t.isNew}</span>}
          <span className="tag ind">{job.industry}</span>
          <span className="tag">{job.city}</span>
          <span className="tag">{job.job_type}</span>
          <span className="tag">{job.level}</span>
        </div>
        <h2>{t.aboutRole}</h2>
        <p className="prose">{job.description}</p>
        {job.requirements.length > 0 && (
          <>
            <h2>{t.youllNeed}</h2>
            <ul>{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </>
        )}
      </div>
      <div>
        <div className="box">
          <dl>
            <dt>{t.salary}</dt><dd>{pay(job, t)}</dd>
            <dt>{t.location}</dt><dd>{place(job)}</dd>
            <dt>{t.jobType}</dt><dd>{job.job_type}</dd>
            <dt>{t.experience}</dt><dd>{job.level}</dd>
            <dt>{t.posted}</dt><dd>{daysAgo(job.created_at, t, now)}</dd>
            <dt>{t.closingDate}</dt><dd><strong>{closingDate(job.expires_at)}</strong></dd>
          </dl>
          <div id="apply">{!isOpen(job) ? <p className="err">{t.noLongerOpen}</p>
            : job.apply_url ? <ApplyLink jobId={job.id} url={job.apply_url} mjc={mjc} />
            : <ApplyForm jobId={job.id} mjc={mjc} />}</div>
          <ChannelCard place="channel-job-page" />
          <ShareJob url={url} title={`${job.title} at ${job.company}, ${job.city}`} summary={share.long} short={share.short} />
          <p className="note">{t.neverPay} <Link prefetch={false} href="/terms">{t.reportProblem}</Link>.</p>
        </div>
      </div>
      {others.length > 0 && (
        <section className="similar">
          <h2>{sameIndustry ? t.similarIn(job.industry) : t.moreJobs}</h2>
          <div className="list">{others.map((j) => <JobCardView key={j.id} job={j} t={t} now={now} />)}</div>
          {related.length > 0 && (
            <p className="note">{t.seeMore} {related.map((r, i) => <span key={r.href}>{i > 0 && " · "}<Link prefetch={false} href={r.href}>{r.label}</Link></span>)}</p>
          )}
        </section>
      )}
    </div>
  );
}
