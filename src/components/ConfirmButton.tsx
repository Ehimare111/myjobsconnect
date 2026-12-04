"use client";

// A submit button that asks before doing something that can't be undone.
export default function ConfirmButton({ message, children, className = "btn ghost small" }: { message: string; children: React.ReactNode; className?: string }) {
  return (
    <button className={className} type="submit" onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
