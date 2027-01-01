"use client";

import { useState, type FormEvent } from "react";
import { SiteShell, usePrefs } from "../_site/chrome";
import HcdEchange from "../_site/echange"; import HumanCheck, { clearPass } from "../_site/humain";

type Status = "idle" | "sending" | "ok" | "error";

const RAW_CAL = process.env.NEXT_PUBLIC_CAL_URL ?? "";
const CAL = /^https:\/\/(app\.)?cal\.com\/[A-Za-z0-9_\-\/]+$/.test(RAW_CAL) ? RAW_CAL : "";

const TXT = {
  FR: {
    p1: "Réponse sous 24 h", p2: "Sans engagement",
    h1a: "Réservez un échange ou demandez ", h1b: "un devis",
    lead: "Choisissez un créneau pour en discuter, ou décrivez votre besoin : je vous réponds avec une proposition claire.",
    rk: "PRENDRE RENDEZ-VOUS", rh: "Échange de 30 minutes", rs: "Visio ou téléphone · gratuit",
    open: "Ouvrir l'agenda dans un nouvel onglet", show: "Afficher l'agenda", calnote: "L'agenda est fourni par Cal.com. Il ne se charge qu'après votre clic.", soon: "L'agenda en ligne arrive bientôt. En attendant, envoyez votre demande de devis : je vous propose un créneau par e-mail.",
    dk: "DEMANDER UN DEVIS", dh: "Décrivez votre besoin",
    svcL: "Type de prestation", svc: ["Audit sécurité", "Microsoft 365", "Cloud", "Sauvegarde", "Formation", "Autre"],
    sizeL: "Taille de l'entreprise", size: ["1 à 10 personnes", "11 à 50 personnes", "Plus de 50 personnes", "Particulier / association"],
    whenL: "Délai souhaité", when: ["Urgent", "Dans le mois", "Dans 3 mois", "Pas pressé"],
    name: "Nom et prénom *", email: "E-mail *", phone: "Téléphone (facultatif)", msg: "Votre besoin *", msgPh: "Quelques lignes suffisent : contexte, objectifs, difficultés…",
    consent: "J'accepte que mes informations soient utilisées pour répondre à ma demande. *",
    send: "Envoyer ma demande", sending: "Envoi en cours…",
    ok: "Merci, votre demande de devis est bien envoyée. Je vous réponds rapidement.", err: "L'envoi a échoué. Réessayez ou écrivez-nous directement par e-mail.", busy: "Trop de demandes en peu de temps. Réessayez dans quelques minutes.",
    tag: "Devis en ligne", direct: "Vous préférez échanger directement ?",
  },
  EN: {
    p1: "Reply within 24 h", p2: "No commitment",
    h1a: "Book a call or request ", h1b: "a quote",
    lead: "Pick a time slot to talk it over, or describe your need: I will reply with a clear proposal.",
    rk: "BOOK A MEETING", rh: "30-minute call", rs: "Video or phone · free",
    open: "Open the calendar in a new tab", show: "Show the calendar", calnote: "The calendar is provided by Cal.com. It only loads after you click.", soon: "The online calendar is coming soon. Meanwhile, send your quote request and I will suggest a time slot by e-mail.",
    dk: "REQUEST A QUOTE", dh: "Describe your need",
    svcL: "Type of service", svc: ["Security audit", "Microsoft 365", "Cloud", "Backup", "Training", "Other"],
    sizeL: "Company size", size: ["1 to 10 people", "11 to 50 people", "Over 50 people", "Individual / association"],
    whenL: "Desired timing", when: ["Urgent", "Within a month", "Within 3 months", "No rush"],
    name: "Full name *", email: "Email *", phone: "Phone (optional)", msg: "Your need *", msgPh: "A few lines are enough: context, goals, difficulties…",
    consent: "I agree that my information may be used to answer my request. *",
    send: "Send my request", sending: "Sending…",
    ok: "Thank you, your quote request has been sent. I will reply shortly.", err: "Sending failed. Try again or write to us directly by e-mail.", busy: "Too many requests in a short time. Please try again in a few minutes.",
    tag: "Online quote", direct: "Prefer to talk directly?",
  },
} as const;

