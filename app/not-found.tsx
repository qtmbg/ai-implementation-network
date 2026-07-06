import { BtnLink, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-ink pb-24 pt-[9rem] md:pt-48">
      <div className="mx-auto max-w-site px-5 md:px-10">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,1.4rem+2.8vw,3.4rem)] font-black leading-[1.05] tracking-[-0.025em]">
          This page was handed over. Then it left.
        </h1>
        <p className="mt-5 max-w-[50ch] text-oi-mut">The address does not exist. The useful pages do:</p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <BtnLink href="/">Home</BtnLink>
          <BtnLink href="/pricing" ghost>Pricing</BtnLink>
          <BtnLink href="/contact" ghost>Contact</BtnLink>
        </div>
      </div>
    </section>
  );
}
