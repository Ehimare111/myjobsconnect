import Link from "next/link";
import { avatar, closingDate, daysAgo, isFeatured, isNew, pay, place, type Job } from "@/lib/jobs";
import type { Dict } from "@/lib/i18n";
import { getT } from "@/lib/lang";

export function Avatar({ company }: { company: string }) {
  const a = avatar(company);
  return <div className="av" style={{ background: a.color }}>{a.initials}</div>;
}

/** The opening of the job write-up, about 5 to 6 lines on a card. */
function summary(text: string, max = 420) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s-]+$/, "")}…`;
}

/** Saved pages must pass `t`: without it the card reads the visitor's language cookie, and the page can't be saved. */
export default async function JobCard({ job, t: words }: { job: Job; t?: Dict }) {
  const t = words ?? await getT();
  return (
    <Link prefetch={false} className={isFeatured(job) ? "job featured" : "job"} href={`/jobs/${job.id}`}>
      <Avatar company={job.company} />
      <div>
        <h4>{job.title}</h4>
        <div className="co">{job.company} · {place(job)}</div>
        {job.description && <p className="snip long">{summary(job.description)}</p>}
        <div className="meta">
          {isFeatured(job) && <span className="tag feat">{t.featured}</span>}
          {isNew(job.created_at) && <span className="tag new">{t.isNew}</span>}
          <span className="tag ind">{job.industry}</span>
          <span className="tag">{job.job_type}</span>
          <span className="tag">{job.level}</span>
        </div>
      </div>
      <div className="side">
        <div className="pay">{pay(job, t)}</div>
        <div className="when">{daysAgo(job.created_at, t)}</div>
        <div className="when">{t.closes(closingDate(job.expires_at))}</div>
      </div>
    </Link>
  );
}
