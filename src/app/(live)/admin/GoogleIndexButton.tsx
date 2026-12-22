"use client";
import { useActionState } from "react";
import { sendAllJobsToGoogle, type IndexState } from "./actions";

export default function GoogleIndexButton({ ready }: { ready: boolean }) {
  const [state, run, pending] = useActionState<IndexState, FormData>(sendAllJobsToGoogle, {});
  return (
    <form action={run} className="co" style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", margin: "8px 0 16px" }}>
      <button className="btn ghost small" type="submit" disabled={pending || !ready}>{pending ? "Sending…" : "Send all open jobs to Google"}</button>
      <span>
        {!ready ? "The Google key in Vercel (GOOGLE_INDEXING_KEY) is missing or couldn't be read."
          : state.msg ?? (state.error ? <span className="err">{state.error}</span> : "New, edited and closed jobs are sent to Google automatically.")}
      </span>
    </form>
  );
}