const CSS = `
.dv{padding:10px 0 48px;animation:dvIn .6s ease both}
.dv-p span{display:inline-block;border:1px solid var(--line);color:var(--acc);border-radius:999px;padding:5px 14px;font-size:.74rem;margin:0 8px 8px 0;background:color-mix(in srgb,var(--card) 70%,transparent)}
.dv h1{font-size:clamp(1.8rem,4.2vw,2.6rem);margin:6px 0 8px;line-height:1.12}
.dv h1 b{background:linear-gradient(90deg,#2fd4ff,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent}
.dv-lead{color:var(--mut);max-width:620px;line-height:1.6;margin:0 0 22px}
.dv-g{display:grid;grid-template-columns:1fr 1.15fr;gap:22px;align-items:start}
@media (max-width:900px){.dv-g{grid-template-columns:1fr}}
.dv-c{border:1px solid var(--line);background:color-mix(in srgb,var(--card) 85%,transparent);border-radius:20px;padding:22px;min-width:0}
.dv-k{font-size:.68rem;letter-spacing:.16em;font-weight:800;color:var(--acc);margin-bottom:8px}
.dv-c h2{font-size:1.15rem;margin:0 0 2px}.dv-s{color:var(--mut);font-size:.82rem;margin:0 0 12px}
.dv-fr{width:100%;height:520px;border:1px solid var(--line);border-radius:14px;background:#fff}
.dv-ph{height:250px;border:1px dashed var(--line);border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
.dv-ph p{margin:0;font-size:.82rem;color:var(--mut);max-width:300px;line-height:1.5}
.dv-ph .dv-send{margin-top:0}
.dv-b{display:inline-block;margin-top:12px;border-radius:999px;border:1px solid var(--acc);color:var(--acc);padding:9px 18px;font-size:.82rem;text-decoration:none}
.dv-x{margin-top:18px}
.dv-soon{border:1px dashed var(--line);border-radius:14px;padding:18px;color:var(--mut);font-size:.88rem;line-height:1.6}
.dv-c *{box-sizing:border-box}
.dv label.l{display:block;font-size:.76rem;color:var(--mut);margin:14px 0 6px}
.dv-r{display:flex;flex-wrap:wrap;gap:8px}
.dv-r label{cursor:pointer}.dv-r input{position:absolute;opacity:0;pointer-events:none}
.dv-r span{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:.78rem}
.dv-r input:checked+span{background:color-mix(in srgb,var(--acc) 18%,transparent);border-color:var(--acc)}
.dv-r input:focus-visible+span{outline:2px solid var(--acc);outline-offset:2px}
.dv-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:640px){.dv-2{grid-template-columns:1fr}}
.dv input[type=text],.dv input[type=email],.dv input[type=tel],.dv textarea{width:100%;border:1px solid var(--line);border-radius:12px;background:color-mix(in srgb,var(--card) 60%,transparent);color:inherit;padding:10px 12px;font:inherit;font-size:.88rem}
.dv textarea{min-height:96px;resize:vertical}
.dv-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.dv-ck{display:flex;gap:8px;align-items:flex-start;font-size:.76rem;color:var(--mut);margin:14px 0 4px}
.dv-send{margin-top:12px;border:0;border-radius:999px;background:linear-gradient(135deg,#00c6ff,#0072ff);color:#fff;font-weight:700;padding:12px 26px;cursor:pointer;font-family:inherit}
.dv-send:disabled{opacity:.6;cursor:default}
.dv-n{margin-top:12px;font-size:.84rem}.dv-n.ok{color:#34d399}.dv-n.er{color:#f87171}
@keyframes dvIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.dv{animation:none}}
`;

