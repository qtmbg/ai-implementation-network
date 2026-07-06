import Link from "next/link";
import Reveal from "@/components/Reveal";
import VideoSlot from "@/components/VideoSlot";
import NewsletterForm from "@/components/NewsletterForm";
import { BtnLink, Eyebrow, SectionHead, Stamp } from "@/components/ui";
import { site, offers, faq } from "@/content/site";
import { programs } from "@/content/programs";
import { posts } from "@/content/posts";

const phases = [
  { no: "01", h: "Diagnosis", p: "One free call. We find the single process quietly costing you the most, and the ones not worth touching yet. Honesty over upsell: if AI is the wrong tool here, we will say so.", d: "A written read of what to fix first, and what to leave alone." },
  { no: "02", h: "Scope", p: "We fix the target, the inputs, and the definition of done, then set a timeline and a fixed price. If it cannot be scoped small, we do not start it.", d: "A tight spec with a fixed price and a date." },
  { no: "03", h: "Build", p: "We build the working system against your real data and your real tools. Short loops, so you see it running every week and can steer while it is cheap to steer.", d: "Software that runs, reviewed weekly, in your hands." },
  { no: "04", h: "Handover", p: "We train the one or two people who will run it, in plain language, until they can operate and change it without us in the room. Adoption is built in, because they helped shape it.", d: "The code, the docs, and operators who own it." },
  { no: "05", h: "Exit", p: "We leave. The system is yours, running on your infrastructure. No dependency, no mandatory retainer. If you want us back for the next problem, you know where to find us.", d: "A clean handover and your independence.", exit: true },
];

