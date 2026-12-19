import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { env } from "./env";

export const ADMIN_COOKIE = "ol_admin";
const TTL_SECONDS = 60 * 60 * 8;

const sign = (payload: string) => createHmac("sha256", env("ADMIN_SECRET")).update(payload).digest("base64url");

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function checkPassword(input: string) {
  const expected = env("ADMIN_PASSWORD");
  // confronto a tempo costante sugli hash, così la lunghezza non trapela
  return safeEqual(sign(`pw:${input}`), sign(`pw:${expected}`));
}

export function makeAdminCookie() {
  const exp = String(Math.floor(Date.now() / 1000) + TTL_SECONDS);
  return { value: `${exp}.${sign(exp)}`, maxAge: TTL_SECONDS };
}

export async function isAdmin() {
  const v = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!v) return false;
  const [exp, sig] = v.split(".");
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now() / 1000;
}
