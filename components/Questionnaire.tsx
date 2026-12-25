"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CONSENTS, OPTIONS, STEPS, tr, type Field, type Lang, type OptionKey, type Pair } from "@/lib/questionnaire";
import { ui } from "@/lib/ui";
import { PrivacyText } from "./PrivacyText";

type Value = string | number | number[] | boolean;
type State = Record<string, Value>;
type Phase = "form" | "reading" | "followups" | "weaving";

const DRAFT_KEY = "ol-draft";
const LAST_KEY = "ol-last";
const isEmpty = (v: Value | undefined) => v === undefined || v === "" || (Array.isArray(v) && v.length === 0);

export function Questionnaire({ lang }: { lang: Lang }) {
  const router = useRouter();
  const t = (p: Pair) => tr(lang, p);
  const [a, setA] = useState<State>({ soddisfazione: "5" });
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("form");
  const [token, setToken] = useState<string | null>(null);
  const [fq, setFq] = useState<{ q: string; options: string[] }[]>([]);
  const [fa, setFa] = useState<(number | null)[]>([]);
  const [err, setErr] = useState("");
  const [last, setLast] = useState<string | null>(null);
  const top = useRef<HTMLElement | null>(null);
  const loaded = useRef(false);

  // bozza nella sessione del browser (si cancella chiudendo la scheda)
  useEffect(() => {
    try {
      const d = sessionStorage.getItem(DRAFT_KEY);
      if (d) {
        const p = JSON.parse(d);
        if (p && typeof p === "object") {
          setA(p.a ?? {});
          setStep(Math.min(Number(p.step) || 0, STEPS.length));
        }
      }
      setLast(localStorage.getItem(LAST_KEY));
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current || phase !== "form") return;
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ a, step })); } catch {}
  }, [a, step, phase]);

  const total = STEPS.length + 1 + (fq.length ? 1 : 0);
  const isConsent = phase === "form" && step === STEPS.length;
  const current = phase === "form" && step < STEPS.length ? STEPS[step] : null;
  const scrollTop = () => top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const set = (id: string, v: Value) => { setA((s) => ({ ...s, [id]: v })); setErr(""); };

  function missing(): string[] {
    const m: string[] = [];
    if (current) {
      for (const f of current.fields) {
        if (f.type === "likert") { if (f.items!.some(([id]) => isEmpty(a[id]))) m.push(t(["tutte le frasi", "every sentence"])); continue; }
        if (f.required && isEmpty(a[f.id])) m.push(t(f.label));
      }
      if (step === 0) {
        if (a.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(a.email))) m.push(t(["un'email valida", "a valid email"]));
        const age = Number(a.eta);
        if (a.eta !== undefined && a.eta !== "" && (!Number.isInteger(age) || age < 14 || age > 99)) m.push(t(["un'età tra 14 e 99", "an age between 14 and 99"]));
      }
    }
    if (isConsent && CONSENTS.some(([id, , r]) => r && a[id] !== true)) m.push(t(["i tre consensi obbligatori", "the three required consents"]));
    if (phase === "followups" && fq.some((_, i) => fa[i] == null)) m.push(t(["le domande di approfondimento", "the follow-up questions"]));
    return [...new Set(m)];
  }

  function payload() {
    const num = (k: string) => (isEmpty(a[k]) ? undefined : Number(a[k]));
    const arr = (k: string) => (Array.isArray(a[k]) ? (a[k] as number[]) : []);
    const s = (k: string) => String(a[k] ?? "");
    return {
      lang,
      website: s("website"),
      contact: { nome: s("nome"), cognome: s("cognome"), email: s("email"), eta: Number(a.eta), citta: s("citta") },
      answers: {
        situazione: num("situazione"), studio: num("studio"), area_studi: num("area_studi"), paese: num("paese"), ruolo: num("ruolo"), vorrei: arr("vorrei"),
        cronotipo: num("cronotipo"), spinta: num("spinta"), esplora: num("esplora"), pressione: num("pressione"), attenzione: num("attenzione"), energia: arr("energia"), crescita: num("crescita"),
        bq0: num("bq0"), bq1: num("bq1"), bq2: num("bq2"), bq3: num("bq3"), bq4: num("bq4"),
        forze: arr("forze"), att: arr("att"), flow: arr("flow"), cause: arr("cause"), problema: arr("problema"),
        ancore: arr("ancore"), forma: num("forma"), basta: num("basta"), ostacoli: arr("ostacoli"), controllo: num("controllo"),
        vita1: num("vita1"), vita2: num("vita2"), vita3: num("vita3"), soddisfazione: Number(a.soddisfazione ?? 5),
      },
      consents: Object.fromEntries(CONSENTS.map(([id]) => [id, a[id] === true])),
    };
  }

  const errorText = (status: number) => (status === 429 ? ui(lang, "errRate") : status === 503 || status === 502 ? ui(lang, "errAi") : ui(lang, "errGeneric"));

  async function createSession() {
    setPhase("reading"); scrollTop();
    try {
      const r = await fetch("/api/sessions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload()) });
      if (!r.ok) { setPhase("form"); setErr(errorText(r.status)); return; }
      const d: { token: string; followups: { q: string; options: string[] }[] } = await r.json();
      setToken(d.token);
      try { localStorage.setItem(LAST_KEY, d.token); sessionStorage.removeItem(DRAFT_KEY); } catch {}
      if (d.followups.length) { setFq(d.followups); setFa(d.followups.map(() => null)); setPhase("followups"); }
      else await makeLight(d.token, []);
    } catch { setPhase("form"); setErr(ui(lang, "errGeneric")); }
  }

  async function makeLight(tok: string, answers: (number | null)[]) {
    setPhase("weaving"); scrollTop();
    try {
      const r = await fetch(`/api/sessions/${tok}/light`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ answers }) });
      if (!r.ok) { setPhase(fq.length ? "followups" : "form"); setErr(errorText(r.status)); return; }
      router.push(`/r/${tok}`);
    } catch { setPhase(fq.length ? "followups" : "form"); setErr(ui(lang, "errGeneric")); }
  }

  async function next() {
    const m = missing();
    if (m.length) { setErr(ui(lang, "complete") + m.join(", ") + "."); return; }
    setErr("");
    if (phase === "followups" && token) return makeLight(token, fa);
    if (isConsent) {
      if (token) return fq.length ? setPhase("followups") : makeLight(token, []);
      return createSession();
    }
    setStep((s) => s + 1); scrollTop();
  }
  function prev() {
    setErr("");
    if (phase === "followups") return; // le risposte sono già salvate: si va solo avanti
    if (step > 0) { setStep((s) => s - 1); scrollTop(); }
  }

  if (phase === "reading" || phase === "weaving")
    return (
      <section id="sessione" ref={top} style={{ paddingTop: 32 }}>
        <div className="wrap"><div className="loading" role="status"><div className="spin" /><span>{ui(lang, phase === "reading" ? "reading" : "weaving")}</span></div></div>
      </section>
    );

  const names: string[] = [...STEPS.map((s) => t(s.name)), t(["Consenso", "Consent"]), ...(fq.length ? [t(["Approfondimento", "Follow-up"])] : [])];
  const idx = phase === "followups" ? total - 1 : step;
  const title = phase === "followups" ? t(["Tre domande solo per te", "Three questions just for you"]) : isConsent ? t(["Privacy e consenso", "Privacy and consent"]) : t(current!.title);
  const intro = phase === "followups"
    ? t(["Abbiamo letto le tue risposte e vogliamo capire meglio alcuni punti. Scegli la risposta più vicina a te.", "We have read your answers and want to understand a few points better. Pick the answer closest to you."])
    : isConsent
      ? t(["Leggi l'informativa e scegli cosa autorizzare. Serve prima di analizzare le tue risposte.", "Read the privacy notice and choose what to authorise. This comes before your answers are analysed."])
      : t(current!.intro);
  const lastStep = phase === "followups";

  return (
    <section id="sessione" ref={top} style={{ paddingTop: 32 }}>
      <div className="wrap">
        <div className="wz">
          <aside className="side">
            <p className="lab">{ui(lang, "journey")}</p>
            <ol>{names.map((n, i) => <li key={i} className={i < idx ? "done" : i === idx ? "on" : ""}><span>{n}</span>{i < idx && <span>✓</span>}</li>)}</ol>
          </aside>
          <div>
            <div className="prog"><b style={{ width: `${((idx + 1) / total) * 100}%` }} /></div>
            <p className="lab" id="stepname">{t([`Passaggio ${idx + 1} di ${total}`, `Step ${idx + 1} of ${total}`])}</p>
            <h2 id="steptitle">{title}</h2>
            <p className="note" id="stepintro" style={{ fontSize: 16, maxWidth: "42em" }}>{intro}</p>
            <form id="stepform" noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
              {current?.fields.map((f) => <FieldView key={f.id} f={f} lang={lang} a={a} set={set} setErr={setErr} />)}
              {current && step === 0 && (
                <label className="hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={String(a.website ?? "")} onChange={(e) => set("website", e.target.value)} /></label>
              )}
              {isConsent && (
                <>
                  <div className="box privacy"><PrivacyText lang={lang} /></div>
                  {CONSENTS.map(([id, txt, r]) => (
                    <label key={id} className="consent">
                      <input type="checkbox" checked={a[id] === true} onChange={(e) => set(id, e.target.checked)} />
                      <span>{t(txt)}{r && <> <b className="pk">*</b></>}</span>
                    </label>
                  ))}
                </>
              )}
              {phase === "followups" && fq.map((f, i) => (
                <div className="q" key={i}>
                  <span className="ai-q">{f.q}</span>
                  <div className="chips" role="radiogroup" aria-label={f.q}>
                    {f.options.map((o, j) => (
                      <label className="chip" key={j}>
                        <input type="radio" name={`fq${i}`} checked={fa[i] === j} onChange={() => { const v = [...fa]; v[i] = j; setFa(v); setErr(""); }} />
                        <span>{o}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <p className="err" role="alert">{err}</p>
              <div className="row actions">
                {phase !== "followups" && <button className="ghost" type="button" onClick={prev} disabled={step === 0}>{ui(lang, "back")}</button>}
                <button type="submit">{lastStep ? ui(lang, "generate") : ui(lang, "next")}</button>
              </div>
              {last && step === 0 && phase === "form" && (
                <div className="row" style={{ marginTop: 14 }}>
                  <button className="ghost" type="button" onClick={() => router.push(`/r/${last}`)}>{ui(lang, "last")}</button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldView({ f, lang, a, set, setErr }: { f: Field; lang: Lang; a: State; set: (id: string, v: Value) => void; setErr: (s: string) => void }) {
  const t = (p: Pair) => tr(lang, p);
  const label = t(f.label);
  const v = a[f.id] ?? f.def ?? "";
  const row = (inner: React.ReactNode) => (
    <div className="q">
      <span>{label}{f.required && <> <b className="pk">*</b></>}{f.hint && <span className="hint">{t(f.hint)}</span>}</span>
      <div>{inner}</div>
    </div>
  );

  if (f.type === "likert")
    return (
      <>
        {f.items!.map(([id, q]) => (
          <div className="q l" role="radiogroup" aria-label={t(q)} key={id}>
            <span>{t(q)}</span>
            <div className="opts">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n}><input type="radio" name={id} value={n} checked={a[id] === n} onChange={() => set(id, n)} /><span>{n}</span></label>
              ))}
            </div>
          </div>
        ))}
      </>
    );
  if (f.type === "textarea") return row(<textarea aria-label={label} maxLength={1500} style={{ minHeight: 76 }} value={String(v)} onChange={(e) => set(f.id, e.target.value)} />);
  if (f.type === "select")
    return row(
      <select aria-label={label} value={String(v)} onChange={(e) => set(f.id, e.target.value === "" ? "" : Number(e.target.value))}>
        <option value="">{ui(lang, "choose")}</option>
        {OPTIONS[f.opts ?? (f.id as OptionKey)].map((o, i) => <option key={i} value={i}>{t(o)}</option>)}
      </select>,
    );
  if (f.type === "range")
    return row(
      <span className="row" style={{ flexWrap: "nowrap" }}>
        <input type="range" min={0} max={10} aria-label={label} value={String(v)} onChange={(e) => set(f.id, e.target.value)} style={{ padding: 0, accentColor: "#8e5670" }} />
        <b className="pk" style={{ fontSize: 22, width: "1.6em" }}>{String(v)}</b>
      </span>,
    );
  if (f.type === "chips") {
    const sel = Array.isArray(v) ? (v as number[]) : [];
    return row(
      <div className="chips" role="group" aria-label={label}>
        {OPTIONS[f.id as OptionKey].map((o, i) => (
          <label className="chip" key={i}>
            <input
              type="checkbox"
              checked={sel.includes(i)}
              onChange={(e) => {
                if (e.target.checked && f.max && sel.length >= f.max) { setErr(t([`Puoi sceglierne al massimo ${f.max}.`, `You can pick up to ${f.max}.`])); return; }
                set(f.id, e.target.checked ? [...sel, i] : sel.filter((x) => x !== i));
              }}
            />
            <span>{t(o)}</span>
          </label>
        ))}
      </div>,
    );
  }
  return row(
    <input
      type={f.type}
      aria-label={label}
      value={String(v)}
      autoComplete={f.autoComplete}
      maxLength={f.type === "number" ? undefined : 200}
      {...(f.type === "number" ? { min: 14, max: 99, inputMode: "numeric" as const } : {})}
      onChange={(e) => set(f.id, e.target.value)}
    />,
  );
}
