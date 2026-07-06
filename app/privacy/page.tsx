import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

// TODO: have this reviewed for your jurisdiction before heavy marketing spend.
// It is honest and minimal, which is the right starting point.
export default function Privacy() {
  return (
    <section className="bg-ink pb-24 pt-[8.5rem]">
      <div className="mx-auto max-w-[760px] px-5 md:px-8">
        <h1 className="font-display text-[clamp(1.8rem,1.4rem+2vw,2.8rem)] font-black tracking-tight">Privacy</h1>
        <div className="mt-8 flex flex-col gap-5 text-oi-mut [&_h2]:mt-4 [&_h2]:font-display [&_h2]:text-[1.15rem] [&_h2]:font-bold [&_h2]:text-oi">
          <p>Plain language, because that is how we do everything else.</p>
          <h2>What we collect</h2>
          <p>If you fill the contact form: what you wrote, your email, your stated timeline and budget. If you join the newsletter: your email. If you buy something: Stripe processes your payment and shares your name, email, and billing details with us. We never see your card number.</p>
          <h2>What we do with it</h2>
          <p>Reply to you, deliver what you bought, and send the newsletter you asked for. Nothing else. We do not sell, rent, or trade your data, ever.</p>
          <h2>Who touches it</h2>
          <p>Stripe (payments), Klaviyo (email list), Resend (form delivery), Vercel (hosting). Each under their own privacy terms.</p>
          <h2>Your controls</h2>
          <p>Unsubscribe with one click in any email. Want your data deleted? Write to <a className="text-signal underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a> and it is done within 30 days.</p>
          <h2>Cookies</h2>
          <p>This site sets no tracking cookies of its own. Stripe sets what it needs during checkout to prevent fraud.</p>
          <p className="font-mono text-[0.74rem] text-steel">Last updated: July 2026 · Contact: {site.email}</p>
        </div>
      </div>
    </section>
  );
}
