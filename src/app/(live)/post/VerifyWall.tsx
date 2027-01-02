import Link from "next/link";
import { VERIFY_PHONE } from "@/lib/support";

/** Shown to a registered employer whose account hasn't been verified yet. They can't post until it is. */
export default function VerifyWall({ email, name, phone }: { email: string; name: string; phone: string }) {
  const wa = `https://wa.me/${VERIFY_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hello myjobsconnect, please verify my employer account so I can post jobs.\nName: ${name}\nPhone: ${phone}\nAccount email: ${email}`,
  )}`;
  return (
    <div className="gate-bg">
      <div className="gate" role="dialog" aria-modal="true" aria-labelledby="verify-h">
        <h2 id="verify-h">Verify your account to post jobs</h2>
        <p className="co" style={{ margin: "6px 0 12px" }}>
          To keep job seekers safe, every employer account is checked by our team before it can post.
        </p>
        <p style={{ margin: "0 0 14px" }}>
          Message us on WhatsApp at <a href={`tel:${VERIFY_PHONE.replace(/\s/g, "")}`}>{VERIFY_PHONE}</a> to verify your account.
          We&apos;ll guide you through the next steps, and once your account is verified you can post jobs straight away.
        </p>
        <div style={{ display: "grid", gap: 8 }}>
          <a className="btn wa" style={{ justifyContent: "center", textAlign: "center" }} href={wa} target="_blank" rel="noopener">Message us on WhatsApp to verify</a>
          <Link prefetch={false} className="btn ghost" href="/post">I&apos;ve been verified, continue</Link>
        </div>
        <p className="note" style={{ marginTop: 10 }}>Signed in as {email}. Use this email when you contact us so we can find your account.</p>
      </div>
    </div>
  );
}
