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

/** Type, industry and level as one plain line: "Full-time in Banking, entry level". */
export function jobFacts(job: Pick<Job, "job_type" | "industry" | "level">) {
  return `${job.job_type} in ${job.industry}, ${job.level.toLowerCase()}`;
}

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link className={isFeatured(job) ? "job featured" : "job"} href={`/jobs/${job.id}`}>
      <Avatar company={job.company} />
      <div>
        {isFeatured(job) && <span className="tag feat">★ Featured</span>}
        <h3>{job.title}</h3>
        <div className="co">{job.company} <span className="where">in {place(job)}</span></div>
        {job.description && <p className="snip long">{summary(job.description)}</p>}
        <p className="facts">{jobFacts(job)}</p>
      </div>
      <div className="side">
        <div className="salary">{pay(job)}</div>
        <div className="when">{isNew(job.created_at) && <span className="new">New </span>}{daysAgo(job.created_at)}</div>
        <div className="when">Closes {closingDate(job.expires_at)}</div>
      </div>
    </Link>
  );
}
