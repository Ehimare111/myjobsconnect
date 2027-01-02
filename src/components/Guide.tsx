import Link from "next/link";
import { Fragment } from "react";
import type { GuideSection } from "@/lib/landingGuides";

/** Turns "[label](/path)" in guide text into links; everything else stays plain text. */
function withLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    return m[2].startsWith("/") ? <Link prefetch={false} key={i} href={m[2]}>{m[1]}</Link> : <a key={i} href={m[2]} target="_blank" rel="noopener">{m[1]}</a>;
  });
}

/** A long-form written guide: headed sections of paragraphs and optional bullet lists. */
export default function Guide({ sections, year }: { sections: GuideSection[]; year?: (s: string) => string }) {
  const y = year ?? ((s: string) => s);
  return (
    <section className="guide">
      {sections.map((s) => (
        <div key={s.h}>
          <h2>{y(s.h)}</h2>
          {s.p.map((p, i) => <p key={i}>{withLinks(y(p))}</p>)}
          {s.list && <ul>{s.list.map((li, i) => <li key={i}>{withLinks(y(li))}</li>)}</ul>}
          {s.after?.map((p, i) => <p key={`a${i}`}>{withLinks(y(p))}</p>)}
        </div>
      ))}
    </section>
  );
}
