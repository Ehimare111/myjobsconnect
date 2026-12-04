"use client";
import { useActionState } from "react";
import { sendLink, verifyCode, type LoginState } from "./actions";

export default function LoginForm({ next }: { next: string }) {
  const [sent, send, sending] = useActionState<LoginState, FormData>(sendLink, { next });
  const [checked, verify, verifying] = useActionState<LoginState, FormData>(verifyCode, {});

  if (sent.sent) {
    return (
      <form action={verify} className="applyf" style={{ maxWidth: 420 }}>
        <div className="ok" style={{ marginTop: 0 }}>We sent a sign-in link and code to <strong>{sent.email}</strong>. Tap the link, or type the code here.</div>
        <input type="hidden" name="email" value={sent.email} />
        <input type="hidden" name="next" value={sent.next} />
        <div className="fld"><label htmlFor="token">Code from the email</label><input id="token" name="token" inputMode="numeric" autoComplete="one-time-code" required autoFocus /></div>
        {checked.error && <p className="err" role="alert">{checked.error}</p>}
        <button className="btn green" disabled={verifying}>{verifying ? "Checking…" : "Sign in"}</button>
      </form>
    );
  }
  return (
    <form action={send} className="applyf" style={{ maxWidth: 420 }}>
      <input type="hidden" name="next" value={next} />
      <div className="fld"><label htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" required autoFocus /></div>
      {sent.error && <p className="err" role="alert">{sent.error}</p>}
      <button className="btn green" disabled={sending}>{sending ? "Sending…" : "Email me a sign-in link"}</button>
    </form>
  );
}
