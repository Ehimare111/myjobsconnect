import Link from "next/link";
import { avatar, closingDate, daysAgo, isFeatured, isNew, pay, place, type Job } from "@/lib/jobs";
import type { Dict } from "@/lib/i18n";

/** The parts of a job a card shows. */
export type CardJob = Pick<Job, "id" | "title" | "company" | "city" | "town" | "state" | "industry" | "job_type" | "level" | "salary_min" | "salary_max" | "description" | "created_at" | "expires_at" | "featured_until">;

export function Avatar({ company }: { company: string }) {
  const a = avatar(company);
  return <div className="av" style={{ background: a.color }}>{a.initials}</div>;
}

/** The opening of the job write-up, about 5 to 6 lines on a card. */
export function cardSummary(text: string, max = 420) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s-]+$/, "")}…`;
}

/** A job in a list. It works on the server and in the browser; `now` lets a saved page count days from today instead of from when it was saved. */
export default function JobCardView({ job, t, now }: { job: CardJob; t: Dict; now?: number }) {
  return (
    <Link prefetch={false} className={isFeatured(job, now) ? "job featured" : "job"} href={`/jobs/${job.id}`}>
      <Avatar company={job.company} />
      <div>
        <h3>{job.title}</h3>
        <div className="co">{job.company} · {place(job)}</div>
        {job.description && <p className="snip long">{cardSummary(job.description)}</p>}
        <div className="meta">
          {isFeatured(job, now) && <span className="tag feat">{t.featured}</span>}
          {isNew(job.created_at, now) && <span className="tag new">{t.isNew}</span>}
          <span className="tag ind">{job.industry}</span>
          <span className="tag">{job.job_type}</span>
          <span className="tag">{job.level}</span>
        </div>
      </div>
      <div className="side">
        <div className="pay">{pay(job, t)}</div>
        <div className="when">{daysAgo(job.created_at, t, now)}</div>
        <div className="when">{t.closes(closingDate(job.expires_at))}</div>
      </div>
    </Link>
  );
}
