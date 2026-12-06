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
              <h4>{j.title}</h4>
              <div className="co">{[j.company, j.location].filter(Boolean).join(" · ")}</div>
              {j.snippet && <p className="snip">{j.snippet}</p>}
              <div className="meta">
                {j.date && isNew(j.date) && <span className="tag new">New</span>}
                {j.type && <span className="tag">{j.type}</span>}
              </div>
            </div>
            <div className="side">
              <div className="pay">{j.salary || "Unspecified"}</div>
              {j.date && <div className="when">{daysAgo(j.date)}</div>}
              <div className="when" aria-label="Opens in a new tab">Apply ↗</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
