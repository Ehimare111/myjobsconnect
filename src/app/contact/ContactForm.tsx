"use client";
import { useActionState } from "react";
import { sendContact, type ContactState } from "./actions";

export default function ContactForm() {
  const [state, send, sending] = useActionState<ContactState, FormData>(sendContact, {});
  if (state.ok) {
    return (
      <div className="ok" role="status">
        <strong>Thank you{state.name ? `, ${state.name.split(" ")[0]}` : ""}.</strong> Your message has been sent. We&apos;ll reply by email or phone as soon as we can.
      </div>
    );
  }
  return (
    <form action={send} className="grid2" style={{ marginTop: 18 }}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <div className="fld"><label htmlFor="c-name">Full name</label><input id="c-name" name="name" autoComplete="name" required minLength={2} maxLength={120} /></div>
      <div className="fld"><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" autoComplete="email" required maxLength={200} /></div>
      <div className="fld"><label htmlFor="c-phone">Phone number</label><input id="c-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={25} placeholder="e.g. 0803 123 4567" /></div>
      <div className="fld"><label htmlFor="c-subject">Subject</label><input id="c-subject" name="subject" required minLength={2} maxLength={200} /></div>
      <div className="fld full"><label htmlFor="c-message">Message</label><textarea id="c-message" name="message" required minLength={5} maxLength={5000} /></div>
      {state.error && <p className="err full" role="alert" style={{ gridColumn: "1/-1", margin: 0 }}>{state.error}</p>}
      <div style={{ gridColumn: "1/-1" }}><button className="btn blue" disabled={sending}>{sending ? "Sending…" : "Send message"}</button></div>
    </form>
  );
}
