import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { MarkOwnerBrowser } from "@/components/SiteAnalytics";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();
  return (
    <div className="wrap page" style={{ maxWidth: 1240 }}>
      <MarkOwnerBrowser />
      <nav className="adminnav" aria-label="Admin">
        <strong>Admin</strong>
        <Link href="/admin">Jobs</Link>
        <Link href="/admin/accounts">Accounts</Link>
        <Link href="/admin/industries">Industries</Link>
        <Link href="/admin/posts">Blog &amp; past questions</Link>
        <Link href="/admin/downloads">Downloads</Link>
        <Link href="/admin/talent">Applicants list</Link>
        <Link className="btn blue small" href="/admin/jobs/new">Add a job</Link>
      </nav>
      {children}
    </div>
  );
}
