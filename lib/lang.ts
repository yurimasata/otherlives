import "server-only";
import { cookies, headers } from "next/headers";
import type { Lang } from "./questionnaire";

export const LANG_COOKIE = "ol-lang";

/** Lingua scelta: cookie, altrimenti lingua del browser, altrimenti italiano. */
export async function getLang(): Promise<Lang> {
  const c = (await cookies()).get(LANG_COOKIE)?.value;
  if (c === "it" || c === "en") return c;
  const al = (await headers()).get("accept-language") ?? "";
  return /^en\b/i.test(al) ? "en" : "it";
}
