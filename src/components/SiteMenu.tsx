"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type MenuItem = { href: string; label: string; sub: string };


/** The Resources menu. Its words come from the layout, in the visitor's language. */
export default function SiteMenu({ label, items }: { label: string; items: MenuItem[] }) {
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
      <button type="button" className="btn smenu-btn navbtn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
        {label}
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {open && (
        <div className="smenu-list" id="site-menu">
          {items.map((i) => (
            <Link prefetch={false} key={i.href} href={i.href} onClick={() => setOpen(false)}>
              <strong>{i.label}</strong>
              <span>{i.sub}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
