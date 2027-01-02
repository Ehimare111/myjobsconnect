import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { whatsappNumber } from "@/lib/jobs";
import ConfirmButton from "@/components/ConfirmButton";
import { sendFeaturedOffer } from "../actions";
import { FEATURE_PERIOD, FEATURE_PRICE, OFFER_SUBJECT, offerRecipients, offerWhatsApp, type OfferAccount } from "@/lib/featuredOffer";

export const metadata = { title: "Featured offer" };

type SP = { to?: string; sent?: string; of?: string };

export default async function OfferPage({ searchParams }: { searchParams: Promise<SP> }) {
  const { supabase } = await requireAdmin();
  const sp = await searchParams;
  const audience = sp.to === "posted" ? "posted" : "all";
  const { data, error } = await supabase.rpc("admin_list_users");
  const list = offerRecipients((data ?? []) as OfferAccount[], audience);
  const withPhone = list.filter((a) => a.phone);

  return (
    <>
      <h1>Featured jobs offer</h1>
      <p className="co">Tell employers they can feature a job for {FEATURE_PRICE} {FEATURE_PERIOD}. Admins and blocked accounts are left out.</p>
      <p>
        Send to:{" "}
        {audience === "all" ? <strong>All employer accounts</strong> : <Link prefetch={false} href="/admin/offer?to=all">All employer accounts</Link>}
        {" · "}
        {audience === "posted" ? <strong>Only those who have posted a job</strong> : <Link prefetch={false} href="/admin/offer?to=posted">Only those who have posted a job</Link>}
      </p>
      {error && <p className="err">Couldn&apos;t load accounts: {error.message}</p>}
      {sp.sent && <div className="ok" role="status">Emails sent: {sp.sent} of {sp.of}. Don&apos;t press Send again, or people will get it twice.</div>}

      <section className="box" style={{ marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>1. Email ({list.length})</h2>
        <p className="co">Subject: {OFFER_SUBJECT}. Each person gets their own email, and replies go to your Gmail.</p>
        <form action={sendFeaturedOffer}>
          <input type="hidden" name="to" value={audience} />
          <ConfirmButton className="btn blue" message={`Email the featured offer to ${list.length} employer accounts now? This can't be undone.`}>
            Send email to {list.length} employers
          </ConfirmButton>
        </form>
      </section>

      <section className="box" style={{ marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>2. WhatsApp ({withPhone.length} with a phone number)</h2>
        <p className="co">Tap each button: WhatsApp opens with the message ready, then tap Send there.</p>
        <div>
          <table className="table stack">
            <thead><tr><th>Name</th><th>Phone</th><th>Jobs</th><th></th></tr></thead>
            <tbody>
              {withPhone.map((a) => (
                <tr key={a.id}>
                  <td data-l="Name">{a.full_name || a.email}</td>
                  <td data-l="Phone">{a.phone}</td>
                  <td data-l="Jobs">{Number(a.job_count)}</td>
                  <td data-l=""><a className="btn wa small" target="_blank" rel="noopener" href={`https://wa.me/${whatsappNumber(a.phone!)}?text=${encodeURIComponent(offerWhatsApp(a))}`}>Open in WhatsApp</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