export default function Home() {
  const latest = posts.slice(0, 3);
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="bp-grid relative overflow-hidden bg-ink pb-16 pt-[7.5rem] md:pb-24 md:pt-40">
        <div className="relative z-10 mx-auto max-w-site px-5 md:px-10">
          <div className="rise rise-1 mb-9 flex flex-wrap gap-x-8 gap-y-1 border-b border-[rgba(233,232,224,0.14)] pb-5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-steel">
            <span>DOC · AI IMPLEMENTATION</span>
            <span>SCOPE: <b className="font-medium text-oi-mut">DIAGNOSE → BUILD → HAND OVER → EXIT</b></span>
            <span className="hidden sm:inline">STATUS: <b className="font-medium text-oi-mut">TAKING SPRINTS</b></span>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="rise rise-2 max-w-[16ch] font-display text-[clamp(2.4rem,1.2rem+5.6vw,4.9rem)] font-black leading-[1.02] tracking-[-0.03em]">
                AI that <span className="text-signal">ships</span>, and a team that can run it without us.
              </h1>
              <p className="rise rise-3 mt-7 max-w-[50ch] text-[clamp(1.1rem,1rem+0.5vw,1.3rem)] leading-relaxed text-oi-mut">
                We find the one process quietly costing you weeks. We build the system that fixes it against your real data. We train the people who will run it. Then we leave.
              </p>
              <div className="rise rise-4 mt-9 flex flex-wrap gap-3.5">
                <BtnLink href="/pricing">See pricing</BtnLink>
                <BtnLink href="/contact" ghost>Book a free diagnosis call</BtnLink>
              </div>
            </div>
            <div className="rise rise-4">
              <VideoSlot src={site.video.heroVsl} label="Watch: what we build, in 90 seconds" duration="1:30" />
            </div>
          </div>

          <div className="rise rise-5 mt-14 grid gap-5 border-t border-[rgba(233,232,224,0.14)] pt-6 sm:grid-cols-3">
            {[
              ["What you get", "Working software, not slides."],
              ["What changes", "Your team can run it and change it."],
              ["Who builds", "Architects certified through Anthropic and OpenAI."],
            ].map(([k, v]) => (
              <div key={k}>
                <b className="mb-1.5 block font-mono text-[0.66rem] uppercase tracking-[0.16em] text-steel">{k}</b>
                <span className="text-[0.96rem] text-oi">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OFFER LINE ============ */}
      <section className="border-y border-[rgba(20,17,11,0.14)] bg-paper text-op">
        <div className="mx-auto flex max-w-site flex-wrap items-baseline gap-x-5 gap-y-2 px-5 py-8 md:px-10 md:py-10">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[#7d8479]">The offer, in one line</span>
          <span className="font-display text-[clamp(1.15rem,0.9rem+1.3vw,1.7rem)] font-bold leading-tight tracking-tight">
            Diagnosis, a build, a handover, and an <em className="not-italic text-signal-deep">exit</em>. Any industry.
          </span>
        </div>
      </section>

      {/* ============ PROBLEM ============ */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead
              eyebrow="The situation"
              title="Your team knows AI matters. Nobody has the hours to make it real."
              lede="Every week there is a demo, a vendor, a threadful of ideas. Meanwhile the actual work still runs on copy-paste, tribal knowledge, and people doing by hand what a system should do while they sleep. The gap is not curiosity. It is a working system, in your hands, that your people trust."
            />
          </Reveal>
          <Reveal>
            <div className="max-w-[64ch]">
              <p className="text-oi">Three things usually go wrong:</p>
              <ul className="mt-5 flex flex-col gap-3">
                {[
                  "Off-the-shelf tools assume a workflow you do not have, so they sit unused after the first month.",
                  "A generic training day feels good and changes nothing. People revert to old habits inside two weeks.",
                  "Building in-house stalls, because the one person who could do it gets pulled onto the next fire.",
                ].map((t) => (
                  <li key={t} className="relative pl-6 text-oi-mut before:absolute before:left-0 before:top-[0.65em] before:h-px before:w-3 before:bg-steel">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section id="process" className="bg-ink-2 py-20 md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead
              eyebrow="How it works"
              title="Five steps. The last one is us leaving."
              lede="Fixed scope, short loops, and a real handover. You are buying a system and the ability to run it, not our ongoing presence."
            />
          </Reveal>
          <Reveal>
            <div className="grid gap-px border border-[rgba(233,232,224,0.14)] bg-[rgba(233,232,224,0.14)]">
              {phases.map((ph) => (
                <div key={ph.no} className={`grid gap-4 p-6 sm:grid-cols-[auto_1fr] sm:gap-x-7 md:p-8 ${ph.exit ? "bg-ink-3" : "bg-ink-2"}`}>
                  <span className={`h-fit w-fit rounded-[2px] border px-2.5 py-1.5 font-mono text-[0.8rem] tracking-widest ${ph.exit ? "border-signal text-signal" : "border-[rgba(233,232,224,0.14)] text-steel"}`}>{ph.no}</span>
                  <div>
                    <h3 className={`font-display text-[clamp(1.2rem,1.05rem+0.6vw,1.5rem)] font-extrabold tracking-tight ${ph.exit ? "text-signal" : ""}`}>{ph.h}</h3>
                    <p className="mt-2.5 max-w-[58ch] text-oi-mut">{ph.p}</p>
                    <p className="mt-4 font-mono text-[0.76rem] text-oi"><b className="mr-2 font-medium uppercase tracking-[0.14em] text-steel">You get</b>{ph.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex justify-end"><Stamp /></div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROGRAM TEASERS ============ */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead eyebrow="Three ways this pays for itself" title="Pick the one that sounds like your Monday." />
          </Reveal>
          <Reveal>
            <div className="grid gap-px border border-[rgba(233,232,224,0.14)] bg-[rgba(233,232,224,0.14)] md:grid-cols-3">
              {programs.map((p) => (
                <Link key={p.slug} href={`/programs/${p.slug}`} className="group flex flex-col gap-4 bg-ink p-7 transition-colors hover:bg-ink-2 md:p-8">
                  <span className="font-mono text-[0.7rem] tracking-[0.14em] text-steel">PROGRAM {p.no}</span>
                  <h3 className="font-display text-[1.2rem] font-extrabold leading-snug tracking-tight">{p.title}</h3>
                  <p className="flex-1 text-[0.95rem] text-oi-mut">{p.teaser}</p>
                  <p className="border-t border-[rgba(233,232,224,0.14)] pt-4 font-mono text-[0.8rem] text-oi">
                    <b className="mb-1.5 block text-[0.64rem] uppercase tracking-widest text-signal">Becomes</b>{p.outcome}
                  </p>
                  <span className="inline-flex gap-2 font-mono text-[0.76rem] text-steel transition-all group-hover:gap-3 group-hover:text-signal">Read the full build <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PRICING TEASER ============ */}
      <section className="bg-paper py-20 text-op md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead
              onPaper eyebrow="Three ways in"
              title="Fixed prices. Known before we start."
              lede="No hourly billing, no scope creep, no invoice surprises. The diagnosis call is free. Everything after it has a number on it."
            />
          </Reveal>
          <Reveal>
            <div className="grid gap-px border border-[rgba(20,17,11,0.14)] bg-[rgba(20,17,11,0.14)] md:grid-cols-3">
              {offers.map((o) => (
                <div key={o.key} className="flex flex-col gap-3 bg-paper p-7 md:p-8">
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal-deep">{o.kicker}</span>
                  <h3 className="font-display text-[1.25rem] font-extrabold tracking-tight">{o.name}</h3>
                  <p className="font-mono"><b className="text-[1.5rem] font-semibold tracking-tight">{o.price}</b> <span className="text-[0.74rem] text-op-mut">{o.unit}</span></p>
                  <p className="flex-1 text-[0.94rem] text-op-mut">{o.summary}</p>
                </div>
              ))}
            </div>
            <div className="mt-9"><BtnLink href="/pricing">See full pricing and buy</BtnLink></div>
          </Reveal>
        </div>
      </section>

      {/* ============ WRITING TEASER ============ */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead eyebrow="From the field" title="What we learn building these, written down." />
          </Reveal>
          <Reveal>
            <div className="grid gap-px border border-[rgba(233,232,224,0.14)] bg-[rgba(233,232,224,0.14)] md:grid-cols-3">
              {latest.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col gap-3 bg-ink p-7 transition-colors hover:bg-ink-2">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-steel">{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · {post.minutes} min</span>
                  <h3 className="font-display text-[1.15rem] font-extrabold leading-snug tracking-tight group-hover:text-signal">{post.title}</h3>
                  <p className="flex-1 text-[0.93rem] text-oi-mut">{post.dek}</p>
                  <span className="font-mono text-[0.76rem] text-steel group-hover:text-signal">Read <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section className="border-y border-[rgba(233,232,224,0.14)] bg-ink-2 py-16 md:py-20">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <div className="max-w-[68ch]">
              <Eyebrow>{site.newsletter.name}</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.6rem,1.2rem+1.8vw,2.4rem)] font-extrabold tracking-tight">Not ready to buy? Steal our systems instead.</h2>
              <p className="mt-4 text-oi-mut">{site.newsletter.pitch}</p>
              <div className="mt-7"><NewsletterForm /></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead center eyebrow="Straight answers" title="The questions worth asking first." />
          </Reveal>
          <Reveal>
            <div className="mx-auto max-w-[820px]">
              {faq.map((f) => (
                <details key={f.q} className="qa border-t border-[rgba(233,232,224,0.14)] py-1 last:border-b">
                  <summary className="relative cursor-pointer list-none py-5 pr-10 font-display text-[clamp(1.02rem,0.98rem+0.3vw,1.2rem)] font-semibold tracking-tight">{f.q}</summary>
                  <p className="max-w-[70ch] pb-6 text-oi-mut">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="bg-paper py-20 text-op md:py-24">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <div className="max-w-[70ch]">
              <Eyebrow onPaper>Start here</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2.4vw,3rem)] font-extrabold tracking-tight">One call. We find out if there is a system worth building.</h2>
              <p className="mt-5 text-op-mut">The first call is a diagnosis, not a pitch. Come with the process that frustrates you most. You will leave with a straight read on whether AI is the right tool, and what to do first if it is.</p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <BtnLink href="/contact">Book the free diagnosis</BtnLink>
                <BtnLink href="/pricing" ghost onPaper>Skip the call, buy the audit</BtnLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
