import { requireAdmin } from "@/lib/admin";
import ConfirmButton from "@/components/ConfirmButton";
import { deleteMessage, setMessageRead } from "./actions";

export const dynamic = "force-dynamic";

type Msg = { id: string; name: string; email: string; phone: string | null; subject: string; message: string; read: boolean; created_at: string };

const when = (d: string) => new Date(d).toLocaleString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Africa/Lagos" });

export default async function Messages() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(500);
  const msgs = (data ?? []) as Msg[];
  const unread = msgs.filter((m) => !m.read).length;
  return (
    <>
      <h1>Messages</h1>
      <p className="co">Messages sent through the <a href="/contact" target="_blank">Contact</a> form{msgs.length ? `: ${msgs.length} in all, ${unread} unread` : ""}. Click an email or phone number to reply.</p>
      {error && <p className="err">Couldn&apos;t load messages. If this is new, run <code>supabase/migrations/0025_contact_messages.sql</code> in Supabase.</p>}
      <div className="msgs">
        {msgs.map((m) => (
          <article key={m.id} className={`msg${m.read ? "" : " unread"}`}>
            <header>
              <div>
                <strong>{m.subject}</strong>{!m.read && <span className="tag">New</span>}
                <div className="co">
                  {m.name} · <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}>{m.email}</a>
                  {m.phone && <> · <a href={`tel:${m.phone.replace(/[^\d+]/g, "")}`}>{m.phone}</a></>} · {when(m.created_at)}
                </div>
              </div>
              <div className="msg-acts">
                <form action={setMessageRead}>
                  <input type="hidden" name="id" value={m.id} /><input type="hidden" name="read" value={m.read ? "0" : "1"} />
                  <button className="btn ghost small" type="submit">{m.read ? "Mark unread" : "Mark read"}</button>
                </form>
                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton message="Delete this message? This can't be undone.">Delete</ConfirmButton>
                </form>
              </div>
            </header>
            <p className="prose">{m.message}</p>
          </article>
        ))}
      </div>
      {!msgs.length && !error && <div className="empty">No messages yet.</div>}
    </>
  );
}
