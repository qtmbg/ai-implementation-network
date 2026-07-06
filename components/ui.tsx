import Link from "next/link";

// Small shared server components. One place for the recurring vocabulary.

export function Eyebrow({ children, onPaper = false }: { children: React.ReactNode; onPaper?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.22em] ${onPaper ? "text-[#7d8479]" : "text-steel"}`}>
      <span className="inline-block h-px w-8 bg-current opacity-70" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHead({
  eyebrow, title, lede, onPaper = false, center = false,
}: { eyebrow: string; title: string; lede?: string; onPaper?: boolean; center?: boolean }) {
  return (
    <div className={`max-w-[70ch] mb-12 md:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow onPaper={onPaper}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 font-display font-extrabold leading-[1.04] tracking-tight text-[clamp(1.9rem,1.3rem+2.4vw,3rem)] max-w-[22ch] ${center ? "mx-auto" : ""}`}>{title}</h2>
      {lede && <p className={`mt-5 text-[1.08rem] leading-relaxed ${onPaper ? "text-op-mut" : "text-oi-mut"}`}>{lede}</p>}
    </div>
  );
}

export function BtnLink({
  href, children, ghost = false, onPaper = false, external = false,
}: { href: string; children: React.ReactNode; ghost?: boolean; onPaper?: boolean; external?: boolean }) {
  const base = "inline-flex items-center gap-2 rounded-[2px] px-6 py-3 font-mono text-[0.82rem] tracking-wide transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-2";
  const solid = "bg-signal text-ink border border-signal hover:bg-signal-deep hover:border-signal-deep";
  const ghostInk = "bg-transparent text-oi border border-[rgba(233,232,224,0.2)] hover:border-oi";
  const ghostPaper = "bg-transparent text-op border border-[rgba(20,17,11,0.22)] hover:border-op";
  const cls = `${base} ${ghost ? (onPaper ? ghostPaper : ghostInk) : solid}`;
  if (external) return <a className={cls} href={href} target="_blank" rel="noopener">{children}<span aria-hidden="true">→</span></a>;
  return <Link className={cls} href={href}>{children}<span aria-hidden="true">→</span></Link>;
}

export function Stamp() {
  return (
    <div className="inline-flex flex-col items-center gap-0.5 rotate-[-4deg] rounded-[3px] border-2 border-signal px-5 py-3 font-mono uppercase text-signal">
      <b className="text-[1rem] font-semibold tracking-[0.16em]">Handed over</b>
      <span className="text-[0.6rem] tracking-[0.24em] text-signal-deep">You own it</span>
    </div>
  );
}
