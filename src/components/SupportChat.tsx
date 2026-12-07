"use client";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };
const START: Msg = { role: "assistant", content: "Hi! I'm the myjobsconnect help assistant. Ask me about applying for jobs, posting a job, signing in or staying safe from job scams." };
const SUGGESTIONS = ["How do I apply for a job?", "How do I post a job?", "How do I see who applied?", "How do I spot a fake job?"];

export default function SupportChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([START]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, open]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

  async function send(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    const history = [...msgs, { role: "user" as const, content: question }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setText("");
    setBusy(true);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(1) }),
      });
      if (!res.ok || !res.body) throw new Error(await res.text());
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let out = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        out += dec.decode(value, { stream: true });
        setMsgs([...history, { role: "assistant", content: out }]);
      }
      if (!out.trim()) throw new Error("");
    } catch (e) {
      const msg = e instanceof Error && e.message && e.message.length < 200 ? e.message : "Sorry, something went wrong. Please try again in a moment.";
      setMsgs([...history, { role: "assistant", content: msg }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <section className="chat" aria-label="Help chat">
          <header>
            <strong>Help</strong>
            <button type="button" className="chat-x" onClick={() => setOpen(false)} aria-label="Close help chat">×</button>
          </header>
          <div className="chat-log" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`bubble ${m.role}`}>{m.content || "…"}</div>
            ))}
            {msgs.length === 1 && (
              <div className="chat-sugg">
                {SUGGESTIONS.map((s) => <button key={s} type="button" onClick={() => send(s)}>{s}</button>)}
              </div>
            )}
            <div ref={end} />
          </div>
          <form className="chat-in" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={800} placeholder="Type your question" aria-label="Your question" />
            <button className="btn blue" type="submit" disabled={busy || !text.trim()}>Send</button>
          </form>
          <p className="chat-note">AI assistant. It can&apos;t see your account and may make mistakes.</p>
        </section>
      )}
      <button type="button" className="chat-fab" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close help chat" : "Open help chat"}>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
        <span>Help</span>
      </button>
    </>
  );
}
