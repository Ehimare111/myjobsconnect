import { CITY_INFO, type Job } from "@/lib/jobs";

/** MJC Recruitment's niche: jobs in these industries, located in these states or remote, go on the MJC recruitment list. */
export const MJC_INDUSTRIES = ["Transport", "Sales & Marketing"];
export const MJC_STATES = ["Edo", "Lagos", "FCT"];

/** The state a job is in: the state entered on the job, or the state of its city. */
export const jobState = (j: Pick<Job, "city"> & { state?: string | null }) => j.state || CITY_INFO[j.city]?.state || null;

export const isMjcJob = (j: Pick<Job, "industry" | "city"> & { state?: string | null }) =>
  MJC_INDUSTRIES.includes(j.industry) && (j.city === "Remote" || MJC_STATES.includes(jobState(j) ?? ""));
