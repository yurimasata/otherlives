import type { Metadata } from "next";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Termini · Alternative Life" };

// Bozza di condizioni di vendita: da completare e far verificare prima del lancio.
export default async function Termini() {
  const lang = await getLang();
  const price = process.env.PRICE_LABEL ?? "19 €";
  return (
    <main>
      <section><div className="wrap prose">
        <p className="lab">{lang === "en" ? "Terms" : "Termini"}</p>
        <h1 style={{ fontSize: "clamp(28px,4.4vw,44px)", textTransform: "uppercase" }}>{lang === "en" ? "Terms of sale" : "Condizioni di vendita"}</h1>
        {lang === "en" ? (
          <div className="box">
            <p><b>Seller:</b> Alternative Life (company name, VAT number and address to be completed before going live).</p>
            <p><b>Service:</b> the free questionnaire produces an overview report. The full report is personalised digital content generated with the help of artificial intelligence, available for a one-off payment of {price}, VAT included.</p>
            <p><b>Payment:</b> handled by Stripe. We never see or store your card details.</p>
            <p><b>Delivery:</b> the full report is generated straight after payment and stays available at your personal link until you delete it or for up to 24 months.</p>
            <p><b>Right of withdrawal:</b> as digital content supplied immediately at your express request, the right of withdrawal does not apply once generation has started (Art. 59(o) Italian Consumer Code; Art. 16(m) Directive 2011/83/EU). If generation fails, you will be refunded.</p>
            <p><b>Nature of the service:</b> Alternative Life is a tool for reflection and guidance. It is not psychological, medical, legal or financial advice and does not guarantee any result.</p>
            <p><b>Contact and complaints:</b> email to be completed. EU online dispute resolution: ec.europa.eu/consumers/odr.</p>
          </div>
        ) : (
          <div className="box">
            <p><b>Venditore:</b> Alternative Life (ragione sociale, P.IVA e sede da completare prima della messa online).</p>
            <p><b>Servizio:</b> il questionario gratuito produce un report panoramico. Il report completo è un contenuto digitale personalizzato generato con l&apos;aiuto dell&apos;intelligenza artificiale, disponibile con un pagamento unico di {price}, IVA inclusa.</p>
            <p><b>Pagamento:</b> gestito da Stripe. Non vediamo né conserviamo i dati della tua carta.</p>
            <p><b>Consegna:</b> il report completo viene generato subito dopo il pagamento e resta disponibile al tuo link personale finché non lo cancelli, e comunque fino a 24 mesi.</p>
            <p><b>Diritto di recesso:</b> trattandosi di contenuto digitale fornito immediatamente su tua espressa richiesta, il recesso è escluso una volta avviata la generazione (art. 59, lett. o, Codice del Consumo). Se la generazione non riesce, ricevi il rimborso.</p>
            <p><b>Natura del servizio:</b> Alternative Life è uno strumento di riflessione e orientamento. Non è una consulenza psicologica, medica, legale o finanziaria e non garantisce alcun risultato.</p>
            <p><b>Contatti e reclami:</b> email da completare. Risoluzione online delle controversie UE: ec.europa.eu/consumers/odr.</p>
          </div>
        )}
      </div></section>
    </main>
  );
}
