import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { getLang } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { LangToggle } from "@/components/LangToggle";
import { SideMenu } from "@/components/SideMenu";

export const metadata: Metadata = {
  title: "otherlives",
  description: "Orientamento personale: il metodo otherlives intreccia le filosofie più antiche per mettere in relazione chi sei con i tuoi scopi.",
};
export const viewport: Viewport = { themeColor: "#ffb3c1", colorScheme: "dark" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const en = lang === "en";
  const links = [
    { href: "/#sessione", label: ui(lang, "navQ") },
    { href: "/metodo", label: ui(lang, "navM") },
    { href: "/founder", label: ui(lang, "navF") },
    { href: "/privacy", label: "Privacy" },
    { href: "/termini", label: ui(lang, "terms") },
  ];
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header>
          <div className="wrap">
            <Link className="logo" href="/">otherlives</Link>
            <nav>
              <Link href="/#sessione">{ui(lang, "navQ")}</Link>
              <Link href="/metodo">{ui(lang, "navM")}</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/founder">{ui(lang, "navF")}</Link>
            </nav>
            <LangToggle lang={lang} />
            <SideMenu links={links} labels={{ open: en ? "Open menu" : "Apri il menu", close: en ? "Close menu" : "Chiudi il menu", title: en ? "Menu" : "Menu" }} />
          </div>
        </header>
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
