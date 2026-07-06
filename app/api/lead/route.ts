import { NextResponse } from "next/server";

// Lead form -> your inbox via Resend (resend.com, free tier is enough).
// Env: RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL (a verified domain sender).
export async function POST(req: Request) {
  let p: Record<string, string> = {};
  try {
    p = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const { problem = "", timeline = "", budget = "", team = "", email = "" } = p;
  if (!problem || !email) return NextResponse.json({ error: "Missing fields." }, { status: 400 });
  if (problem.length > 5000) return NextResponse.json({ error: "Message too long." }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!key || !to || !from) {
    return NextResponse.json(
      { error: "The form is not wired up yet." },
      { status: 503 }
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Lead: ${budget} / ${timeline}`,
      text: `Problem:\n${problem}\n\nTimeline: ${timeline}\nBudget: ${budget}\nTeam: ${team}\nEmail: ${email}\n`,
    }),
  });

  if (res.ok) return NextResponse.json({ ok: true });
  console.error("resend error", res.status, await res.text().catch(() => ""));
  return NextResponse.json({ error: "Delivery failed. Email us directly instead." }, { status: 500 });
}
