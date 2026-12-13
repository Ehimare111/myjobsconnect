"use client";
import { useState } from "react";
import ShareJob from "@/components/ShareJob";

/** A "Share" button that opens the same share options visitors see on the job page. */
export default function AdminShare({ startOpen = false, ...props }: { url: string; title: string; summary: string; short: string; kind?: "job" | "article"; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <>
      <button type="button" className="btn ghost small" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Hide share" : "Share"}
      </button>
      {open && <div style={{ flexBasis: "100%", marginTop: 8 }}><ShareJob {...props} by="admin" /></div>}
    </>
  );
}
