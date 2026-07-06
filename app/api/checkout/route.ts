import { NextResponse } from "next/server";
import Stripe from "stripe";

// Maps offer keys to Stripe Price IDs set in env. Nothing client-supplied
// is trusted beyond the key itself.
const PRICE_MAP: Record<string, string | undefined> = {
  audit: process.env.STRIPE_PRICE_AUDIT,
  training: process.env.STRIPE_PRICE_TRAINING,
  deposit: process.env.STRIPE_PRICE_DEPOSIT,
};

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Payments are not live yet." },
      { status: 503 }
    );
  }
  let offer = "";
  try {
    const body = await req.json();
    offer = String(body.offer || "");
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const price = PRICE_MAP[offer];
  if (!price || !price.startsWith("price_")) {
    return NextResponse.json({ error: "This product is not configured yet." }, { status: 503 });
  }

  const stripe = new Stripe(key);
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    req.headers.get("origin") ||
    "http://localhost:3000";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price, quantity: 1 }],
      allow_promotion_codes: true,
      billing_address_collection: "required",
      invoice_creation: { enabled: true },
      metadata: { offer },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pricing`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("stripe checkout error", e);
    return NextResponse.json({ error: "Checkout failed. Try again or book a call." }, { status: 500 });
  }
}
