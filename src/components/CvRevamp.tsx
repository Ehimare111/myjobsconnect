import { SUPPORT_PHONE } from "@/lib/support";
import CvRevampButton from "@/components/CvRevampButton";
import type { CvOfferPlace } from "@/lib/cvOffer";

/** What a CV revamp costs, shown on every offer. */
export const CV_REVAMP_PRICE = "₦1,000";

export const CV_REVAMP_WA = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello MJC Recruitment, I'd like my CV revamped for ${CV_REVAMP_PRICE}.`)}`;

/** A small card offering MJC Recruitment's CV revamp service, with a WhatsApp button that counts taps. */
export default function CvRevamp({ compact = false, text, place }: { compact?: boolean; text?: string; place: CvOfferPlace }) {
  return (
    <div className={compact ? "cvr cvr-compact" : "cvr"}>
      <div>
        <strong>{compact ? `Get your CV rewritten professionally for ${CV_REVAMP_PRICE}` : `Is your CV getting you interviews? Get it revamped for ${CV_REVAMP_PRICE}`}</strong>
        <p>{text ?? "Our team revamps CVs: ATS-friendly, written to recruitment standards, so it gets past screening and in front of employers."}</p>
        <p className="cvr-urgent">Employers shortlist early. Fix your CV before you apply, not after you&apos;re passed over.</p>
      </div>
      <CvRevampButton href={CV_REVAMP_WA} place={place}>Revamp my CV for {CV_REVAMP_PRICE}</CvRevampButton>
    </div>
  );
}
