import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import LeadForm from "@/components/LeadForm";
import { SectionHead } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 30-minute diagnosis call, or write first. Come with the process that frustrates you most.",
};

export default function ContactPage() {
  return (
    <section className="bg-paper pb-20 pt-[7.5rem] text-op md:pb-28 md:pt-36">
      <div className="mx-auto max-w-site px-5 md:px-10">
        <Reveal>
          <SectionHead
            onPaper
            eyebrow="Start here"
            title="One call. We find out if there is a system worth building."
            lede="The first call is a diagnosis, not a pitch. Come with the process that frustrates you most. You will leave with a straight read on whether AI is the right tool, and what to do first if it is."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <div className="rounded-[3px] border border-[rgba(20,17,11,0.14)] bg-paper-2 p-7 md:p-9">
              <h2 className="font-display text-[1.3rem] font-extrabold tracking-tight">Book the diagnosis call</h2>
              <p className="mt-3 text-[0.96rem] text-op-mut">
                30 minutes. Free. If we are not a fit, we will tell you on the call and point you somewhere better. No follow-up sequence, no pressure.
              </p>
              <a
                href={site.calendly} target="_blank" rel="noopener"
                className="mt-7 inline-flex items-center gap-2 rounded-[2px] border border-signal bg-signal px-6 py-3 font-mono text-[0.82rem] text-ink transition-all hover:-translate-y-0.5 hover:bg-signal-deep"
              >
                Open the calendar <span aria-hidden="true">→</span>
              </a>
              <p className="mt-6 font-mono text-[0.72rem] text-[#7d8479]">
                Prefer to write first? Use the form. Every message is read by the architect, not a bot.
              </p>
              <p className="mt-2 font-mono text-[0.72rem] text-[#7d8479]">
                Direct: <a className="underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <LeadForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
