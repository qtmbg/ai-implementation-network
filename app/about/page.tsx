import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import VideoSlot from "@/components/VideoSlot";
import { BtnLink, SectionHead, Eyebrow } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "A lead architect who owns your build end to end, backed by a network of specialists brought in per engagement. Certified through Anthropic and OpenAI. Built to hand over, then leave.",
};

const principles = [
  { h: "The exit is the product", p: "Every engagement is designed backwards from the day we leave. If a decision makes you more dependent on us, it is the wrong decision, even when it would be profitable for us." },
  { h: "Small scope, short loops", p: "Big AI projects die of their own weight. We scope tight, demo weekly, and treat week three as a checkpoint with teeth: pivot or stop." },
  { h: "Operators over users", p: "We do not build for a company. We build for the named person who will run the system, and we train them until they can change it without us." },
  { h: "Boring wins", p: "If a rule solves it, we write a rule. A language model has to earn its place in the build. Cleverness is a cost, not a feature." },
  { h: "No free work", p: "The diagnosis call is a conversation, and it is free. Everything that produces a deliverable has a price. That discipline protects you too: advice that costs nothing is worth what it costs." },
  { h: "Honest about fit", p: "If your best move is deleting two reports and writing one automation, that is the recommendation you will get, and the engagement ends there." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink pb-16 pt-[7.5rem] md:pb-24 md:pt-36">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <Eyebrow>About</Eyebrow>
              <h1 className="mt-4 max-w-[18ch] font-display text-[clamp(2.1rem,1.3rem+3.4vw,3.7rem)] font-black leading-[1.04] tracking-[-0.025em]">
                One architect owns your build. The network backs them.
              </h1>
              <p className="mt-6 max-w-[54ch] text-[1.08rem] leading-relaxed text-oi-mut">
                This is not an agency with layers. A lead architect runs your engagement end to end: the diagnosis, the build, the training, the handover. When your problem needs a specialist, one is brought in from the network for exactly that piece. You always know who is building, and you work with them directly.
              </p>
              <p className="mt-4 max-w-[54ch] text-oi-mut">
                We come from brand and strategy before we come from code, which means we care about the same thing you do: the outcome your team can feel, not the cleverness of the tooling.
              </p>
              {/* TODO: add real credibility markers here when ready (press, past clients
                  who agreed to be named, talks). Nothing invented, ever. */}
            </Reveal>
            <Reveal delay={120}>
              <VideoSlot src={site.video.aboutIntro} label="Meet the lead architect" duration="0:60" />
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {["Anthropic", "OpenAI"].map((c) => (
                  <div key={c} className="flex items-center justify-between rounded-[3px] border border-[rgba(233,232,224,0.14)] px-5 py-4">
                    <b className="font-display text-[1.02rem] font-bold">{c}</b>
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-signal">Certified</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 text-op md:py-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead onPaper eyebrow="How we work" title="Six principles. They cost us revenue. They earn your trust." />
          </Reveal>
          <Reveal>
            <div className="grid gap-px border border-[rgba(20,17,11,0.14)] bg-[rgba(20,17,11,0.14)] sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((pr, i) => (
                <div key={pr.h} className="bg-paper p-7">
                  <span className="font-mono text-[0.7rem] tracking-[0.14em] text-[#7d8479]">0{i + 1}</span>
                  <h2 className="mb-2.5 mt-2 font-display text-[1.1rem] font-extrabold tracking-tight">{pr.h}</h2>
                  <p className="text-[0.93rem] text-op-mut">{pr.p}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 md:py-24">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <div className="max-w-[64ch]">
              <Eyebrow>Next step</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.7rem,1.3rem+1.8vw,2.6rem)] font-extrabold tracking-tight">Bring us the process that frustrates you most.</h2>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <BtnLink href="/contact">Book the free diagnosis</BtnLink>
                <BtnLink href="/pricing" ghost>See pricing</BtnLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
