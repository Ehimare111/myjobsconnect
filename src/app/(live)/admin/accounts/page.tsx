import Link from "next/link";
import ConfirmButton from "@/components/ConfirmButton";
import { daysAgo } from "@/lib/jobs";
import { requireAdmin } from "@/lib/admin";
import { accountAction } from "../actions";

type Account = { id: string; email: string; created_at: string; last_sign_in_at: string | null; banned: boolean; is_admin: boolean; job_count: number; full_name?: string | null; phone?: string | null; approved?: boolean };

export default async function Accounts({ searchParams }: PageProps<"/admin/accounts">) {
  const { supabase, user } = await requireAdmin();
  const { data, error } = await supabase.rpc("admin_list_users");
  const accounts = (data ?? []) as Account[];
  const err = (await searchParams).error;
  const btn = (a: Account, op: string, label: string, confirm?: string) => (
    <form action={accountAction}>
      <input type="hidden" name="id" value={a.id} />
      <input type="hidden" name="op" value={op} />
      {confirm ? <ConfirmButton message={confirm}>{label}</ConfirmButton> : <button className="btn ghost small">{label}</button>}
    </form>
  );
  return (
    <>
      <h1>Accounts</h1>
      <p className="co">Everyone who has signed in to post jobs. Job seekers don&apos;t need accounts, so they aren&apos;t listed here. Employers must be verified before they can post. Manage this under <Link prefetch={false} href="/admin/verify">Verification</Link>.</p>
      {(err || error) && <p className="err" role="alert">{typeof err === "string" ? err : "Couldn't load accounts."}</p>}
      <div className="scroll">
        <table className="table stack">
          <thead><tr><th>Email</th><th>Name</th><th>Phone</th><th>Verified</th><th>Role</th><th>Jobs</th><th>Joined</th><th>Last sign-in</th><th>Actions</th></tr></thead>
          <tbody>
            {accounts.map((a) => (
              <tr key={a.id}>
                <td data-l="Email"><strong>{a.email}</strong>{a.id === user.id && <span className="co"> (you)</span>}</td>
                <td data-l="Name">{a.full_name || "–"}</td>
                <td data-l="Phone">{a.phone ? <a href={`tel:${a.phone.replace(/[^\d+]/g, "")}`}>{a.phone}</a> : "–"}</td>
                <td data-l="Verified">{a.approved ? <span className="status live">Yes</span> : a.approved === false ? <span className="status">No</span> : "–"}</td>
                <td data-l="Role">{a.banned ? <span className="status">Banned</span> : a.is_admin ? <span className="status live">Admin</span> : "Employer"}</td>
                <td data-l="Jobs"><a href={`/admin?employer=${a.id}&who=${encodeURIComponent(a.full_name ? `${a.full_name} (${a.email})` : a.email)}`}>{a.job_count}</a></td>
                <td data-l="Joined" style={{ whiteSpace: "nowrap" }}>{daysAgo(a.created_at)}</td>
                <td data-l="Last sign-in" style={{ whiteSpace: "nowrap" }}>{a.last_sign_in_at ? daysAgo(a.last_sign_in_at) : "Never"}</td>
                <td data-l="Actions">
                  {a.id !== user.id && (
                    <div className="acts">
                      {a.approved === false && btn(a, "approve", "Verify", `Verify ${a.email} so they can post jobs?`)}
                      {a.approved && a.id !== user.id && btn(a, "unapprove", "Remove verification", `Remove verification from ${a.email}? They won't be able to post new jobs.`)}
                      {a.banned ? btn(a, "unban", "Unban") : btn(a, "ban", "Ban", `Ban ${a.email}? They'll be signed out and their live jobs hidden.`)}
                      {a.is_admin ? btn(a, "remove_admin", "Remove admin") : btn(a, "make_admin", "Make admin", `Give ${a.email} full admin access?`)}
                      {btn(a, "delete", "Delete", `Delete ${a.email} and all their jobs and applications? This can't be undone.`)}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
