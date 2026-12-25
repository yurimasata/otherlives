import { ANCHOR_CODES, BIG5, IKIGAI, OPTIONS, RIASEC, tr, type Lang, type Pair } from "@/lib/questionnaire";
import type { Scores } from "@/lib/scoring";
import type { FullReport, LightReport } from "@/lib/report";
import type { Answers } from "@/lib/validation";

interface Props {
  lang: Lang;
  reportLang: Lang;
  holder: string;
  code: string;
  createdAt: string;
  scores: Scores;
  answers: Answers;
  light: LightReport | null;
  full: FullReport | null;
}

function Section({ lab, title, children }: { lab: string; title?: string; children: React.ReactNode }) {
  return (
    <div className="street">
      <div className="row"><h2>{lab}</h2>{title && <span className="lab">{title}</span>}</div>
      {children}
    </div>
  );
}

const List = ({ items }: { items?: string[] }) => <ul>{(items ?? []).map((x, i) => <li key={i}>{x}</li>)}</ul>;

function Bars({ rows, color }: { rows: [string, number][]; color: string }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <div className="hb">
      {rows.map(([n, v]) => (
        <div key={n}>
          <span className={v === max ? "top" : ""}>{n}</span>
          <i><b style={{ width: `${v}%`, background: color }} /></i>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
}

function Ikigai({ lang, s }: { lang: Lang; s: Record<string, number> }) {
  return (
    <div className="eq">
      {IKIGAI.map(([k, name, c]) => (
        <div className="col" key={k}>
          <div className="b" style={{ ["--h" as string]: `${Math.max(12, s[k] ?? 0)}%`, ["--c" as string]: c }}><span>{s[k]}</span></div>
          <div className="n">{tr(lang, name)}</div>
        </div>
      ))}
    </div>
  );
}

export function ReportView({ lang, reportLang, holder, code, createdAt, scores, answers, light, full }: Props) {
  const t = (p: Pair) => tr(lang, p);
  const r = full ?? light;
  if (!r) return null;
  const ik = full ? full.ikigai.punteggi : light!.ikigai;
  const date = new Date(createdAt).toLocaleDateString(lang === "en" ? "en-GB" : "it-IT", { day: "numeric", month: "long", year: "numeric" });
  const anchors = scores.ancore.map((c) => {
    const i = ANCHOR_CODES.indexOf(c as (typeof ANCHOR_CODES)[number]);
    return i >= 0 ? t(OPTIONS.ancore[i]) : c;
  });

  return (
    <div>
      <div className="rgrid">
        <div className="idcard">
          <div className="row" style={{ justifyContent: "space-between" }}><span className="pid"><span>Purpose</span><span>ID</span></span><span className="lab">{date}</span></div>
          <div className="code">{code}</div>
          <div><div className="lab">{t(["Intestato a", "Issued to"])}</div><div className="arch">{holder}</div></div>
          <div><div className="lab">{t(["Archetipo", "Archetype"])}</div><div className="arch">{r.archetipo.nome}</div></div>
          <div className="row" style={{ justifyContent: "space-between", alignItems: "end" }}>
            {full ? (
              <div><div className="lab">{t(["Potenziale", "Potential"])}</div><div style={{ fontWeight: 900, fontSize: 56, lineHeight: 0.9 }}>{full.indicatore_futuro.potenziale}</div></div>
            ) : (
              <div><div className="lab">{t(["Versione", "Edition"])}</div><div className="arch">{t(["Parte 1 · Panoramica", "Part 1 · Overview"])}</div></div>
            )}
            {scores.codice && (
              <div style={{ textAlign: "end" }}><div className="lab">{t(["Codice interessi", "Interest code"])}</div><div style={{ fontWeight: 900, fontSize: 34, lineHeight: 1 }}>{scores.codice}</div></div>
            )}
          </div>
        </div>
        <div>
          <p className="lab">{t(["Il tuo scopo", "Your purpose"])}</p>
          <p className="statement">{r.frase_guida}</p>
          <p style={{ color: "var(--txt)" }}>{r.archetipo.descrizione} {r.sintesi}</p>
          <div className="cols" style={{ marginTop: 18 }}>
            <div><h3>{t(["Punti di forza", "Strengths"])}</h3><List items={r.forze} /></div>
            {full && <div><h3>{t(["Aree di attenzione", "Watch-outs"])}</h3><List items={full.rischi} /></div>}
          </div>
        </div>
      </div>

      {reportLang !== lang && (
        <p className="note" style={{ marginTop: 12 }}>{t(["I testi del report restano nella lingua in cui è stato generato.", "Report texts stay in the language the report was generated in."])}</p>
      )}

      {!full && light && (
        <Section lab={t(["La radice che ti parla oggi", "The root speaking to you today"])}>
          <p className="statement" style={{ color: "var(--mint)" }}>{light.radice_chiave.radice}</p>
          <p style={{ color: "var(--txt)", maxWidth: "44em" }}>{light.radice_chiave.messaggio}</p>
        </Section>
      )}

      {full && (
        <Section lab={t(["Le tue radici", "Your roots"])} title={t(["Cosa ti dice ogni saggezza", "What each wisdom tells you"])}>
          <div className="scroll"><table className="stack"><thead><tr><th>{t(["Radice", "Root"])}</th><th>{t(["Per te", "For you"])}</th></tr></thead>
            <tbody>{full.radici.map((x, i) => <tr key={i}><td className="t" data-l={t(["Radice", "Root"])}>{x.radice}</td><td data-l={t(["Per te", "For you"])}>{x.messaggio}</td></tr>)}</tbody></table></div>
        </Section>
      )}

      {full ? (
        <Section lab={t(["Gli incroci", "Crossroads"])} title={t(["Dove le radici si incontrano", "Where the roots meet"])}>
          <div className="scroll"><table className="stack">
            <thead><tr><th>{t(["Compatibilità", "Fit"])}</th><th>{t(["Percorso", "Path"])}</th><th>{t(["Radici", "Roots"])}</th><th>{t(["Perché", "Why"])}</th><th>{t(["Primo passo", "First step"])}</th></tr></thead>
            <tbody>{full.percorsi.map((p, i) => (
              <tr key={i}>
                <td data-l={t(["Compatibilità", "Fit"])}><span className="pct">{p.compatibilita}%</span></td>
                <td className="t" data-l={t(["Percorso", "Path"])}>{p.titolo}</td>
                <td data-l={t(["Radici", "Roots"])}>{p.radici}</td>
                <td data-l={t(["Perché", "Why"])}>{p.perche}</td>
                <td data-l={t(["Primo passo", "First step"])}>{p.primo_passo}</td>
              </tr>
            ))}</tbody>
          </table></div>
        </Section>
      ) : null}
      {full && (full.formazione?.length ?? 0) > 0 && (
        <Section lab={t(["Completa le tue competenze", "Round out your skills"])} title={t(["Formazione consigliata", "Recommended learning"])}>
          {full.contesto && <p style={{ color: "var(--txt)", maxWidth: "44em" }}>{full.contesto}</p>}
          <div className="lives">{full.formazione.map((f, i) => (
            <div className="life" key={i}><p className="lab">{f.tipo}</p><h3>{f.tema}</h3><p style={{ marginBottom: 0 }}>{f.perche}</p></div>
          ))}</div>
        </Section>
      )}
      {full ? null : (
        light && (
          <Section lab={t(["Gli incroci", "Crossroads"])} title={t(["Nel report completo", "In the full report"])}>
            <div className="locked">
              <p className="lab">{t(["I tuoi tre percorsi più compatibili", "Your three best-fitting paths"])}</p>
              <List items={light.anteprima_percorsi} />
              <p className="note">{t(["Perché ti somigliano, quali radici li sostengono, compatibilità e primo passo concreto: li trovi nel report completo.", "Why they fit you, which roots support them, fit score and a concrete first step: all in the full report."])}</p>
            </div>
          </Section>
        )
      )}

      <Section lab={t(["Le quattro frequenze", "The four frequencies"])} title="Ikigai">
        <div className="two">
          <div><Ikigai lang={lang} s={ik} /></div>
          {full && (
            <div className="cols">
              {(["ami", "bravo", "mondo", "pagato"] as const).map((k, i) => (
                <div key={k}><h3 style={{ color: IKIGAI[i][2] }}>{tr(lang, IKIGAI[i][1])}</h3><List items={full.ikigai.cerchi[k]} /></div>
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section lab={t(["Come sei fatto", "How you are made"])} title={t(["Conosci te stesso", "Know thyself"])}>
        <div className="two">
          <Bars rows={BIG5.map(([k, n]) => [tr(lang, n), scores.big5[k] ?? 0])} color="var(--lil)" />
          <div>
            {scores.codice && (
              <>
                <p className="lab">{t(["Codice interessi", "Interest code"])}</p>
                <div className="bigcode" style={{ fontSize: 72 }}>{scores.codice}</div>
                <p className="note">{scores.codice.split("").map((k) => tr(lang, RIASEC.find((x) => x[0] === k)?.[1] ?? ["", ""])).join(" · ")}</p>
              </>
            )}
            {full && <p style={{ color: "var(--txt)" }}>{full.personalita_lettura} {full.interessi_lettura}</p>}
          </div>
        </div>
      </Section>

      {full?.mente && (
        <Section lab={t(["La tua mente", "Your mind"])} title={t(["La lente delle neuroscienze", "The neuroscience lens"])}>
          <div className="two">
            <p style={{ color: "var(--txt)", margin: 0 }}>{full.mente.lettura}</p>
            <div>
              {full.mente.leva && (
                <>
                  <p className="lab">{t(["La tua leva", "Your lever"])}</p>
                  <p className="statement" style={{ color: "var(--sky)" }}>{full.mente.leva}</p>
                </>
              )}
              <h3>{t(["Le tue condizioni ideali", "Your ideal conditions"])}</h3>
              <List items={full.mente.condizioni} />
            </div>
          </div>
        </Section>
      )}

      {anchors.length > 0 && (
        <Section lab={t(["Ciò a cui non rinunci", "What you won't give up"])}>
          <p className="statement" style={{ color: "var(--mint)" }}>{anchors.join(" · ")}</p>
          {full && <p style={{ color: "var(--txt)", maxWidth: "44em" }}>{full.valori_lettura}</p>}
        </Section>
      )}

      {full && (
        <>
          <Section lab={t(["Tre futuri", "Three futures"])} title={t(["I prossimi cinque anni", "The next five years"])}>
            <div className="lives">
              {[answers.vita1, answers.vita2, answers.vita3].map((vi, i) => {
                const txt = typeof vi === "number" ? t(OPTIONS.vita[vi] ?? ["", ""]) : String(vi ?? "");
                const v = full.vite[i];
                return (
                  <div className="life" key={i}>
                    <p className="lab">{t(["Vita", "Life"])} {i + 1}{v ? ` · ${t(["risonanza", "resonance"])} ${v.risonanza}` : ""}</p>
                    <h3>{v?.titolo}</h3>
                    <p className="note" style={{ color: "var(--txt)" }}>{txt}</p>
                    {v?.commento && <p style={{ marginBottom: 0 }}>{v.commento}</p>}
                  </div>
                );
              })}
            </div>
          </Section>
          <Section lab={t(["Segnali sul futuro", "Signals about your future"])} title={t(["Se segui l'incrocio migliore", "If you follow the best crossroad"])}>
            <div className="time">
              <div><b>{t(["+1 anno", "+1 year"])}</b>{full.previsione.anno1}</div>
              <div><b>{t(["+3 anni", "+3 years"])}</b>{full.previsione.anno3}</div>
              <div><b>{t(["+5 anni", "+5 years"])}</b>{full.previsione.anno5}</div>
            </div>
            <p className="note" style={{ marginTop: 14 }}>{full.indicatore_futuro.spiegazione}</p>
          </Section>
          <Section lab={t(["Piano di 90 giorni", "90-day plan"])}>
            <div className="scroll"><table className="stack"><thead><tr><th>{t(["Periodo", "Period"])}</th><th>{t(["Azione", "Action"])}</th></tr></thead>
              <tbody>{full.piano90.map((p, i) => <tr key={i}><td className="t" data-l={t(["Periodo", "Period"])}>{p.periodo}</td><td data-l={t(["Azione", "Action"])}>{p.azione}</td></tr>)}</tbody></table></div>
          </Section>
        </>
      )}

      <p className="note" style={{ marginTop: 32 }}>
        {t(["Report generato a partire dalle tue risposte, secondo il metodo Purposy. È uno strumento di riflessione e orientamento, non una diagnosi psicologica né una garanzia di risultato.", "Report generated from your answers, following the Purposy method. It is a tool for reflection and guidance, not a psychological diagnosis or a guarantee of results."])}
      </p>
    </div>
  );
}
