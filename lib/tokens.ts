import "server-only";
import { createHash, createHmac, randomBytes } from "node:crypto";
import { env } from "./env";
import { makeCode } from "./scoring";

/** Token segreto del link personale al report: nel database ne salviamo solo l'hash. */
export const newToken = () => randomBytes(32).toString("base64url");
export const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");
export const isTokenShape = (t: string) => /^[A-Za-z0-9_-]{43}$/.test(t);
export const newCode = () => makeCode(randomBytes(8));

export const hashIp = (ip: string) => createHmac("sha256", env("IP_HASH_SECRET")).update(ip).digest("hex");

export function clientIp(h: Headers) {
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "0.0.0.0";
}
