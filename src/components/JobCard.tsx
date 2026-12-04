import Link from "next/link";
import { avatar, closingDate, daysAgo, isNew, pay, type Job } from "@/lib/jobs";

export function Avatar({ company }: { company: string }) {
  const a = avatar(company);
  return <div className="av" style={{ background: a.color }}>{a.initials}</div>;
}

export default function JobCard({ job }: { job: Job }) {
  return (
    <Link className="job" href={`/jobs/${job.id}`}>
      <Avatar company={job.company} />
      <div>
        <h4>{job.title}</h4>
        <div className="co">{job.company} · {job.city}</div>
        <div className="meta">
          {isNew(job.created_at) && <span className="tag new">New</span>}
          <span className="tag ind">{job.industry}</span>
          <span className="tag">{job.job_type}</span>
          <span className="tag">{job.level}</span>
        </div>
      </div>
      <div className="side">
        <div className="pay">{pay(job)}</div>
        <div className="when">{daysAgo(job.created_at)}</div>
        <div className="when">Closes {closingDate(job.expires_at, "short")}</div>
      </div>
    </Link>
  );
}
