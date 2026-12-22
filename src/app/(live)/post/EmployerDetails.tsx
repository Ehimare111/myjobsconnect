"use client";
import { useActionState } from "react";
import { saveEmployerDetails, type DetailsState } from "./actions";

/** Asks a signed-in employer for their name and phone number before they post their first job. */
export default function EmployerDetails({ name = "", phone = "" }: { name?: string; phone?: string }) {
  const [state, save, saving] = useActionState<DetailsState, FormData>(saveEmployerDetails, {});
  return (
    <form action={save} className="applyf" style={{ maxWidth: 460 }}>
      <div className="fld"><label htmlFor="e-name">Your full name *</label><input id="e-name" name="name" required maxLength={80} autoComplete="name" autoFocus defaultValue={name} /></div>
      <div className="fld"><label htmlFor="e-phone">Phone / WhatsApp *</label><input id="e-phone" name="phone" type="tel" inputMode="tel" required maxLength={20} autoComplete="tel" placeholder="0803 123 4567" defaultValue={phone} /></div>
      {state.error && <p className="err" role="alert">{state.error}</p>}
      <button className="btn blue" disabled={saving}>{saving ? "Saving…" : "Continue to post a job"}</button>
      <p className="note">We use these to contact you about your listings. They aren&apos;t shown to candidates.</p>
    </form>
  );
}
