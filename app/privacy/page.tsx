import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { PrivacyText } from "@/components/PrivacyText";

export const metadata: Metadata = { title: "Privacy · Alternative Life" };

export default async function Privacy() {
  const lang = await getLang();
  return (
    <main>
      <section><div className="wrap prose">
        <p className="lab">Privacy</p>
        <h1 style={{ fontSize: "clamp(28px,4.4vw,44px)", textTransform: "uppercase" }}>{lang === "en" ? "Privacy notice" : "Informativa privacy"}</h1>
        <div className="box"><PrivacyText lang={lang} /></div>
      </div></section>
    </main>
  );
}
