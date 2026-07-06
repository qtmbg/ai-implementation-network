import type { Metadata } from "next";
import { BtnLink, Eyebrow, Stamp } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Payment received",
  robots: { index: false },
};

const steps = [
  { k: "Within minutes", v: "Stripe sends your receipt and invoice to the email you used at checkout." },
  { k: "Within one business day", v: "You get a scheduling email from us to book your kickoff session." },
  { k: "Before kickoff", v: "A short intake form so the first session starts from your reality, not from zero." },
];

export default function SuccessPage() {
  return (
    <section className="bg-ink pb-24 pt-[8.5rem] md:pt-44">
      <div className="mx-auto max-w-site px-5 md:px-10">
        <div className="max-w-[64ch]">
          <Eyebrow>Order confirmed</Eyebrow>
          <h1 className="mt-4 font-display text-[clamp(2rem,1.4rem+2.8vw,3.4rem)] font-black leading-[1.05] tracking-[-0.025em]">
            Received. The clock starts now, on our side.
          </h1>
          <p className="mt-5 text-[1.05rem] text-oi-mut">
            Thank you. Here is exactly what happens next, so nothing is a mystery:
          </p>
          <div className="mt-8 grid gap-5">
            {steps.map((s) => (
              <div key={s.k} className="rounded-[2px] border border-[rgba(233,232,224,0.14)] bg-ink-2 px-6 py-5">
                <b className="mb-1 block font-mono text-[0.64rem] uppercase tracking-[0.16em] text-signal">{s.k}</b>
                <span className="text-oi">{s.v}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 font-mono text-[0.76rem] text-oi-mut">
            Nothing arrived within a business day? Write to <a className="text-signal underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a> and it gets fixed the same day.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <BtnLink href="/blog" ghost>Read while you wait</BtnLink>
            <Stamp />
          </div>
        </div>
      </div>
    </section>
  );
}
