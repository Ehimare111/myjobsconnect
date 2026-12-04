import { headers } from "next/headers";
import { daysAgo } from "@/lib/jobs";
import { partnerJobs, type PartnerQuery } from "@/lib/partners";

export default async function PartnerJobs({ query }: { query: PartnerQuery }) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "0.0.0.0";
  const userAgent = h.get("user-agent") || "Mozilla/5.0";
  const jobs = await partnerJobs(query, { ip, userAgent });
  if (!jobs.length) return null;

  return (
    <section className="partners" aria-labelledby="partners-h">
      <div className="bar">
        <h2 id="partners-h">More jobs from across the web</h2>
      </div>
      <p className="note" style={{ marginTop: 0 }}>
        These jobs are listed on other sites. They open on our partners&apos; pages, where you apply directly. Never pay anyone to get a job.
      </p>
      <div className="list">
        {jobs.map((j) => (
          <a className="job ext" key={j.id} href={j.url} target="_blank" rel="nofollow sponsored noopener noreferrer">
            <div>
              <h4>{j.title}</h4>
              <div className="co">{[j.company, j.location].filter(Boolean).join(" · ")}</div>
              {j.snippet && <p className="snip">{j.snippet}</p>}
              <div className="meta"><span className="tag">via {j.source}</span></div>
            </div>
            <div className="side">
              {j.salary && <div className="pay">{j.salary}</div>}
              {j.date && <div className="when">{daysAgo(j.date)}</div>}
              <div className="when">Opens site ↗</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
