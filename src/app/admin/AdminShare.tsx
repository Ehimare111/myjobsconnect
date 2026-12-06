"use client";
import { useState } from "react";
import ShareJob from "@/components/ShareJob";

/** A "Share" button that opens the same share options visitors see on the job page. */
export default function AdminShare(props: { url: string; title: string; summary: string; short: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn ghost small" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Hide share" : "Share"}
      </button>
      {open && <div style={{ flexBasis: "100%", marginTop: 8 }}><ShareJob {...props} /></div>}
    </>
  );
}
