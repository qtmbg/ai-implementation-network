import { Eyebrow } from "./ui";

// Renders the real embed when a url is set in content/site.ts,
// otherwise a designed placeholder frame that looks intentional.
export default function VideoSlot({
  src, label, duration,
}: { src: string; label: string; duration: string }) {
  if (src) {
    return (
      <div className="overflow-hidden rounded-[3px] border border-[rgba(233,232,224,0.14)]">
        <div className="relative aspect-video">
          <iframe
            src={src} title={label} loading="lazy" allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="relative flex aspect-video flex-col items-center justify-center gap-4 overflow-hidden rounded-[3px] border border-[rgba(233,232,224,0.14)] bg-ink-2">
      <div aria-hidden="true" className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "linear-gradient(rgba(233,232,224,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(233,232,224,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(80% 80% at 50% 50%, #000 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(80% 80% at 50% 50%, #000 0%, transparent 75%)",
        }} />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-signal">
        <span className="ml-1 inline-block border-y-[10px] border-l-[16px] border-y-transparent border-l-signal" aria-hidden="true" />
      </div>
      <div className="relative text-center">
        <Eyebrow>{label}</Eyebrow>
        <p className="mt-2 font-mono text-[0.72rem] text-oi-mut">{duration} · recording in production</p>
      </div>
    </div>
  );
}
