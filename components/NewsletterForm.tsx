"use client";
import { useState } from "react";

export default function NewsletterForm({ onPaper = false }: { onPaper?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) { setState("ok"); setMsg("You're in. First system lands this week."); setEmail(""); }
      else { setState("err"); setMsg(data.error || "Something broke. Try again."); }
    } catch {
      setState("err"); setMsg("Network error. Try again.");
    }
  }

  const inputCls = onPaper
    ? "bg-paper border-[rgba(20,17,11,0.18)] text-op placeholder:text-op-mut"
    : "bg-ink border-[rgba(233,232,224,0.18)] text-oi placeholder:text-oi-mut";

  return (
    <form onSubmit={submit} className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="nl-email">Email</label>
      <input
        id="nl-email" type="email" required value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className={`flex-1 rounded-[2px] border px-4 py-3 font-body text-[0.95rem] outline-none transition-colors focus:border-signal-deep ${inputCls}`}
      />
      <button type="submit" disabled={state === "busy"}
        className="rounded-[2px] border border-signal bg-signal px-6 py-3 font-mono text-[0.8rem] text-ink transition-all hover:-translate-y-0.5 hover:bg-signal-deep disabled:opacity-60">
        {state === "busy" ? "Joining…" : "Get one system a week"}
      </button>
      {msg && (
        <p role="status" className={`w-full font-mono text-[0.74rem] ${state === "ok" ? "text-signal" : onPaper ? "text-op-mut" : "text-oi-mut"} sm:basis-full`}>
          {msg}
        </p>
      )}
    </form>
  );
}
