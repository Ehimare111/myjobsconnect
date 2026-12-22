"use client";
import { useActionState } from "react";
import type { FormState } from "@/components/JobForm";
import { addIndustry } from "../actions";

export default function AddIndustry() {
  const [state, run, pending] = useActionState<FormState, FormData>(addIndustry, {});
  return (
    <form action={run} className="toolbar" style={{ marginBottom: 8 }}>
      <input name="name" required minLength={2} maxLength={60} placeholder="New industry, e.g. Real Estate" aria-label="New industry" />
      <button className="btn blue" type="submit" disabled={pending}>{pending ? "Adding…" : "Add industry"}</button>
      {state.error && <p className="err" role="alert" style={{ flexBasis: "100%", margin: 0 }}>{state.error}</p>}
      {state.ok && <p className="ok" role="status" style={{ flexBasis: "100%", margin: 0 }}>{state.ok}</p>}
    </form>
  );
}
