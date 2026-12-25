import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return ["", "/metodo", "/about", "/privacy", "/termini"].map((p) => ({ url: `${base}${p || "/"}`, changeFrequency: "monthly", priority: p ? 0.6 : 1 }));
}
