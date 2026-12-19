"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Lang } from "@/lib/questionnaire";

export function LangToggle({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const set = (l: Lang) => {
    if (l === lang || pending) return;
    start(async () => {
      await fetch("/api/lang", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lang: l }) });
      router.refresh();
    });
  };
  return (
    <div className="lang" role="group" aria-label="Lingua / Language">
      <button type="button" aria-pressed={lang === "it"} onClick={() => set("it")}>IT</button>
      <button type="button" aria-pressed={lang === "en"} onClick={() => set("en")}>EN</button>
    </div>
  );
}
