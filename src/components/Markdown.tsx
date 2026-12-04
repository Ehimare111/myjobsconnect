import type { ReactNode } from "react";

// A small, safe Markdown subset for posts: ## and ### headings, - and 1. lists,
// > quotes, **bold**, *italic* and [links](https://...). Anything else is plain text.

function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g;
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

export default function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="article">
      {blocks.map((b, n) => {
        const k = String(n);
        const lines = b.split("\n");
        if (/^###\s/.test(b)) return <h3 key={k}>{inline(b.replace(/^###\s+/, ""), k)}</h3>;
        if (/^##?\s/.test(b)) return <h2 key={k}>{inline(b.replace(/^##?\s+/, ""), k)}</h2>;
        if (lines.every((l) => /^[-*]\s+/.test(l))) return <ul key={k}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^[-*]\s+/, ""), `${k}-${j}`)}</li>)}</ul>;
        if (lines.every((l) => /^\d+[.)]\s+/.test(l))) return <ol key={k}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+[.)]\s+/, ""), `${k}-${j}`)}</li>)}</ol>;
        if (lines.every((l) => /^>\s?/.test(l))) return <blockquote key={k}>{inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), k)}</blockquote>;
        return <p key={k}>{lines.flatMap((l, j) => (j ? [<br key={`br${j}`} />, ...inline(l, `${k}-${j}`)] : inline(l, `${k}-${j}`)))}</p>;
      })}
    </div>
  );
}
