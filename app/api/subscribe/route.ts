import { NextResponse } from "next/server";

// Klaviyo v3 list subscription. Set KLAVIYO_API_KEY + KLAVIYO_LIST_ID in env.
export async function POST(req: Request) {
  let email = "";
  try {
    const body = await req.json();
    email = String(body.email || "").trim();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "That email doesn't look right." }, { status: 400 });
  }

  const apiKey = process.env.KLAVIYO_API_KEY;
  const listId = process.env.KLAVIYO_LIST_ID;
  if (!apiKey || !listId) {
    // Not configured yet: fail honestly instead of pretending.
    return NextResponse.json({ error: "Signups open shortly. Email us and we'll add you by hand." }, { status: 503 });
  }

  const res = await fetch("https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/", {
    method: "POST",
    headers: {
      Authorization: `Klaviyo-API-Key ${apiKey}`,
      revision: "2024-10-15",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      data: {
        type: "profile-subscription-bulk-create-job",
        attributes: {
          profiles: {
            data: [{
              type: "profile",
              attributes: {
                email,
                subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
              },
            }],
          },
        },
        relationships: { list: { data: { type: "list", id: listId } } },
      },
    }),
  });

  if (res.status === 202) return NextResponse.json({ ok: true });
  console.error("klaviyo error", res.status, await res.text().catch(() => ""));
  return NextResponse.json({ error: "Signup failed on our side. Try again in a minute." }, { status: 500 });
}
