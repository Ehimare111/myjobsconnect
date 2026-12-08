import ConfirmButton from "@/components/ConfirmButton";
import { daysAgo, whatsappNumber } from "@/lib/jobs";
import { requireAdmin } from "@/lib/admin";
import { accountAction } from "../actions";

type Account = { id: string; email: string; created_at: string; last_sign_in_at: string | null; banned: boolean; is_admin: boolean; job_count: number; full_name?: string | null; phone?: string | null; approved?: boolean };

export default async function Verify({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { supabase, user } = await requireAdmin();
  const { data, error } = await supabase.rpc("admin_list_users");
  const all = ((data ?? []) as Account[]).filter((a) => a.id !== user.id && !a.banned);
  const waiting = all.filter((a) => a.approved === false && a.full_name);
  const notStarted = all.filter((a) => a.approved === false && !a.full_name);
  const verified = all.filter((a) => a.approved);
  const err = (await searchParams).error;

  const act = (a: Account, op: string, label: string, confirm: string, blue = false) => (
    <form action={accountAction}>
      <input type="hidden" name="id" value={a.id} />
      <input type="hidden" name="op" value={op} />
      <input type="hidden" name="back" value="verify" />
      <ConfirmButton message={confirm} className={blue ? "btn blue small" : undefined}>{label}</ConfirmButton>
    </form>
  );
  const contact = (a: Account) => a.phone ? (
    <>
      <a href={`tel:${a.phone.replace(/[^\d+]/g, "")}`}>{a.phone}</a>
      {" · "}
      <a href={`https://wa.me/${whatsappNumber(a.phone)}`} target="_blank" rel="noopener">WhatsApp</a>
    </>
  ) : "–";

  return (
    <>
      <h1>Employer verification</h1>
      <p className="co">
        New employers can&apos;t post until you verify them. After giving their name and phone, they&apos;re asked to message you on WhatsApp.
        Once you&apos;re happy with them (and they&apos;ve paid, if you charge), click <strong>Verify</strong> and they can post straight away.
      </p>
      {(err || error) && <p className="err" role="alert">{typeof err === "string" ? err : "Couldn't load accounts. Has the verification SQL (0018) been run?"}</p>}

      <h2 style={{ fontSize: 20 }}>Waiting for verification ({waiting.length})</h2>
      {waiting.length ? (
        <div className="scroll">
          <table className="table stack">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Signed up</th><th></th></tr></thead>
            <tbody>
              {waiting.map((a) => (
                <tr key={a.id}>
                  <td data-l="Name"><strong>{a.full_name}</strong></td>
                  <td data-l="Email"><a href={`mailto:${a.email}`}>{a.email}</a></td>
                  <td data-l="Phone">{contact(a)}</td>
                  <td data-l="Signed up" style={{ whiteSpace: "nowrap" }}>{daysAgo(a.created_at)}</td>
                  <td data-l="">{act(a, "approve", "Verify", `Verify ${a.full_name} (${a.email}) so they can post jobs?`, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="co">No one is waiting.</p>}

      <h2 style={{ fontSize: 20, marginTop: 28 }}>Verified employers ({verified.length})</h2>
      {verified.length ? (
        <div className="scroll">
          <table className="table stack">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Jobs</th><th></th></tr></thead>
            <tbody>
              {verified.map((a) => (
                <tr key={a.id}>
                  <td data-l="Name">{a.full_name || "–"}</td>
                  <td data-l="Email"><a href={`mailto:${a.email}`}>{a.email}</a></td>
                  <td data-l="Phone">{contact(a)}</td>
                  <td data-l="Jobs"><a href={`/admin?employer=${a.id}&who=${encodeURIComponent(a.full_name ? `${a.full_name} (${a.email})` : a.email)}`}>{a.job_count}</a></td>
                  <td data-l="">{act(a, "unapprove", "Remove verification", `Remove verification from ${a.email}? They won't be able to post new jobs.`)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="co">None yet.</p>}

      {notStarted.length > 0 && (
        <>
          <h2 style={{ fontSize: 20, marginTop: 28 }}>Signed in but haven&apos;t given their details ({notStarted.length})</h2>
          <p className="co">They signed in but stopped before entering their name and phone. You can still verify them.</p>
          <div className="scroll">
            <table className="table stack">
              <thead><tr><th>Email</th><th>Jobs</th><th>Signed up</th><th></th></tr></thead>
              <tbody>
                {notStarted.map((a) => (
                  <tr key={a.id}>
                    <td data-l="Email"><a href={`mailto:${a.email}`}>{a.email}</a></td>
                    <td data-l="Jobs">{a.job_count}</td>
                    <td data-l="Signed up" style={{ whiteSpace: "nowrap" }}>{daysAgo(a.created_at)}</td>
                    <td data-l="">{act(a, "approve", "Verify", `Verify ${a.email} so they can post jobs?`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
