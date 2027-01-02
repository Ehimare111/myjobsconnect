"use client";
import Link from "next/link";
import { useActionState, useEffect, useId, useState } from "react";
import DataJaraPopup from "@/components/DataJaraPopup";
import { DATAJARA_URL } from "@/lib/dataJara";
import DataJaraCard from "@/components/DataJaraCard";
import { requestDownload, type DownloadState } from "@/app/(saved)/blog/[slug]/actions";

export default function PdfDownload({ postId, fileName }: { postId: string; fileName: string }) {
  const id = useId(); // Several downloads can share a page, so each form needs its own field ids.
  const [state, run, pending] = useActionState<DownloadState, FormData>(requestDownload, {});
  useEffect(() => { if (state.url) window.location.assign(state.url); }, [state.url]);
  // After the download starts, show the DataJara advert. Shows again for each new download.
  const [popupFor, setPopupFor] = useState<string | undefined>();

  return (
    <section className="dlbox">
      <h3>Download the PDF</h3>
      <p className="co"><strong>{fileName}</strong>. Enter your details and the download starts straight away. It&apos;s free.</p>
      {state.url ? (
        <div className="ok" role="status">
          {DATAJARA_URL && popupFor !== state.url && <DataJaraPopup place="data-download" onDone={() => setPopupFor(state.url)} />}
          Your download has started. If it didn&apos;t, <a href={state.url}>tap here to download</a>.
          <DataJaraCard place="data-download-card" />
        </div>
      ) : (
        <form action={run}>
          <input type="hidden" name="post_id" value={postId} />
          <input type="hidden" name="file_name" value={fileName} />
          <div className="grid2">
            <div className="fld full"><label htmlFor={`${id}-name`}>Full name *</label><input id={`${id}-name`} name="name" required maxLength={80} autoComplete="name" /></div>
            <div className="fld"><label htmlFor={`${id}-email`}>Email *</label><input id={`${id}-email`} name="email" type="email" required maxLength={120} autoComplete="email" /></div>
            <div className="fld"><label htmlFor={`${id}-phone`}>Phone / WhatsApp *</label><input id={`${id}-phone`} name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="0803 123 4567" /></div>
          </div>
          {state.error && <p className="err" role="alert">{state.error}</p>}
          <button className="btn blue" type="submit" disabled={pending} style={{ marginTop: 10 }}>{pending ? "Preparing…" : "Download PDF"}</button>
          <p className="note">We may contact you about jobs, CV writing and new past questions. See our <Link prefetch={false} href="/privacy">privacy policy</Link>.</p>
        </form>
      )}
    </section>
  );
}
