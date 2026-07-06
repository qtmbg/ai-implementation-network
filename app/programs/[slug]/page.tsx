import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { BtnLink, Eyebrow } from "@/components/ui";
import { programs } from "@/content/programs";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = programs.find((x) => x.slug === params.slug);
  if (!p) return {};
  return { title: p.title, description: p.teaser };
}

const K = ({ children }: { children: React.ReactNode }) => (
  <span className="mb-3 block font-mono text-[0.66rem] uppercase tracking-[0.18em] text-steel">{children}</span>
);

export default function ProgramPage({ params }: { params: { slug: string } }) {
  const p = programs.find((x) => x.slug === params.slug);
  if (!p) notFound();

  const others = programs.filter((x) => x.slug !== p.slug);

  return (
    <>
      <section className="bg-ink pb-16 pt-[7.5rem] md:pb-24 md:pt-36">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <span className="font-mono text-[0.78rem] tracking-[0.14em] text-signal">PROGRAM {p.no}</span>
              <h1 className="max-w-[22ch] font-display text-[clamp(2rem,1.3rem+3vw,3.4rem)] font-black leading-[1.04] tracking-[-0.025em]">{p.title}</h1>
            </div>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            {/* Left: narrative */}
            <Reveal>
              <div className="mb-8">
                <K>You recognise this</K>
                <ul className="flex flex-col gap-2.5">
                  {p.symptoms.map((s) => (
                    <li key={s} className="relative max-w-[56ch] pl-6 text-oi-mut before:absolute before:left-0 before:top-[0.65em] before:h-px before:w-3 before:bg-steel">{s}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-8">
                <K>Why the usual fixes fail</K>
                <p className="max-w-[56ch] text-oi-mut">{p.whyOldFails}</p>
              </div>
              <div>
                <K>What you can do the day we leave</K>
                <ul className="flex flex-col gap-2.5">
                  {p.now.map((s) => (
                    <li key={s} className="relative max-w-[56ch] pl-6 text-oi before:absolute before:left-0 before:top-[0.6em] before:h-0.5 before:w-3.5 before:bg-signal">{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Right: system panel */}
            <Reveal>
              <div className="rounded-[3px] border border-[rgba(233,232,224,0.14)] bg-ink-2 p-7 md:p-8 lg:sticky lg:top-20">
                <K>The system we build</K>
                <p className="text-[0.96rem] text-oi-mut">{p.system}</p>

                <div className="mt-6 flex flex-col" aria-label="System flow">
                  {p.flow.map((n, i) => (
                    <div key={n.label} className="contents">
                      {i > 0 && <span className="self-center py-1.5 font-mono text-steel" aria-hidden="true">↓</span>}
                      <div className={`flex items-center gap-3 rounded-[2px] border bg-ink px-4 py-3.5 font-mono text-[0.8rem] ${n.out ? "border-signal" : "border-[rgba(233,232,224,0.14)]"}`}>
                        <b className={`min-w-[6.5em] text-[0.6rem] font-medium uppercase tracking-[0.14em] ${n.out ? "text-signal" : "text-steel"}`}>{n.label}</b>
                        <span className="text-oi">{n.text}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[rgba(233,232,224,0.14)] pt-5 font-mono text-[0.74rem]">
                  <span className="w-full text-[0.62rem] uppercase tracking-[0.16em] text-steel">Typical stack</span>
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-[2px] border border-[rgba(233,232,224,0.14)] px-2.5 py-1 text-oi">{s}</span>
                  ))}
                </div>

                <div className="mt-7 grid gap-5 border-t border-[rgba(233,232,224,0.14)] pt-6 sm:grid-cols-2">
                  {p.engage.map((e) => (
                    <div key={e.k}>
                      <b className="mb-1 block font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel">{e.k}</b>
                      <span className="text-[0.92rem] text-oi">{e.v}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <BtnLink href="/pricing">Start with the audit</BtnLink>
                  <BtnLink href="/contact" ghost>Book the free diagnosis</BtnLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Other programs */}
      <section className="border-t border-[rgba(233,232,224,0.14)] bg-ink-2 py-14 md:py-20">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Eyebrow>The other programs</Eyebrow>
          <div className="mt-6 grid gap-px border border-[rgba(233,232,224,0.14)] bg-[rgba(233,232,224,0.14)] md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/programs/${o.slug}`} className="group flex flex-col gap-3 bg-ink-2 p-7 transition-colors hover:bg-ink-3">
                <span className="font-mono text-[0.7rem] tracking-[0.14em] text-steel">PROGRAM {o.no}</span>
                <h2 className="font-display text-[1.15rem] font-extrabold tracking-tight group-hover:text-signal">{o.title}</h2>
                <p className="text-[0.93rem] text-oi-mut">{o.teaser}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
