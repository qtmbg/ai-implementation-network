import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Terms", robots: { index: false } };

// TODO: have this reviewed for your jurisdiction before heavy marketing spend.
export default function Terms() {
  return (
    <section className="bg-ink pb-24 pt-[8.5rem]">
      <div className="mx-auto max-w-[760px] px-5 md:px-8">
        <h1 className="font-display text-[clamp(1.8rem,1.4rem+2vw,2.8rem)] font-black tracking-tight">Terms</h1>
        <div className="mt-8 flex flex-col gap-5 text-oi-mut [&_h2]:mt-4 [&_h2]:font-display [&_h2]:text-[1.15rem] [&_h2]:font-bold [&_h2]:text-oi">
          <h2>What you are buying</h2>
          <p>The AI Opportunity Audit, the Team Enablement Day, and Implementation Sprint deposits are described on the pricing page. Sprints themselves run under a written scoping document, signed by both sides, which sets the exact scope, price, timeline, and payment schedule. Where this page and a signed scoping document differ, the scoping document wins.</p>
          <h2>Refunds</h2>
          <p>Sprint deposits are refundable in full until the scoping document is signed. Audits are refundable before the first working session. The week-three rule applies to sprints: if the system is not visibly working by week three, we pivot or stop, and unused sprint fees are returned.</p>
          <h2>Ownership</h2>
          <p>On handover and final payment, the code, documentation, and configurations built for you belong to you. We keep the right to reuse general methods, patterns, and non-confidential learnings.</p>
          <h2>Confidentiality</h2>
          <p>Your data, access, and internal information stay confidential, during and after the engagement. We sign NDAs when asked.</p>
          <h2>What we are not</h2>
          <p>We build systems and train operators. We are not your lawyers, accountants, or compliance officers, and nothing here or in an engagement is legal, financial, or regulatory advice.</p>
          <p className="font-mono text-[0.74rem] text-steel">Last updated: July 2026 · Contact: {site.email}</p>
        </div>
      </div>
    </section>
  );
}
