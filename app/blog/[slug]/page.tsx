import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { BtnLink, Eyebrow } from "@/components/ui";
import { posts, type Block } from "@/content/posts";
import { site } from "@/content/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) return {};
  return { title: p.title, description: p.dek, openGraph: { type: "article", title: p.title, description: p.dek } };
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "h2":
      return <h2 className="mb-4 mt-10 font-display text-[clamp(1.25rem,1.1rem+0.8vw,1.6rem)] font-extrabold tracking-tight">{b.text}</h2>;
    case "ul":
      return (
        <ul className="my-5 flex flex-col gap-3">
          {b.items.map((i) => (
            <li key={i} className="relative pl-6 text-oi-mut before:absolute before:left-0 before:top-[0.65em] before:h-px before:w-3 before:bg-steel">{i}</li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside className="my-8 rounded-[2px] border-l-2 border-signal bg-ink-2 px-6 py-5 text-oi">
          {b.text}
        </aside>
      );
    default:
      return <p className="my-5 text-oi-mut">{b.text}</p>;
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <>
      <article className="bg-ink pb-16 pt-[7.5rem] md:pb-20 md:pt-36">
        <div className="mx-auto max-w-[760px] px-5 md:px-8">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-steel">
            {new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {p.minutes} min read
          </span>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,1.3rem+2.8vw,3.1rem)] font-black leading-[1.05] tracking-[-0.025em]">{p.title}</h1>
          <p className="mt-5 border-l-2 border-[rgba(233,232,224,0.2)] pl-5 text-[1.08rem] text-oi-mut">{p.dek}</p>
          <div className="mt-10">
            {p.blocks.map((b, i) => <BlockView key={i} b={b} />)}
          </div>
        </div>
      </article>

      <section className="border-t border-[rgba(233,232,224,0.14)] bg-ink-2 py-14">
        <div className="mx-auto max-w-[760px] px-5 md:px-8">
          <Eyebrow>{site.newsletter.name}</Eyebrow>
          <h2 className="mt-3 font-display text-[1.4rem] font-extrabold tracking-tight">One system like this, every week.</h2>
          <div className="mt-5"><NewsletterForm /></div>
        </div>
      </section>

      <section className="bg-ink py-14">
        <div className="mx-auto max-w-[760px] px-5 md:px-8">
          <Eyebrow>Keep reading</Eyebrow>
          <div className="mt-5 flex flex-col">
            {others.map((o) => (
              <Link key={o.slug} href={`/blog/${o.slug}`} className="group border-t border-[rgba(233,232,224,0.14)] py-5 last:border-b">
                <h3 className="font-display text-[1.1rem] font-extrabold tracking-tight group-hover:text-signal">{o.title}</h3>
                <p className="mt-1.5 text-[0.92rem] text-oi-mut">{o.dek}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8"><BtnLink href="/contact" ghost>Have this problem? Talk to us</BtnLink></div>
        </div>
      </section>
    </>
  );
}
