"use client";
import { useActionState } from "react";
import { checkGoogleReceived, sendAllJobsToGoogle, type IndexState, type ReceivedState } from "./actions";

export default function GoogleIndexButton({ ready }: { ready: boolean }) {
  const [state, run, pending] = useActionState<IndexState, FormData>(sendAllJobsToGoogle, {});
  const [check, runCheck, checking] = useActionState<ReceivedState, FormData>(checkGoogleReceived, {});
  return (
    <div className="co" style={{ margin: "8px 0 16px" }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <form action={run}><button className="btn ghost small" type="submit" disabled={pending || !ready}>{pending ? "Sending…" : "Send all open jobs to Google"}</button></form>
        <form action={runCheck}><button className="btn ghost small" type="submit" disabled={checking || !ready}>{checking ? "Checking…" : "Check what Google received"}</button></form>
        <span>
          {!ready ? "The Google key in Vercel (GOOGLE_INDEXING_KEY) is missing or couldn't be read."
            : state.msg ?? (state.error ? <span className="err">{state.error}</span> : "New, edited and closed jobs are sent to Google automatically.")}
        </span>
      </div>
      {check.error && <p className="err" role="alert">Google said: {check.error}</p>}
      {check.rows && check.rows.length > 0 && (
        <div role="status">
          <p style={{ margin: "10px 0 4px" }}>Your 10 newest open jobs. Received means Google got the link. It doesn&apos;t mean the job is showing in search yet.</p>
          <ul style={{ margin: 0 }}>{check.rows.map((r) => <li key={r.id}><a href={`/jobs/${r.id}`}>{r.title}</a>: {r.received}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
