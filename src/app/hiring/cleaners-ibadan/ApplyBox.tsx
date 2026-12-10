"use client";
import ApplyForm from "@/app/jobs/[id]/ApplyForm";
import { trackPixel } from "@/components/MetaPixel";

/** The job's apply form, recording a pixel Lead when an application goes through. */
export default function ApplyBox({ jobId, title }: { jobId: string; title: string }) {
  return <ApplyForm jobId={jobId} onApplied={() => trackPixel("Lead", { content_name: title, content_category: "Job application" })} />;
}
