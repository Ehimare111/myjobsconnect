import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SetupNotice from "@/components/SetupNotice";
import { getUser, supabaseConfigured } from "@/lib/supabase/server";
import JobForm from "@/components/JobForm";
import { postJob } from "./actions";
import { getIndustries } from "@/lib/industries";
import EmployerDetails from "./EmployerDetails";
import VerifyWall from "./VerifyWall";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Post a job", alternates: { canonical: "/post" } };

export default async function Post() {
  if (!supabaseConfigured) return <SetupNotice />;
  const user = await getUser();
  if (!user) redirect("/login?next=/post");
  const meta = (user.user_metadata ?? {}) as { full_name?: string; phone?: string };
  if (!meta.full_name || !meta.phone) {
    return (
      <div className="wrap form">
        <Link prefetch={false} className="back" href="/">← All jobs</Link>
        <h1>Your details</h1>
        <p style={{ marginTop: 0 }}>Before you post, tell us who you are so we can reach you about your listings.</p>
        <EmployerDetails name={meta.full_name} phone={meta.phone} />
      </div>
    );
  }
  // Employers must be verified by the site owner before they can post.
  const { data: approved, error: approvalError } = await (await createClient()).rpc("is_approved_employer");
  if (!approvalError && approved !== true) {
    return (
      <div className="wrap form">
        <Link prefetch={false} className="back" href="/">← All jobs</Link>
        <h1>Post a job</h1>
        <VerifyWall email={user.email ?? ""} name={meta.full_name} phone={meta.phone} />
      </div>
    );
  }
  return (
    <div className="wrap form">
      <Link prefetch={false} className="back" href="/">← All jobs</Link>
      <h1>Post a job</h1>
      <p style={{ marginTop: 0 }}>Reach job seekers across Nigeria. Your listing goes live straight away.</p>
      <JobForm action={postJob} industries={await getIndustries()} email={user.email ?? ""} submitLabel="Publish job" pendingLabel="Publishing…"
        note={<p className="note">Jobs stay up until the closing date you choose. Candidates apply on myjobsconnect and you get each application by email, with the CV attached. Asking candidates for money is not allowed.</p>} />
    </div>
  );
}
