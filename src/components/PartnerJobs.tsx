import type { ReactNode } from "react";
import { headers } from "next/headers";
import { Avatar } from "@/components/JobCard";
import { daysAgo, isNew } from "@/lib/jobs";
import { partnerJobs, type PartnerQuery } from "@/lib/partners";

export default async function PartnerJobs({ query, heading, empty }: { query: PartnerQuery; heading: boolean; empty?: ReactNode }) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "0.0.0.0";
  const userAgent = h.get("user-agent") || "Mozilla/5.0";
  const jobs = await partnerJobs(query, { ip, userAgent });
  if (!jobs.length) return empty ?? null;

  return (
    <section className="partners">
      {heading && <div className="bar"><h2>More jobs you may like</h2></div>}
      <div className="list">
        {jobs.map((j) => (
          <a className="job" key={j.id} href={j.url} target="_blank" rel="nofollow noopener noreferrer">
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
              <div className="pay">{j.salary || "Salary not stated"}</div>
              {j.date && <div className="when">{daysAgo(j.date)}</div>}
              <div className="when" aria-label="Opens in a new tab">Apply ↗</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
