import { NextResponse, after } from "next/server";
import type Stripe from "stripe";
import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";
import { ensureFullReport } from "@/lib/generate";

export const maxDuration = 300;

// Webhook Stripe: verifica la firma, segna la sessione come pagata e
// genera il report completo dopo aver risposto a Stripe.
export async function POST(req: Request) {
  const sig = req.headers.get("stripe-signature");
  if (!sig) return new NextResponse("missing signature", { status: 400 });
  let event: Stripe.Event;
  try {
    event = await stripe().webhooks.constructEventAsync(await req.text(), sig, env("STRIPE_WEBHOOK_SECRET"));
  } catch {
    return new NextResponse("invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const cs = event.data.object as Stripe.Checkout.Session;
    const sessionId = cs.metadata?.session_id ?? cs.client_reference_id;
    if (sessionId && cs.payment_status === "paid") {
      const { error } = await db()
        .from("sessions")
        .update({ paid: true, paid_at: new Date().toISOString(), stripe_checkout_id: cs.id, amount_total: cs.amount_total, currency: cs.currency })
        .eq("id", sessionId)
        .eq("paid", false);
      if (error) return new NextResponse("db error", { status: 500 });
      after(() => ensureFullReport(sessionId).then(() => undefined));
    }
  }
  return NextResponse.json({ received: true });
}
