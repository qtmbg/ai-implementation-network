import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { BtnLink, SectionHead } from "@/components/ui";
import { programs, ledger } from "@/content/programs";

export const metadata: Metadata = {
  title: "Programs",
  description: "Three ways an AI build pays for itself: internal workflows, customer-facing products, and data-to-decision systems. Each one built, handed over, owned by you.",
};

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-ink pb-14 pt-[7.5rem] md:pb-20 md:pt-36">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead
              eyebrow="Programs"
              title="Three builds. One method. Your industry is the variable."
              lede="Every engagement lands in one of three shapes: automate the internal grind, put AI in front of customers on purpose, or turn data into decisions. Below, the shape of the change by industry, then the full anatomy of each build."
            />
          </Reveal>
        </div>
      </section>

      {/* Industry before/after ledger */}
      <section className="bg-paper py-16 text-op md:py-24">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead
              onPaper
              eyebrow="What this looks like in your world"
              title="Same method. Different industry, different before and after."
            />
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-[2px] border border-[rgba(20,17,11,0.14)]">
              {ledger.map((r, i) => (
                <div key={r.who} className={`grid md:grid-cols-[14ch_1fr_1fr] ${i > 0 ? "border-t border-[rgba(20,17,11,0.14)]" : ""}`}>
                  <div className="flex items-center px-6 pt-5 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-[#7d8479] md:py-6">{r.who}</div>
                  <div className="px-6 py-4 text-op-mut md:border-l md:border-[rgba(20,17,11,0.14)] md:py-6">
                    <span className="mb-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#8a9088]">Before</span>
                    {r.before}
                  </div>
                  <div className="px-6 pb-5 pt-1 md:border-l md:border-[rgba(20,17,11,0.14)] md:py-6">
                    <span className="mb-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.16em] text-signal-deep">After</span>
                    {r.after}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Program cards */}
      <section className="bg-ink py-16 md:py-24">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead eyebrow="The three programs" title="Pick the one that sounds like your Monday." />
          </Reveal>
          <Reveal>
            <div className="grid gap-px border border-[rgba(233,232,224,0.14)] bg-[rgba(233,232,224,0.14)] md:grid-cols-3">
              {programs.map((p) => (
                <Link key={p.slug} href={`/programs/${p.slug}`} className="group flex flex-col gap-4 bg-ink p-7 transition-colors hover:bg-ink-2 md:p-8">
                  <span className="font-mono text-[0.7rem] tracking-[0.14em] text-steel">PROGRAM {p.no}</span>
                  <h2 className="font-display text-[1.2rem] font-extrabold leading-snug tracking-tight">{p.title}</h2>
                  <p className="flex-1 text-[0.95rem] text-oi-mut">{p.teaser}</p>
                  <p className="border-t border-[rgba(233,232,224,0.14)] pt-4 font-mono text-[0.8rem] text-oi">
                    <b className="mb-1.5 block text-[0.64rem] uppercase tracking-widest text-signal">Becomes</b>{p.outcome}
                  </p>
                  <span className="inline-flex gap-2 font-mono text-[0.76rem] text-steel transition-all group-hover:gap-3 group-hover:text-signal">Read the full build <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3.5">
              <BtnLink href="/pricing">See pricing</BtnLink>
              <BtnLink href="/contact" ghost>Not sure which one? Book the free diagnosis</BtnLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
