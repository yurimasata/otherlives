import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { getLang } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { LangToggle } from "@/components/LangToggle";
import { SideMenu } from "@/components/SideMenu";
import { HeaderBar } from "@/components/HeaderBar";
import { Logo } from "@/components/Logo";
import { siteUrl } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Purposy",
  openGraph: { type: "website", siteName: "Purpose ID", url: "/", title: "Purpose ID", description: "Stai vivendo il tuo scopo, o quello di qualcun altro? Trova il tuo." },
  description: "Stai vivendo il tuo scopo, o quello di qualcun altro? Un metodo di analisi che mette a confronto le saggezze più antiche e le neuroscienze con le tue predisposizioni.",
};
export const viewport: Viewport = { themeColor: "#f5f2ec", colorScheme: "light" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const en = lang === "en";
  const links = [
    { href: "/#sessione", label: ui(lang, "navQ") },
    { href: "/metodo", label: ui(lang, "navM") },
    { href: "/about", label: ui(lang, "navF") },
  ];
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;800;900&family=Roboto+Mono:wght@400&family=Hanken+Grotesk:wght@300;400;600&display=swap" rel="stylesheet" />
      </head>
      <body className="g sw">
        <header>
          <div className="wrap">
            <Link className="logo brand" href="/" aria-label="Purposy"><Logo /></Link>
            <nav>
              <Link href="/#sessione">{ui(lang, "navQ")}</Link>
              <Link href="/metodo">{ui(lang, "navM")}</Link>
              <Link href="/about">{ui(lang, "navF")}</Link>
            </nav>
            <LangToggle lang={lang} />
            <SideMenu links={links} labels={{ open: en ? "Open menu" : "Apri il menu", close: en ? "Close menu" : "Chiudi il menu", title: en ? "Menu" : "Menu" }} />
          </div>
        </header>
        <HeaderBar />
        {children}
        <footer>
          <div className="wrap row" style={{ justifyContent: "space-between" }}>
            <span>{ui(lang, "footer")}</span>
            <span className="row"><Link href="/privacy">Privacy</Link><Link href="/termini">{ui(lang, "terms")}</Link></span>
          </div>
        </footer>
      </body>
    </html>
  );
}
