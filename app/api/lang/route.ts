import { NextResponse } from "next/server";
import { LANG_COOKIE } from "@/lib/lang";

export async function POST(req: Request) {
  const { lang } = await req.json().catch(() => ({}));
  if (lang !== "it" && lang !== "en") return NextResponse.json({ error: "invalid" }, { status: 400 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(LANG_COOKIE, lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  return res;
}
