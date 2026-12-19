import "server-only";
import Stripe from "stripe";
import { env } from "./env";

let cached: Stripe | null = null;
export function stripe(): Stripe {
  cached ??= new Stripe(env("STRIPE_SECRET_KEY"));
  return cached;
}
