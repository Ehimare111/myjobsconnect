"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ITEMS = [
  { href: "/cv-writing", label: "CV & resume writing", sub: "Get a CV that gets interviews" },
  { href: "/past-questions/graduate-trainee", label: "Graduate trainee past questions", sub: "Aptitude tests and interviews" },
  { href: "/past-questions/civil-service", label: "Civil service past questions", sub: "Federal and state recruitment exams" },
  { href: "/blog", label: "Blog", sub: "Career tips and job news" },
  { href: "/scholarships", label: "Scholarships", sub: "Scholarships for Nigerian students" },
  { href: "/about", label: "About us", sub: "Who we are and what we stand for" },
];

export default function SiteMenu({ signedIn = false }: { signedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className="smenu" ref={ref}>
      <button type="button" className="btn smenu-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
        Resources
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {open && (
        <div className="smenu-list" id="site-menu">
          <Link className="smenu-acct" href={signedIn ? "/dashboard" : "/login"} onClick={() => setOpen(false)}>
            <strong>{signedIn ? "My jobs" : "Employer sign in"}</strong>
            <span>{signedIn ? "Edit, repost or close your jobs and see applicants" : "Post and manage your jobs"}</span>
          </Link>
          {ITEMS.map((i) => (
            <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>
              <strong>{i.label}</strong>
              <span>{i.sub}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
