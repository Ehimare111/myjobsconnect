"use client";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import WhatsAppFollow from "@/components/WhatsAppFollow";
import { requestDownload, type DownloadState } from "@/app/blog/[slug]/actions";

export default function PdfDownload({ postId, fileName }: { postId: string; fileName: string }) {
  const [state, run, pending] = useActionState<DownloadState, FormData>(requestDownload, {});
  useEffect(() => { if (state.url) window.location.assign(state.url); }, [state.url]);

  return (
    <section className="dlbox" id="download">
      <h2>Download the PDF</h2>
      <p className="co"><strong>{fileName}</strong>. Enter your details and the download starts straight away. It&apos;s free.</p>
      {state.url ? (
        <div className="ok" role="status">
          Your download has started. If it didn&apos;t, <a href={state.url}>tap here to download</a>.
          <WhatsAppFollow card text="Preparing for a recruitment test? Follow myjobsconnect on WhatsApp for new graduate trainee and government jobs as soon as they open." />
        </div>
      ) : (
        <form action={run}>
          <input type="hidden" name="post_id" value={postId} />
          <input type="hidden" name="file_name" value={fileName} />
          <div className="grid2">
            <div className="fld full"><label htmlFor="dl-name">Full name *</label><input id="dl-name" name="name" required maxLength={80} autoComplete="name" /></div>
            <div className="fld"><label htmlFor="dl-email">Email *</label><input id="dl-email" name="email" type="email" required maxLength={120} autoComplete="email" /></div>
            <div className="fld"><label htmlFor="dl-phone">Phone / WhatsApp *</label><input id="dl-phone" name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="0803 123 4567" /></div>
          </div>
          {state.error && <p className="err" role="alert">{state.error}</p>}
          <button className="btn blue" type="submit" disabled={pending} style={{ marginTop: 10 }}>{pending ? "Preparing…" : "Download PDF"}</button>
          <p className="note">We may contact you about jobs, CV writing and new past questions. See our <Link href="/privacy">privacy policy</Link>.</p>
        </form>
      )}
    </section>
  );
}
