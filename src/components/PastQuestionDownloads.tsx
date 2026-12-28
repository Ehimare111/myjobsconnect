"use client";
import { useEffect, useRef, useState } from "react";
import PdfDownload from "@/components/PdfDownload";
import PostViewCounter from "@/components/PostViewCounter";

type Item = { id: string; slug: string; title: string; fileName: string };

/** Past questions PDFs to download from this page. Old links to a single set arrive with its name after the #, and open it. */
export default function PastQuestionDownloads({ items }: { items: Item[] }) {
  return <div className="pq-sets">{items.map((i) => <Download key={i.id} item={i} />)}</div>;
}

function Download({ item }: { item: Item }) {
  const box = useRef<HTMLDetailsElement>(null);
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    const openFromLink = () => {
      if (window.location.hash !== `#${item.slug}` || !box.current) return;
      box.current.open = true;
      box.current.scrollIntoView();
    };
    openFromLink();
    window.addEventListener("hashchange", openFromLink);
    return () => window.removeEventListener("hashchange", openFromLink);
  }, [item.slug]);
  return (
    <details id={item.slug} ref={box} onToggle={(e) => { if (e.currentTarget.open) setOpened(true); }}>
      <summary><span className="tag">PDF</span> {item.title}</summary>
      {opened && <PostViewCounter postId={item.id} />}
      <PdfDownload postId={item.id} fileName={item.fileName} />
    </details>
  );
}