export default function DevisPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TXT[lang];
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState(""); const [human, setHuman] = useState(""); const [hk, setHk] = useState(0);
  const [showCal, setShowCal] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const g = (k: string) => String(f.get(k) ?? "");
    setStatus("sending");
    setNote("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: g("name"), email: g("email"), company: "", phone: g("phone"),
          who: g("size"), topic: g("svc"), concern: "", when: g("when"),
          message: `[${t.tag} | ${t.sizeL} : ${g("size")} | ${t.whenL} : ${g("when")}]\n\n${g("message")}`,
          consent: f.get("consent") === "on", website: g("website"), human,
        }),
      });
      if (r.ok) { setStatus("ok"); setNote(t.ok); form.reset(); }
      else if (r.status === 403) { clearPass(); setHuman(""); setHk((k) => k + 1); setStatus("error"); setNote(lang === "EN" ? "Please verify again that you are human." : "Merci de refaire la vérification « humain »."); } else { setStatus("error"); setNote(r.status === 429 ? t.busy : t.err); }
    } catch {
      setStatus("error");
      setNote(t.err);
    }
  };

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="dv">
        <div className="dv-p"><span>{t.p1}</span><span>{t.p2}</span></div>
        <h1>{t.h1a}<b>{t.h1b}</b></h1>
        <p className="dv-lead">{t.lead}</p>
        <div className="dv-g">
          <section className="dv-c" aria-label={t.rh}>
            <div className="dv-k">{t.rk}</div>
            <h2>{t.rh}</h2>
            <p className="dv-s">{t.rs}</p>
            {CAL ? (
              <>
                {showCal ? (
                  <iframe className="dv-fr" title={t.rh} loading="lazy" src={CAL + "?embed=true&theme=dark"} />
                ) : (
                  <div className="dv-ph">
                    <button type="button" className="dv-send" onClick={() => setShowCal(true)}>{t.show}</button>
                    <p>{t.calnote}</p>
                  </div>
                )}
                <a className="dv-b" href={CAL} target="_blank" rel="noopener noreferrer">{t.open}</a>
              </>
            ) : (
              <div className="dv-soon">{t.soon}</div>
            )}
            <div className="dv-x"><HcdEchange lang={lang} mode="full" intro={t.direct} /></div>
          </section>
          <section className="dv-c" aria-label={t.dh}>
            <div className="dv-k">{t.dk}</div>
            <h2>{t.dh}</h2>
            <form onSubmit={submit}>
              <label className="l">{t.svcL}</label>
              <div className="dv-r">{t.svc.map((s, i) => <label key={s}><input type="radio" name="svc" value={s} defaultChecked={i === 0} /><span>{s}</span></label>)}</div>
              <label className="l">{t.sizeL}</label>
              <div className="dv-r">{t.size.map((s, i) => <label key={s}><input type="radio" name="size" value={s} defaultChecked={i === 0} /><span>{s}</span></label>)}</div>
              <label className="l">{t.whenL}</label>
              <div className="dv-r">{t.when.map((s, i) => <label key={s}><input type="radio" name="when" value={s} defaultChecked={i === 1} /><span>{s}</span></label>)}</div>
              <div className="dv-2">
                <div><label className="l" htmlFor="dv-n">{t.name}</label><input id="dv-n" required type="text" name="name" maxLength={120} autoComplete="name" /></div>
                <div><label className="l" htmlFor="dv-e">{t.email}</label><input id="dv-e" required type="email" name="email" maxLength={160} autoComplete="email" /></div>
              </div>
              <label className="l" htmlFor="dv-p">{t.phone}</label>
              <input id="dv-p" type="tel" name="phone" maxLength={40} autoComplete="tel" />
              <label className="l" htmlFor="dv-m">{t.msg}</label>
              <textarea id="dv-m" required name="message" maxLength={2500} placeholder={t.msgPh} />
              <div className="dv-hp" aria-hidden="true"><label>Site web<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <label className="dv-ck"><input required type="checkbox" name="consent" /><span>{t.consent}</span></label>
              <HumanCheck key={hk} lang={lang} onPass={setHuman} /><button className="dv-send" type="submit" disabled={status === "sending" || !human}>{status === "sending" ? t.sending : t.send}</button>
              <div className={"dv-n " + (status === "ok" ? "ok" : status === "error" ? "er" : "")} role="status" aria-live="polite">{note}</div>
            </form>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
