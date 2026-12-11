import Link from "next/link";
import { avatar, closingDate, daysAgo, isFeatured, isNew, pay, place, type Job } from "@/lib/jobs";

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

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link className={isFeatured(job) ? "job featured" : "job"} href={`/jobs/${job.id}`}>
      <Avatar company={job.company} />
      <div>
        <h4>{job.title}</h4>
        <div className="co">{job.company} · {place(job)}</div>
        {job.description && <p className="snip long">{summary(job.description)}</p>}
        <div className="meta">
          {isFeatured(job) && <span className="tag feat">★ Featured</span>}
          {isNew(job.created_at) && <span className="tag new">New</span>}
          <span className="tag ind">{job.industry}</span>
          <span className="tag">{job.job_type}</span>
          <span className="tag">{job.level}</span>
        </div>
      </div>
      <div className="side">
        <div className="pay">{pay(job)}</div>
        <div className="when">{daysAgo(job.created_at)}</div>
        <div className="when">Closes {closingDate(job.expires_at)}</div>
      </div>
    </Link>
  );
}
