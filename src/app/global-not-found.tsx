import type { Metadata } from "next";
import Link from "next/link";
import SavedLayout from "./(saved)/layout";
import { siteMetadata } from "@/components/SiteDocument";

export { siteViewport as viewport } from "@/components/SiteDocument";
export const metadata: Metadata = { ...siteMetadata, title: "Page not found | myjobsconnect", robots: { index: false } };

/** Shown for any address that matches no page. */
export default function GlobalNotFound() {
  return (
    <SavedLayout>
      <div className="wrap page">
        <h1>Page not found</h1>
        <p className="lead">This page doesn&apos;t exist, or it has moved.</p>
        <Link prefetch={false} className="btn blue" href="/">Find jobs</Link>
      </div>
    </SavedLayout>
  );
}
