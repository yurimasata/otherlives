import type { Lang } from "@/lib/questionnaire";

// Informativa: bozza da far validare a un consulente privacy prima del lancio.
// Completare i dati del titolare (nome, P.IVA, indirizzo, email privacy).
export function PrivacyText({ lang }: { lang: Lang }) {
  if (lang === "en")
    return (
      <>
        <p><b>Data controller:</b> otherlives (controller contact details to be completed before going live).</p>
        <p><b>Data collected:</b> personal and contact details (first name, surname, email, address, age), education and work history, preferences, aspirations and answers to questions about interests, values, personality and wellbeing. If you buy the full report, payment details are handled by Stripe: we never see your card.</p>
        <p><b>Purposes:</b> (a) generating your otherlives ID and personal report and emailing it to you; (b) only with separate consent, using the data in aggregated, anonymous form for statistics and service improvement; (c) only with separate consent, sending you information about paths, courses and opportunities.</p>
        <p><b>Legal basis:</b> your consent (Art. 6(1)(a) GDPR) and, for answers that may reveal aspects of personality and psychological wellbeing, your explicit consent (Art. 9(2)(a) GDPR); for the purchase, the performance of a contract (Art. 6(1)(b)) and legal obligations (Art. 6(1)(c)).</p>
        <p><b>Artificial intelligence:</b> your answers are processed by an AI model (Anthropic) to write the follow-up questions and the report. Your surname, address and email are never sent to the model. The report does not produce decisions with legal effects on you (Art. 22 GDPR) and does not replace a professional.</p>
        <p><b>Processors:</b> hosting (Vercel), database in the EU (Supabase), AI (Anthropic), payments (Stripe), email delivery (Resend). Data processing agreements are in place with each of them.</p>
        <p><b>Retention:</b> until you withdraw consent, and in any case no longer than 24 months after your session; invoices are kept for the period required by tax law.</p>
        <p><b>Your rights:</b> access, rectification, erasure, restriction, portability and objection (Arts. 15–21 GDPR). You can delete your data at any time with the button in your report, and lodge a complaint with your data protection authority.</p>
      </>
    );
  return (
    <>
      <p><b>Titolare del trattamento:</b> otherlives (dati di contatto del titolare da completare prima della messa online).</p>
      <p><b>Dati raccolti:</b> dati anagrafici e di contatto (nome, cognome, email, indirizzo, età), percorso di studi e lavoro, preferenze, aspirazioni e risposte a domande su interessi, valori, personalità e benessere. Se acquisti il report completo, i dati di pagamento sono gestiti da Stripe: non vediamo mai la tua carta.</p>
      <p><b>Finalità:</b> (a) generare il tuo otherlives ID e il report personalizzato e inviartelo via email; (b) solo con consenso separato, usare i dati in forma aggregata e anonima per statistiche e miglioramento del servizio; (c) solo con consenso separato, inviarti comunicazioni su percorsi, corsi e opportunità.</p>
      <p><b>Base giuridica:</b> il tuo consenso (art. 6.1.a GDPR) e, per le risposte che possono rivelare aspetti della personalità e del benessere psicologico, il tuo consenso esplicito (art. 9.2.a GDPR); per l'acquisto, l'esecuzione del contratto (art. 6.1.b) e gli obblighi di legge (art. 6.1.c).</p>
      <p><b>Intelligenza artificiale:</b> le risposte vengono elaborate da un modello di AI (Anthropic) per scrivere le domande di approfondimento e il report. Al modello non vengono inviati cognome, indirizzo ed email. Il report non produce decisioni con effetti giuridici su di te (art. 22 GDPR) e non sostituisce un professionista.</p>
      <p><b>Responsabili del trattamento:</b> hosting (Vercel), database in UE (Supabase), AI (Anthropic), pagamenti (Stripe), invio email (Resend), con accordi sul trattamento dei dati per ciascuno.</p>
      <p><b>Conservazione:</b> fino alla revoca del consenso e comunque non oltre 24 mesi dalla sessione; le fatture per il periodo previsto dalla legge fiscale.</p>
      <p><b>I tuoi diritti:</b> accesso, rettifica, cancellazione, limitazione, portabilità e opposizione (artt. 15–21 GDPR). Puoi cancellare i tuoi dati in ogni momento con il pulsante nel report e proporre reclamo al Garante per la protezione dei dati personali.</p>
    </>
  );
}
