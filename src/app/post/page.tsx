import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import SetupNotice from "@/components/SetupNotice";
import { getUser, supabaseConfigured } from "@/lib/supabase/server";
import PostForm from "./PostForm";

export const metadata: Metadata = { title: "Post a job for free" };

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
      <PostForm email={user.email ?? ""} />
    </div>
  );
}
