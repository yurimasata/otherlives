"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { tr, type Lang, type Pair } from "@/lib/questionnaire";

interface Props {
  lang: Lang;
  token: string;
  paid: boolean;
  hasFull: boolean;
  justPaid: boolean;
  priceLabel: string;
}

export function UnlockOrWait({ lang, token, paid, hasFull, justPaid, priceLabel }: Props) {
  const t = (p: Pair) => tr(lang, p);
  const router = useRouter();
  const [waiver, setWaiver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    try { localStorage.setItem("ol-last", token); } catch {}
  }, [token]);

  // Dopo il pagamento: chiede la generazione e aggiorna la pagina finché il report è pronto.
  useEffect(() => {
    if (!paid || hasFull || started.current) return;
    started.current = true;
    let stop = false;
    (async () => {
      for (let i = 0; i < 60 && !stop; i++) {
        const r = await fetch(`/api/sessions/${token}/full`, { method: "POST" }).catch(() => null);
        const d = r?.ok ? await r.json() : null;
        if (d?.status === "done") { router.refresh(); return; }
        if (d?.status === "error") { setFailed(true); started.current = false; return; }
        await new Promise((res) => setTimeout(res, 5000));
      }
    })();
    return () => { stop = true; };
  }, [paid, hasFull, token, router]);

  // Ritorno da Stripe prima che arrivi il webhook: ricarica per qualche secondo.
  useEffect(() => {
    if (paid || !justPaid) return;
    let n = 0;
    const id = setInterval(() => { if (++n > 20) clearInterval(id); router.refresh(); }, 3000);
    return () => clearInterval(id);
  }, [paid, justPaid, router]);

  if (hasFull) return null;

  if (paid || justPaid)
    return (
      <div className="unlock no-print" role="status">
        {failed ? (
          <>
            <p>{t(["La generazione del report completo non è riuscita. Il pagamento è registrato: riprova.", "The full report could not be generated. Your payment is recorded: please try again."])}</p>
            <div className="row"><button type="button" onClick={() => { setFailed(false); router.refresh(); }}>{t(["Riprova", "Try again"])}</button></div>
          </>
        ) : (
          <div className="loading" style={{ padding: 0 }}><div className="spin" /><span>{paid ? t(["Pagamento confermato. Sto scrivendo il tuo report completo, ci vuole circa un minuto…", "Payment confirmed. Writing your full report, it takes about a minute…"]) : t(["Sto aspettando la conferma del pagamento…", "Waiting for payment confirmation…"])}</span></div>
        )}
      </div>
    );

  async function checkout() {
    if (!waiver) { setErr(t(["Per procedere serve la conferma qui sopra.", "Please tick the confirmation above to continue."])); return; }
    setBusy(true); setErr("");
    try {
      const r = await fetch(`/api/sessions/${token}/checkout`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ waiver: true }) });
      const d = await r.json();
      if (d.url) { window.location.href = d.url; return; }
      if (d.paid) { router.refresh(); return; }
      setErr(t(["Il pagamento non è disponibile in questo momento.", "Payment is not available right now."]));
    } catch {
      setErr(t(["Il pagamento non è disponibile in questo momento.", "Payment is not available right now."]));
    }
    setBusy(false);
  }

  return (
    <div className="unlock no-print">
      <p className="lab">{t(["Parte 2 · Report completo", "Part 2 · Full report"])}</p>
      <p className="unlock-why">{t([
        "Il report completo nasce da un metodo che il nostro team di analisi ha costruito in ore di lavoro e di studio, tra le saggezze antiche e le neuroscienze. Il costo ci permette di sostenere il progetto e di continuare a migliorarlo. Speriamo che il tuo Purpose ID possa esserti utile a guidare le tue scelte future e a ispirarti un futuro più coerente con quello che sei.",
        "The full report comes from a method our analysis team built over hours of work and study, drawing on ancient wisdom and neuroscience. The price lets us support the project and keep improving it. We hope your Purpose ID helps guide your future choices and inspires a future more true to who you are.",
      ])}</p>
      <div className="row" style={{ alignItems: "baseline", gap: 18 }}>
        <span className="price">{priceLabel}</span>
        <span className="note">{t(["pagamento unico, IVA inclusa", "one-off payment, VAT included"])}</span>
      </div>
      <ul>
        <li>{t(["Cosa ti dice ciascuna delle nove radici", "What each of the nine roots tells you"])}</li>
        <li>{t(["Come funziona la tua mente, secondo le neuroscienze", "How your mind works, through the lens of neuroscience"])}</li>
        <li>{t(["Tre percorsi spiegati, con compatibilità e primo passo", "Three paths explained, with fit and a first step"])}</li>
        <li>{t(["I tuoi tre futuri commentati e i segnali a 1, 3 e 5 anni", "Your three futures reviewed and signals at 1, 3 and 5 years"])}</li>
        <li>{t(["La formazione consigliata per completare le tue competenze", "Recommended training to round out your skills"])}</li>
        <li>{t(["Il tuo potenziale e un piano di 90 giorni", "Your potential and a 90-day plan"])}</li>
      </ul>
      <label className="consent" style={{ borderBottom: 0 }}>
        <input type="checkbox" checked={waiver} onChange={(e) => { setWaiver(e.target.checked); setErr(""); }} />
        <span>{t(["Chiedo che il report venga generato subito e prendo atto che, trattandosi di un contenuto digitale fornito immediatamente, perdo il diritto di recesso (art. 59, lett. o, Codice del Consumo).", "I ask for the report to be generated straight away and acknowledge that, as digital content supplied immediately, I lose my right of withdrawal."])}</span>
      </label>
      <p className="err" role="alert">{err}</p>
      <div className="row"><button type="button" onClick={checkout} disabled={busy}>{busy ? "…" : t(["Sblocca il report completo", "Unlock the full report"])}</button></div>
    </div>
  );
}

