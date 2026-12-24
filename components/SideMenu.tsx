"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

export function SideMenu({ links, labels }: { links: { href: string; label: string }[]; labels: { open: string; close: string; title: string } }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const first = useRef<HTMLAnchorElement | null>(null);
  const btn = useRef<HTMLButtonElement | null>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      <button ref={btn} type="button" className="burger" aria-label={labels.open} aria-expanded={open} aria-controls="side-menu" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
      <div className={`drawer-bg${open ? " on" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="side-menu" className={`drawer${open ? " on" : ""}`} role="dialog" aria-modal="true" aria-label={labels.title}>
        <div className="top">
          <span className="logo brand"><Logo /></span>
          <button type="button" className="x" aria-label={labels.close} onClick={() => { setOpen(false); btn.current?.focus(); }}>×</button>
        </div>
        <nav>
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} ref={i === 0 ? first : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </nav>
        <p className="lab">{labels.title}</p>
      </div>
    </>
  );
}
