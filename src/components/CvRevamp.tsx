import { SUPPORT_PHONE } from "@/lib/support";

export const CV_REVAMP_WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent("Hello MJC Recruitment, I'd like my CV revamped.")}`;

/** A small card offering MJC Recruitment's CV revamp service, with a WhatsApp button. */
export default function CvRevamp({ compact = false, text }: { compact?: boolean; text?: string }) {
  return (
    <div className={compact ? "cvr cvr-compact" : "cvr"}>
      <div>
        <strong>{compact ? "Want your CV rewritten professionally?" : "Is your CV getting you interviews?"}</strong>
        <p>{text ?? "Our team revamps CVs: ATS-friendly, written to recruitment standards, so it gets past screening and in front of employers."}</p>
      </div>
      <a className="btn wa small" href={CV_REVAMP_WA} target="_blank" rel="noopener">Chat with us on WhatsApp</a>
    </div>
  );
}
