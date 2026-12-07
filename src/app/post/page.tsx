import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SetupNotice from "@/components/SetupNotice";
import { getUser, supabaseConfigured } from "@/lib/supabase/server";
import JobForm from "@/components/JobForm";
import { postJob } from "./actions";
import { getIndustries } from "@/lib/industries";

export const metadata: Metadata = { title: "Post a job for free", alternates: { canonical: "/post" } };

export default async function Post() {
  if (!supabaseConfigured) return <SetupNotice />;
  const user = await getUser();
  if (!user) redirect("/login?next=/post");
  return (
    <div className="wrap form">
      <Link className="back" href="/">← All jobs</Link>
      <h1>Post a job</h1>
      <div className="free">Free to post</div>
      <p style={{ marginTop: 0 }}>Reach job seekers across Nigeria. Your listing goes live straight away.</p>
      <JobForm action={postJob} industries={await getIndustries()} email={user.email ?? ""} submitLabel="Publish job" pendingLabel="Publishing…"
        note={<p className="note">Jobs stay up until the closing date you choose. Candidates apply on myjobsconnect and you get each application by email, with the CV attached. Asking candidates for money is not allowed.</p>} />
    </div>
  );
}
