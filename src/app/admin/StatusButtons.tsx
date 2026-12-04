import ConfirmButton from "@/components/ConfirmButton";
import type { Job } from "@/lib/jobs";
import { deleteJob, setJobStatus } from "./actions";

export default function StatusButtons({ job, back }: { job: Pick<Job, "id" | "status" | "title">; back?: boolean }) {
  const set = (status: string, label: string) => (
    <form action={setJobStatus}>
      <input type="hidden" name="id" value={job.id} />
      <input type="hidden" name="status" value={status} />
      <button className="btn ghost small">{label}</button>
    </form>
  );
  return (
    <div className="acts">
      {job.status !== "live" && set("live", job.status === "hidden" ? "Unhide" : "Re-open")}
      {job.status === "live" && set("closed", "Close")}
      {job.status !== "hidden" && set("hidden", "Hide")}
      <form action={deleteJob}>
        <input type="hidden" name="id" value={job.id} />
        {back && <input type="hidden" name="back" value="1" />}
        <ConfirmButton message={`Delete "${job.title}" and all its applications? This can't be undone.`}>Delete</ConfirmButton>
      </form>
    </div>
  );
}
