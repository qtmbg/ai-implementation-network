"use client";
import { useState } from "react";

const inputCls = "w-full rounded-[2px] border border-[rgba(20,17,11,0.18)] bg-paper px-4 py-3 font-body text-[0.95rem] text-op outline-none transition-colors placeholder:text-op-mut focus:border-signal-deep";
const labelCls = "mb-2 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#7d8479]";

export default function LeadForm() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const payload = Object.fromEntries(f.entries());
    setState("busy"); setMsg("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) { setState("ok"); setMsg("Received. You'll hear back within one business day."); (e.target as HTMLFormElement).reset(); }
      else { setState("err"); setMsg(data.error || "Something broke. Email us directly instead."); }
    } catch {
      setState("err"); setMsg("Network error. Email us directly instead.");
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <div>
        <label className={labelCls} htmlFor="lf-problem">What problem are you trying to solve?</label>
        <textarea id="lf-problem" name="problem" required rows={4} className={inputCls}
          placeholder="The process that frustrates you most, in your own words." />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="lf-timeline">When do you need this working?</label>
          <select id="lf-timeline" name="timeline" required defaultValue="" className={inputCls}>
            <option value="" disabled>Choose one</option>
            <option>As soon as possible</option>
            <option>Within 1 to 3 months</option>
            <option>This quarter, no rush</option>
            <option>Exploring, no date yet</option>
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="lf-budget">Budget ballpark</label>
          <select id="lf-budget" name="budget" required defaultValue="" className={inputCls}>
            <option value="" disabled>Choose a band</option>
            <option>Under $10k</option>
            <option>$10k to $30k</option>
            <option>$30k to $75k</option>
            <option>$75k and up</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="lf-team">Team size and technical maturity</label>
        <input id="lf-team" name="team" required className={inputCls}
          placeholder="e.g. 12 people, no engineers, one operator willing to learn" />
      </div>
      <div>
        <label className={labelCls} htmlFor="lf-email">Your email</label>
        <input id="lf-email" name="email" type="email" required className={inputCls} placeholder="you@company.com" />
      </div>
      <button type="submit" disabled={state === "busy"}
        className="self-start rounded-[2px] border border-signal bg-signal px-6 py-3 font-mono text-[0.82rem] text-ink transition-all hover:-translate-y-0.5 hover:bg-signal-deep disabled:opacity-60">
        {state === "busy" ? "Sending…" : "Send and request a call →"}
      </button>
      {msg && <p role="status" className={`font-mono text-[0.74rem] ${state === "ok" ? "text-signal-deep" : "text-op-mut"}`}>{msg}</p>}
    </form>
  );
}
