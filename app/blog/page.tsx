import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import NewsletterForm from "@/components/NewsletterForm";
import { SectionHead, Eyebrow } from "@/components/ui";
import { posts } from "@/content/posts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Writing",
  description: "What we learn building AI systems inside real companies, written down. Ownership, audits, sequencing, and the mistakes that kill pilots.",
};

export default function BlogIndex() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <section className="bg-ink pb-14 pt-[7.5rem] md:pb-20 md:pt-36">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <SectionHead
              eyebrow="Writing"
              title="What we learn building these, written down."
              lede="Field notes from real implementations. No tool roundups, no hype cycles. The patterns that decide whether a system lives or dies inside a company."
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-20 md:pb-28">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Reveal>
            <div className="max-w-[860px]">
              {sorted.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group block border-t border-[rgba(233,232,224,0.14)] py-8 last:border-b">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-steel">
                    {new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {p.minutes} min read
                  </span>
                  <h2 className="mt-2.5 font-display text-[clamp(1.3rem,1.1rem+1vw,1.8rem)] font-extrabold tracking-tight transition-colors group-hover:text-signal">{p.title}</h2>
                  <p className="mt-2.5 max-w-[68ch] text-oi-mut">{p.dek}</p>
                  <span className="mt-4 inline-flex gap-2 font-mono text-[0.76rem] text-steel transition-all group-hover:gap-3 group-hover:text-signal">Read <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-[rgba(233,232,224,0.14)] bg-ink-2 py-16 md:py-20">
        <div className="mx-auto max-w-site px-5 md:px-10">
          <Eyebrow>{site.newsletter.name}</Eyebrow>
          <h2 className="mt-4 max-w-[24ch] font-display text-[clamp(1.5rem,1.2rem+1.6vw,2.2rem)] font-extrabold tracking-tight">Get the next one in your inbox.</h2>
          <p className="mt-3 max-w-[60ch] text-oi-mut">{site.newsletter.pitch}</p>
          <div className="mt-6"><NewsletterForm /></div>
        </div>
      </section>
    </>
  );
}
