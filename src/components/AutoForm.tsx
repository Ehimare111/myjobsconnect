"use client";
import Form from "next/form";
import { useEffect, useRef } from "react";

// A GET form that re-runs the search as soon as a filter changes.
// On wide screens the filter panel is always shown in the left column.
export default function AutoForm({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const sync = () => { if (mq.matches) ref.current?.querySelector("details.filters")?.setAttribute("open", ""); };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <Form prefetch={false} ref={ref} action="/" className={className} onChange={(e) => e.currentTarget.requestSubmit()}>
      {children}
    </Form>
  );
}
