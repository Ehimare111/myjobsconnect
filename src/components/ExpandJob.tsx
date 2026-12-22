"use client";
import { useState } from "react";
import { expandJobText } from "@/app/(live)/admin/actions";

const val = (form: HTMLFormElement, name: string) => {
  const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
  return el?.value?.trim() ?? "";
};

/** Admin only: rewrites the description and requirements into a fuller version, filled into the form for review. */
export default function ExpandJob() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});

  async function run(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    const desc = form.elements.namedItem("description") as HTMLTextAreaElement;
    const reqs = form.elements.namedItem("requirements") as HTMLTextAreaElement;
    const city = val(form, "city");
    const town = val(form, "town");
    const lo = val(form, "salary_min"), hi = val(form, "salary_max");
    setBusy(true); setMsg({});
    const res = await expandJobText({
      title: val(form, "title"), company: val(form, "company"), industry: val(form, "industry"),
      location: [val(form, "street_address"), town || (city === "Other in Nigeria" ? "" : city), val(form, "state")].filter(Boolean).join(", ") || city,
      job_type: val(form, "job_type"), level: val(form, "level"),
      salary: lo || hi ? `₦${lo || hi}${hi && hi !== lo ? ` to ₦${hi}` : ""} a month` : "",
      description: desc.value, requirements: reqs.value,
    });
    setBusy(false);
    if (res.error || !res.description) return setMsg({ error: res.error ?? "Couldn't write the description. Please try again." });
    desc.value = res.description;
    reqs.value = (res.requirements ?? []).join("\n");
    setMsg({ ok: "Done. Read it through and correct anything that isn't true for this job, then save." });
  }

  return (
    <div className="fld full">
      <button type="button" className="btn ghost small" onClick={run} disabled={busy}>
        {busy ? "Writing…" : "✨ Expand this job with AI"}
      </button>
      <small className="co">Writes a fuller description and requirements from what&apos;s in the form. Nothing is saved until you click save.</small>
      {msg.error && <p className="err" role="alert">{msg.error}</p>}
      {msg.ok && <p className="ok" role="status">{msg.ok}</p>}
    </div>
  );
}
