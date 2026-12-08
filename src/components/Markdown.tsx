import type { ReactNode } from "react";

// A small, safe Markdown subset for posts: ## and ### headings, - and 1. lists,
// > quotes, **bold**, *italic*, [links](https://...) and ![pictures](https://...) on a line of
// their own, whose alt text doubles as the caption. Anything else is plain text.

export const IMAGE_LINE = /^!\[([^\]]*)\]\(((?:https:\/\/|\/)[^)\s]+)\)$/;

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1]) out.push(<strong key={k}>{m[1]}</strong>);
    else if (m[2]) out.push(<em key={k}>{m[2]}</em>);
    else {
      const external = m[4].startsWith("http");
      out.push(<a key={k} href={m[4]} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{m[3]}</a>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const BULLET = /^[-*•●▪◦]\s*/;
const NUMBER = /^\d+[.)]\s+/;

// Each line is its own block, so text pasted from Word or WhatsApp keeps its paragraphs.
// A short line with no full stop, followed by more text, is treated as a sub-heading.
function isHeading(line: string, next: string | undefined) {
  return line.length <= 80 && !/[.,;:]$/.test(line) && !!next && !BULLET.test(line) && !NUMBER.test(line);
}

export default function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n").map((l) => l.trim());
  const out: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const k = String(i);
    if (!line) { i++; continue; }
    const img = IMAGE_LINE.exec(line);
    if (img) {
      out.push(
        <figure key={k}>
          {/* eslint-disable-next-line @next/next/no-img-element -- post images come from storage at any size */}
          <img src={img[2]} alt={img[1]} loading={out.length < 3 ? "eager" : "lazy"} decoding="async" />
          {img[1] && <figcaption>{img[1]}</figcaption>}
        </figure>,
      );
      i++;
      continue;
    }
    if (BULLET.test(line) && !/^\*\*/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && BULLET.test(lines[i]) && !/^\*\*/.test(lines[i])) items.push(lines[i++].replace(BULLET, ""));
      out.push(<ul key={k}>{items.map((t, j) => <li key={j}>{inline(t, `${k}-${j}`)}</li>)}</ul>);
      continue;
    }
    if (NUMBER.test(line)) {
      const items: string[] = [];
      while (i < lines.length && NUMBER.test(lines[i])) items.push(lines[i++].replace(NUMBER, ""));
      out.push(<ol key={k}>{items.map((t, j) => <li key={j}>{inline(t, `${k}-${j}`)}</li>)}</ol>);
      continue;
    }
    if (/^>\s?/.test(line)) {
      const parts: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) parts.push(lines[i++].replace(/^>\s?/, ""));
      out.push(<blockquote key={k}>{inline(parts.join(" "), k)}</blockquote>);
      continue;
    }
    const next = lines.slice(i + 1).find(Boolean);
    if (/^###\s/.test(line)) out.push(<h3 key={k}>{inline(line.replace(/^###\s+/, ""), k)}</h3>);
    else if (/^##?\s/.test(line)) out.push(<h2 key={k}>{inline(line.replace(/^##?\s+/, ""), k)}</h2>);
    else if (isHeading(line, next)) out.push(<h2 key={k}>{inline(line.replace(/^\*\*(.*)\*\*$/, "$1"), k)}</h2>);
    else out.push(<p key={k}>{inline(line, k)}</p>);
    i++;
  }
  return <div className="article">{out}</div>;
}
