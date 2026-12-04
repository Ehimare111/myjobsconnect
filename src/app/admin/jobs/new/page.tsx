import JobForm from "@/components/JobForm";
import { requireAdmin } from "@/lib/admin";
import { saveJob } from "../../actions";
import { getIndustries } from "@/lib/industries";

export default async function NewJob() {
  const { user } = await requireAdmin();
  return (
    <div style={{ maxWidth: 760 }}>
      <h1>Add a job</h1>
      <p className="co">Post a job for any company. Applications go to the contact email you enter, and you can also see them here.</p>
      <JobForm action={saveJob} industries={await getIndustries()} email={user.email ?? ""} submitLabel="Publish job" pendingLabel="Publishing…" />
    </div>
  );
}
