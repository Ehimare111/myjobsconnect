import JobCardView from "@/components/JobCardView";
import type { Dict } from "@/lib/i18n";
import type { Job } from "@/lib/jobs";
import { getT } from "@/lib/lang";

export { Avatar } from "@/components/JobCardView";

/** Saved pages must pass `t`: without it the card reads the visitor's language cookie, and the page can't be saved. */
export default async function JobCard({ job, t }: { job: Job; t?: Dict }) {
  return <JobCardView job={job} t={t ?? await getT()} />;
}
