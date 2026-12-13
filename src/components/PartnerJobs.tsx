import { Avatar } from "@/components/JobCard";
import { daysAgo, isNew } from "@/lib/jobs";
import type { PartnerJob } from "@/lib/partners";

/** One job from a partner job site. It opens on the partner's site, which is how partner clicks are credited. */
export function PartnerCard({ job: j }: { job: PartnerJob }) {
  return (
    <a className="job" href={j.url} target="_blank" rel="nofollow noopener noreferrer"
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
  );
}
