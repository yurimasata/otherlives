import { NextResponse } from "next/server";
import { ADMIN_COOKIE, checkPassword, makeAdminCookie } from "@/lib/admin";
import { sameOrigin } from "@/lib/http";

export async function POST(req: Request) {
  const back = new URL("/area-riservata", req.url);
  if (!sameOrigin(req)) return NextResponse.redirect(back, 303);
  const form = await req.formData();
  const pw = String(form.get("password") ?? "");
  if (!checkPassword(pw)) {
    await new Promise((r) => setTimeout(r, 800));
    back.searchParams.set("errore", "1");
    return NextResponse.redirect(back, 303);
  }
  const res = NextResponse.redirect(back, 303);
  const c = makeAdminCookie();
  res.cookies.set(ADMIN_COOKIE, c.value, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: c.maxAge });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}
