"use client";
import Form from "next/form";

// A GET form that re-runs the search as soon as a filter changes.
export default function AutoForm({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Form action="/" className={className} onChange={(e) => e.currentTarget.requestSubmit()}>
      {children}
    </Form>
  );
}
