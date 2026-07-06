"use client";
import { useState } from "react";
import type { OfferKey } from "@/content/site";

// Posts the offer key to /api/checkout, which returns a Stripe Checkout url.
// If Stripe isn't configured yet, degrades to a message + contact path.
export default function CheckoutButton({ offer, label }: { offer: OfferKey; label: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function go() {
    setBusy(true); setErr("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offer }),
      });
      const data = await res.json();
      if (res.ok && data.url) { window.location.href = data.url; return; }
      setErr(data.error || "Checkout unavailable. Book a call instead.");
    } catch {
      setErr("Network error. Book a call instead.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button onClick={go} disabled={busy}
        className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-signal bg-signal px-6 py-3.5 font-mono text-[0.84rem] text-ink transition-all hover:-translate-y-0.5 hover:bg-signal-deep disabled:opacity-60">
        {busy ? "Opening secure checkout…" : label} <span aria-hidden="true">→</span>
      </button>
      {err && (
        <p role="alert" className="mt-3 font-mono text-[0.72rem] text-oi-mut">
          {err} <a className="text-signal underline underline-offset-2" href="/contact">Contact us</a>
        </p>
      )}
    </div>
  );
}
