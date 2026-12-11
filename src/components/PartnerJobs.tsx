import { Avatar } from "@/components/JobCard";
import { daysAgo, isNew } from "@/lib/jobs";
import type { PartnerJob } from "@/lib/partners";

export default function PartnerJobs({ jobs }: { jobs: PartnerJob[] }) {
  if (!jobs.length) return null;

  return (
    <section className="partners">
      <div className="list">
        {jobs.map((j) => (
          <a className="job" key={j.id} href={j.url} target="_blank" rel="nofollow noopener noreferrer"
            data-gate={`${j.title}${j.company ? ` · ${j.company}` : ""} (partner)`}>
            <Avatar company={j.company || j.title} />
            <div>
              <h3>{j.title}</h3>
              <div className="co">{j.company}{j.company && j.location ? " " : ""}{j.location && <span className="where">{j.company ? "in " : ""}{j.location}</span>}</div>
              {j.snippet && <p className="snip">{j.snippet}</p>}
              {j.type && <p className="facts">{j.type}</p>}
            </div>
            <div className="side">
              <div className="salary">{j.salary || "Salary not stated"}</div>
              {j.date && <div className="when">{isNew(j.date) && <span className="new">New </span>}{daysAgo(j.date)}</div>}
              <div className="when" aria-label="Opens in a new tab">Apply ↗</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
