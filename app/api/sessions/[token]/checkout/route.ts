import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { env, siteUrl } from "@/lib/env";
import { jsonError, sameOrigin, sessionByToken } from "@/lib/http";

const bodySchema = z.object({ waiver: z.literal(true) });

// Crea la sessione di pagamento Stripe per il report completo.
// Lo sblocco avviene solo dal webhook firmato, mai dal ritorno del browser.
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!sameOrigin(req)) return jsonError(403, "origin");
  const { token } = await params;
  const s = await sessionByToken(token);
  if (!s) return jsonError(404, "not_found");
  if (s.paid) return NextResponse.json({ paid: true });
  if (!bodySchema.safeParse(await req.json().catch(() => null)).success) return jsonError(400, "waiver_required");

  // Rinuncia al recesso per contenuti digitali (art. 59 lett. o Codice del Consumo)
  await db().from("sessions").update({ withdrawal_waiver_at: new Date().toISOString() }).eq("id", s.id);
  const { data: contact } = await db().from("contacts").select("email").eq("session_id", s.id).maybeSingle();

  const base = siteUrl();
  const checkout = await stripe().checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: env("STRIPE_PRICE_ID"), quantity: 1 }],
    client_reference_id: s.id,
    metadata: { session_id: s.id, code: s.code },
    payment_intent_data: { metadata: { session_id: s.id, code: s.code } },
    customer_email: contact?.email ?? undefined,
    locale: s.lang,
    automatic_tax: { enabled: process.env.STRIPE_AUTOMATIC_TAX === "true" },
    billing_address_collection: process.env.STRIPE_AUTOMATIC_TAX === "true" ? "required" : "auto",
    success_url: `${base}/r/${token}?pagato=1`,
    cancel_url: `${base}/r/${token}`,
  });
  await db().from("sessions").update({ stripe_checkout_id: checkout.id }).eq("id", s.id);
  return NextResponse.json({ url: checkout.url });
}