export function ReportTools({ lang, token }: { lang: Lang; token: string }) {
  const t = (p: Pair) => tr(lang, p);
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState("");
  const [mail, setMail] = useState<"" | "busy" | "ok" | "err" | "max">("");
  async function email() {
    setMail("busy");
    const r = await fetch(`/api/sessions/${token}/email`, { method: "POST" }).catch(() => null);
    setMail(r?.ok ? "ok" : r?.status === 429 ? "max" : "err");
  }
  async function del() {
    const r = await fetch(`/api/sessions/${token}`, { method: "DELETE" }).catch(() => null);
    if (r?.ok) {
      try { if (localStorage.getItem("ol-last") === token) localStorage.removeItem("ol-last"); } catch {}
      router.push("/");
    } else setMsg(t(["Non è stato possibile cancellare i dati. Riprova.", "Your data could not be deleted. Please try again."]));
  }
  return (
    <div className="no-print" style={{ marginTop: 28 }}>
      <div className="row">
        <button type="button" onClick={() => window.print()}>{t(["Scarica il report (PDF)", "Download the report (PDF)"])}</button>
        <button type="button" className="ghost" onClick={email} disabled={mail === "busy" || mail === "ok"}>{t(["Inviamelo via email", "Email it to me"])}</button>
        {!confirm ? (
          <button type="button" className="ghost" onClick={() => setConfirm(true)}>{t(["Cancella i miei dati", "Delete my data"])}</button>
        ) : (
          <>
            <span>{t(["Cancello report e dati in modo definitivo?", "Permanently delete the report and your data?"])}</span>
            <button type="button" className="ghost" onClick={() => setConfirm(false)}>{t(["Annulla", "Cancel"])}</button>
            <button type="button" onClick={del}>{t(["Sì, cancella", "Yes, delete"])}</button>
          </>
        )}
      </div>
      {mail === "ok" && <p className="note" role="status">{t(["Fatto: controlla la tua casella email (anche lo spam).", "Done: check your inbox (and spam folder)."])}</p>}
      {mail === "err" && <p className="err" role="alert">{t(["L'email non è partita. Riprova più tardi.", "The email could not be sent. Please try again later."])}</p>}
      {mail === "max" && <p className="err" role="alert">{t(["Hai già richiesto l'email più volte.", "You have already requested the email several times."])}</p>}
      <p className="note">{t(["Ti abbiamo inviato il link anche via email. Conservalo: è la chiave personale del tuo report.", "We have also emailed you the link. Keep it safe: it is the personal key to your report."])}</p>
      {msg && <p className="err" role="alert">{msg}</p>}
    </div>
  );
}
