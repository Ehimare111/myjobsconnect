import Link from "next/link";
import CopyButton from "./CopyButton";
import { PAYMENT_ACCOUNT, POSTING_FEE, RECEIPT_PHONE } from "@/lib/support";

/** Shown to a registered employer whose account hasn't been approved to post yet. */
export default function PaymentWall({ email, name }: { email: string; name: string }) {
  const wa = `https://wa.me/${RECEIPT_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hello myjobsconnect, I've paid the ${POSTING_FEE} posting fee. Here is my receipt.\nName: ${name}\nAccount email: ${email}`,
  )}`;
  return (
    <div className="gate-bg">
      <div className="gate" role="dialog" aria-modal="true" aria-labelledby="pay-h">
        <h2 id="pay-h">Activate your account to post jobs</h2>
        <p className="co" style={{ margin: "6px 0 12px" }}>To post jobs on myjobsconnect, pay a one-time fee of <strong>{POSTING_FEE}</strong> to:</p>
        <dl className="pay">
          {PAYMENT_ACCOUNT.bank && <><dt>Bank</dt><dd>{PAYMENT_ACCOUNT.bank}</dd></>}
          <dt>Account no.</dt><dd className="pay-num"><strong>{PAYMENT_ACCOUNT.number}</strong> <CopyButton text={PAYMENT_ACCOUNT.number} /></dd>
          <dt>Account name</dt><dd>{PAYMENT_ACCOUNT.name}</dd>
          <dt>Amount</dt><dd>{POSTING_FEE}</dd>
        </dl>
        <p style={{ margin: "12px 0" }}>
          Then send your payment receipt on WhatsApp to <a href={`tel:${RECEIPT_PHONE.replace(/\s/g, "")}`}>{RECEIPT_PHONE}</a>.
          Your account is activated once we confirm the payment, and you can then post jobs.
        </p>
        <div style={{ display: "grid", gap: 8 }}>
          <a className="btn wa" style={{ justifyContent: "center", textAlign: "center" }} href={wa} target="_blank" rel="noopener">Send receipt on WhatsApp</a>
          <Link className="btn ghost" href="/post">I&apos;ve been activated, continue</Link>
        </div>
        <p className="note" style={{ marginTop: 10 }}>Signed in as {email}. Use this email when you contact us so we can find your account.</p>
      </div>
    </div>
  );
}
