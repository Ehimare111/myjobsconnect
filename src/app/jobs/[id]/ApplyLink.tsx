"use client";
import { useState } from "react";
import { whatsappNumber } from "@/lib/jobs";
import { revealPhone } from "./actions";
import WhatsAppFollow from "@/components/WhatsAppFollow";

/** Jobs that are applied for on the employer's own website: Apply opens the link. */
export default function ApplyLink({ jobId, url, mjc = false }: { jobId: string; url: string; mjc?: boolean }) {
  const [clicked, setClicked] = useState(false);
  const [phone, setPhone] = useState<string | null>(null);
  return (
    <>
      <a className="btn blue" href={url} target="_blank" rel="noopener nofollow" data-gate="" data-job={jobId} data-mjc={mjc ? "1" : undefined}
        onClick={() => { if (!clicked) { setClicked(true); revealPhone(jobId).then(setPhone).catch(() => {}); } }}>
        Apply for this job ↗
      </a>
      <p className="note" style={{ marginTop: 8 }}>You&apos;ll apply on the employer&apos;s website, which opens in a new tab.</p>
      {phone && (
        <div className="ok">
          <strong>The employer insists you contact them on {phone}.</strong>{" "}
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>Call</a> · <a href={`https://wa.me/${whatsappNumber(phone)}`} target="_blank" rel="noopener nofollow">WhatsApp</a>
        </div>
      )}
      {clicked && <WhatsAppFollow card text="Good luck with your application! Follow myjobsconnect on WhatsApp to get new jobs the moment they're posted." />}
    </>
  );
}
