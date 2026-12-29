import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { MarkOwnerBrowser } from "@/components/SiteAnalytics";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const { supabase, user } = await requireAdmin();
  // Employers who gave their details and are waiting to be verified.
  const { data } = await supabase.rpc("admin_list_users");
  const waiting = ((data ?? []) as { id: string; banned: boolean; approved?: boolean; full_name?: string | null }[])
    .filter((a) => a.id !== user.id && !a.banned && a.approved === false && a.full_name).length;
  // Unread messages from the Contact form.
  const { count: unread } = await supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("read", false);
  return (
    <div className="wrap page" style={{ maxWidth: 1240 }}>
      <MarkOwnerBrowser />
      <nav className="adminnav" aria-label="Admin">
        <strong>Admin</strong>
        <Link href="/admin">Jobs</Link>
        <Link href="/admin/analytics">Analytics</Link>
        <Link href="/admin/accounts">Accounts</Link>
        <Link href="/admin/verify">Verification{waiting > 0 && <span className="badge">{waiting}</span>}</Link>
        <Link href="/admin/messages">Messages{(unread ?? 0) > 0 && <span className="badge">{unread}</span>}</Link>
        <Link href="/admin/industries">Industries</Link>
        <Link href="/admin/posts">Blog, past questions &amp; scholarships</Link>
        <Link href="/admin/scholarship-leads">Scholarship leads</Link>
        <Link href="/admin/downloads">Downloads</Link>
        <Link href="/admin/talent">Applicants list</Link>
        <Link href="/admin/mjc">MJC recruitment list</Link>
        <Link href="/admin/offer">Featured offer</Link>
        <Link href="/admin/landing-pages">Landing pages</Link>
        <Link className="btn blue small" href="/admin/jobs/new">Add a job</Link>
      </nav>
      {children}
    </div>
  );
}
