import Link from "next/link";
import Form from "next/form";
import { LANDINGS } from "@/lib/landings";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  const popular = Object.entries(LANDINGS).slice(0, 6);
  return (
    <div className="wrap nf">
      <h1>This page isn’t here</h1>
      <p className="lead">The job may have closed, or the link was typed wrong. Search for it instead, or start from one of the pages below.</p>
      <Form action="/" className="search" role="search">
        <input name="q" type="search" placeholder="Job title, company or keyword" aria-label="Keyword" enterKeyHint="search" />
        <button className="btn primary" type="submit">Search jobs</button>
      </Form>
      <p className="popular">
        Or try:{" "}
        {popular.map(([slug, l], i) => <span key={slug}><Link href={`/${slug}`}>{l.label}</Link>{i < popular.length - 1 ? ", " : ""}</span>)}
        , or go back to <Link href="/">all jobs</Link>.
      </p>
    </div>
  );
}
