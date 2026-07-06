import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(233,232,224,0.14)] bg-ink">
      <div className="mx-auto max-w-site px-5 py-14 md:px-10 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <b className="block font-display text-[clamp(1.5rem,1.2rem+1.6vw,2.2rem)] font-black tracking-tight text-oi">{site.name}</b>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-steel">{site.tagline}</span>
          </div>
          <div className="font-mono text-[0.74rem] leading-loose text-oi-mut md:text-right">
            Led by architects certified through Anthropic and OpenAI<br />
            <Link className="hover:text-signal" href="/contact">Book a diagnosis</Link> · <a className="hover:text-signal" href={`mailto:${site.email}`}>{site.email}</a> · <a className="hover:text-signal" href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a><br />
            <Link className="hover:text-signal" href="/privacy">Privacy</Link> · <Link className="hover:text-signal" href="/terms">Terms</Link>
          </div>
        </div>
        <p className="mt-10 border-t border-[rgba(233,232,224,0.1)] pt-6 font-mono text-[0.7rem] text-steel">
          Built to hand over. Then leave. © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
