"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "/programs", label: "Programs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(233,232,224,0.14)] bg-[rgba(15,20,18,0.78)] backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-site items-center justify-between px-5 md:px-10">
        <Link href="/" className="flex flex-col leading-[1.05]" onClick={() => setOpen(false)}>
          <b className="font-display text-[0.98rem] font-extrabold tracking-tight text-oi">{site.name}</b>
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.26em] text-steel">{site.tagline}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href}
              className={`font-mono text-[0.76rem] tracking-wide transition-colors ${path.startsWith(l.href) ? "text-signal" : "text-oi-mut hover:text-oi"}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-[2px] border border-signal bg-signal px-4 py-2 font-mono text-[0.76rem] text-ink transition-all hover:-translate-y-0.5 hover:bg-signal-deep">
            Book a diagnosis <span aria-hidden="true">→</span>
          </Link>
        </nav>

        <button className="md:hidden font-mono text-[0.8rem] text-oi border border-[rgba(233,232,224,0.2)] rounded-[2px] px-3 py-2"
          onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[rgba(233,232,224,0.14)] bg-ink px-5 pb-5 pt-2" aria-label="Mobile">
          {[...links, { href: "/contact", label: "Book a diagnosis" }].map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block border-b border-[rgba(233,232,224,0.08)] py-3.5 font-mono text-[0.85rem] text-oi">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
