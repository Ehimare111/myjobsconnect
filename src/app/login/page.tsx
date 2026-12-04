import type { Metadata } from "next";
import { redirect } from "next/navigation";
import SetupNotice from "@/components/SetupNotice";
import { getUser, supabaseConfigured } from "@/lib/supabase/server";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Employer sign in" };

export default async function Login({ searchParams }: PageProps<"/login">) {
  if (!supabaseConfigured) return <SetupNotice />;
  const n = (await searchParams).next;
  const next = typeof n === "string" && n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard";
  if (await getUser()) redirect(next);
  return (
    <div className="wrap page">
      <h1>Employer sign in</h1>
      <p>Sign in with your email to post jobs and see who has applied. No password needed. New here? This creates your free account.</p>
      <LoginForm next={next} />
    </div>
  );
}
