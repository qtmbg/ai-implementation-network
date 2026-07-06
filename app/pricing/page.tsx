import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CheckoutButton from "@/components/CheckoutButton";
import { BtnLink, SectionHead, Eyebrow } from "@/components/ui";
import { offers } from "@/content/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Fixed prices, known before we start. Audit $1,490. Team day $3,900. Implementation sprints from $9,500, quoted exactly after the audit.",
};

const compare = [
  { k: "Not a training", h: "Slides fade in two weeks", p: "A course teaches ideas. You end up with notes and no new capability. Here, working software is the deliverable and the training happens on the real thing your people will use." },
  { k: "Not a consultancy", h: "Advice that needs more advice", p: "Strategy decks create dependency by design. The value walks out with the consultant. Here, the value stays as a system your team owns, and we are built to leave." },
  { k: "What it is", h: "A build and a clean exit", p: "We diagnose, scope tight, build against your real data, train your operators, and hand it over. You keep the code and the ability to run and change it. Then we are gone.", mine: true },
];

const pricingFaq = [
  { q: "What happens right after I pay?", a: "You get a receipt from Stripe immediately, and a scheduling email within one business day to book your kickoff session. The audit starts within a week; sprint slots are confirmed with a start date when the deposit lands." },
  { q: "Is the deposit refundable?", a: "Yes, until your sprint's scoping is signed. After scoping, it converts into the first payment of the fixed quote. If we decide during scoping that the build is not worth doing, the deposit is returned in full." },
  { q: "Why is the audit paid when the diagnosis call is free?", a: "The call is a conversation. The audit is work: sessions with your team, a process map, ranked opportunities, and a build-ready spec. We do not do free work, and you would not trust a roadmap that cost nothing." },
  { q: "Do you offer payment terms on sprints?", a: "Yes. Sprints are typically split: deposit to reserve, a payment at midpoint demo, and the balance at handover. Exact terms are in the scoping document you sign before anything starts." },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-ink pb-14 pt-[7.5rem] md:pb-20 md:pt-36">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead
              eyebrow="Pricing"
              title="Fixed prices. Known before we start."
              lede="No hourly billing, no scope creep, no invoice surprises. The diagnosis call is free. Everything after it has a number on it, in writing, before work begins."
            />
          </Reveal>
        </div>
      </section>

      {/* Offer ladder */}
      <section className="bg-ink pb-20 md:pb-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <div className="grid gap-px border border-[rgba(233,232,224,0.14)] bg-[rgba(233,232,224,0.14)] lg:grid-cols-3">
              {offers.map((o) => (
                <div key={o.key} className={`flex flex-col gap-4 p-7 md:p-9 ${o.key === "deposit" ? "bg-ink-2" : "bg-ink"}`}>
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal">{o.kicker}</span>
                  <h2 className="font-display text-[1.4rem] font-extrabold tracking-tight">{o.name}</h2>
                  <p className="font-mono">
                    <b className="text-[1.9rem] font-semibold tracking-tight text-oi">{o.price}</b>
                    <span className="ml-2 text-[0.74rem] text-oi-mut">{o.unit}</span>
                  </p>
                  <p className="text-[0.95rem] text-oi-mut">{o.summary}</p>
                  <ul className="mt-1 flex flex-1 flex-col gap-2.5 border-t border-[rgba(233,232,224,0.14)] pt-5">
                    {o.includes.map((i) => (
                      <li key={i} className="relative pl-6 text-[0.92rem] text-oi before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-3 before:bg-signal">{i}</li>
                    ))}
                  </ul>
                  <p className="font-mono text-[0.72rem] text-steel">{o.note}</p>
                  <CheckoutButton offer={o.key} label={o.cta} />
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-[70ch] font-mono text-[0.74rem] leading-relaxed text-oi-mut">
              Payments are handled by Stripe. Card, Apple Pay, Google Pay. You receive an invoice automatically.
              Prefer a call before paying? <a className="text-signal underline underline-offset-2" href="/contact">Book the free diagnosis</a>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Guarantee */}
      <section className="border-y border-[rgba(20,17,11,0.14)] bg-paper py-16 text-op md:py-20">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-[auto_1fr]">
              <div className="rotate-[-3deg] rounded-[3px] border-2 border-signal-deep px-6 py-4 font-mono uppercase text-signal-deep">
                <b className="block text-[1rem] font-semibold tracking-[0.14em]">Week-three rule</b>
                <span className="text-[0.62rem] tracking-[0.2em]">Pivot or stop</span>
              </div>
              <div className="max-w-[68ch]">
                <h2 className="font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)] font-extrabold tracking-tight">You only pay for work that is moving.</h2>
                <p className="mt-4 text-op-mut">
                  Every sprint runs on weekly working demos. If the system is not visibly working by week three, we pivot the approach or stop the engagement, and unused sprint fees are returned. This is in the scoping document you sign, not just on this page. Tight scope and short loops make failure cheap and visible, which is exactly how it should be.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead eyebrow="What this is not" title="Three things people buy that quietly fail. This is none of them." />
          </Reveal>
          <Reveal>
            <div className="grid gap-px border border-[rgba(233,232,224,0.14)] bg-[rgba(233,232,224,0.14)] md:grid-cols-3">
              {compare.map((c) => (
                <div key={c.k} className={`p-7 md:p-8 ${c.mine ? "bg-paper text-op" : "bg-ink"}`}>
                  <span className={`font-mono text-[0.68rem] uppercase tracking-[0.16em] ${c.mine ? "text-signal-deep" : "text-steel"}`}>{c.k}</span>
                  <h3 className="mb-3 mt-3 font-display text-[1.15rem] font-extrabold tracking-tight">{c.h}</h3>
                  <p className={`text-[0.94rem] ${c.mine ? "text-op-mut" : "text-oi-mut"}`}>{c.p}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="bg-ink-2 py-20 md:py-24">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <Eyebrow>Money questions</Eyebrow>
            <div className="mt-6 max-w-[820px]">
              {pricingFaq.map((f) => (
                <details key={f.q} className="qa border-t border-[rgba(233,232,224,0.14)] py-1 last:border-b">
                  <summary className="relative cursor-pointer list-none py-5 pr-10 font-display text-[1.05rem] font-semibold tracking-tight">{f.q}</summary>
                  <p className="max-w-[70ch] pb-6 text-oi-mut">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-10"><BtnLink href="/contact" ghost>Still unsure? Book the free diagnosis</BtnLink></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
