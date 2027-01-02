"use client";

import { useState, type FormEvent } from "react";
import HcdEchange from "./echange"; import HumanCheck, { clearPass } from "./humain";

type Lang = "FR" | "EN";
type Status = "idle" | "sending" | "ok" | "error";

function HddIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 48 48" role="img" aria-label="Disque dur externe" style={{ display: "block" }}>
      <rect x="6" y="8" width="32" height="32" rx="6" fill="#1e3a5f" stroke="#22d3ee" strokeWidth="2" />
      <circle cx="22" cy="22" r="9" fill="#0b2545" stroke="#94a3b8" strokeWidth="1.6" />
      <circle cx="22" cy="22" r="3" fill="#94a3b8" />
      <path d="M22 22l6-5" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      <circle cx="14" cy="34" r="2" fill="#34d399" />
      <rect x="38" y="20" width="6" height="8" rx="1.5" fill="#94a3b8" />
      <path d="M44 24h2" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const TXT = {
  FR: {
    kick: "EXPERTISE · CONFIANCE · ACCOMPAGNEMENT", h2a: "Votre projet mérite une ", h2b: "expertise à la hauteur de vos enjeux.",
    lead: "Cybersécurité, Cloud, Infrastructure & Data. De l'analyse de vos besoins à la mise en œuvre de solutions adaptées, HCD vous accompagne dans vos projets numériques.",
    cards: [["🛡️", "Cybersécurité", "Audit, pentest, vulnérabilités, SOC / SIEM et protection Microsoft 365."], ["☁️", "Cloud & Infrastructure", "Azure, virtualisation, Kubernetes, systèmes et réseaux."], ["HDD", "Data & Récupération", "Sauvegarde, restauration et diagnostic de récupération de données."], ["🎓", "Formation & Conseil", "Sensibilisation cyber, ateliers pratiques et accompagnement technique."], ["🌐", "Réseau & Câblage", "Réseau local, fibre optique, prises RJ45, Wi-Fi, baies de brassage et mise en service."], ["🖥️", "Matériels & Logiciels", "Vérification et contrôle des postes, serveurs, licences, mises à jour et compatibilité."]],
    stepsH: "UN ACCOMPAGNEMENT EN 3 ÉTAPES", steps: ["Présentez votre besoin", "Analyse de votre demande", "Proposition personnalisée"],
    phoneL: "Téléphone", emailL: "E-mail",
    fk: "HCD / SECURE CONTACT", fh: "Parlons de votre projet.", fs: "Décrivez votre besoin pour préparer un premier échange.",
    name: "Nom et prénom *", namePh: "Votre nom", email: "E-mail *", emailPh: "nom@entreprise.fr", comp: "Entreprise / Organisation", phone: "Téléphone", opt: "Facultatif",
    s1: "01 / VOTRE PROFIL", who: ["Entreprise / PME", "Collectivité", "Association", "Particulier"],
    s2: "02 / VOTRE PRESTATION", dom: "Domaine d'intervention *", domPh: "Sélectionnez une prestation",
    doms: ["Cybersécurité (audit, pentest, vulnérabilités)", "Protection Microsoft 365", "SOC / SIEM et détection", "Cloud & Infrastructure", "Sauvegarde & récupération de données", "Formation & sensibilisation", "Réseau & câblage (fibre, RJ45, Wi-Fi)", "Vérification matériels & logiciels", "Autre / je ne sais pas encore"],
    s3: "03 / VOTRE PRIORITÉ", prio: ["Normal", "Important", "Urgent"],
    msg: "Décrivez votre projet *", msgPh: "Votre contexte, vos objectifs, les difficultés rencontrées…",
    quote: "Souhaitez-vous un devis ?", yes: "Oui", no: "Non", pref: "Contact préféré", prefs: ["E-mail", "Téléphone"],
    consent: "J'accepte que mes informations soient utilisées pour répondre à ma demande. *",
    send: "ENVOYER MA DEMANDE ↗", sending: "ENVOI EN COURS…", priv: "Vos informations restent confidentielles.",
    ok: "Merci, votre demande est bien envoyée. Nous vous répondons rapidement.", err: "L'envoi a échoué. Réessayez ou écrivez-nous directement par e-mail.", busy: "Trop de demandes en peu de temps. Réessayez dans quelques minutes.",
    prioL: "Priorité", quoteL: "Devis souhaité", prefL: "Contact préféré",
    term: "TERMINAL", illus: "ILLUSTRATION",
  },
  EN: {
    kick: "EXPERTISE · TRUST · SUPPORT", h2a: "Your project deserves ", h2b: "expertise that matches your challenges.",
    lead: "Cybersecurity, Cloud, Infrastructure & Data. From analysing your needs to delivering the right solutions, HCD supports you in your digital projects.",
    cards: [["🛡️", "Cybersecurity", "Audit, pentest, vulnerabilities, SOC / SIEM and Microsoft 365 protection."], ["☁️", "Cloud & Infrastructure", "Azure, virtualisation, Kubernetes, systems and networks."], ["HDD", "Data & Recovery", "Backup, restoration and data recovery diagnosis."], ["🎓", "Training & Advice", "Cyber awareness, hands-on workshops and technical support."], ["🌐", "Network & Cabling", "Local network, fibre optic, RJ45 sockets, Wi-Fi, patch panels and commissioning."], ["🖥️", "Hardware & Software", "Checking and auditing workstations, servers, licences, updates and compatibility."]],
    stepsH: "SUPPORT IN 3 STEPS", steps: ["Tell us what you need", "We analyse your request", "Tailored proposal"],
    phoneL: "Phone", emailL: "Email",
    fk: "HCD / SECURE CONTACT", fh: "Let's talk about your project.", fs: "Describe your need to prepare a first conversation.",
    name: "Full name *", namePh: "Your name", email: "Email *", emailPh: "name@company.com", comp: "Company / Organisation", phone: "Phone", opt: "Optional",
    s1: "01 / YOUR PROFILE", who: ["Business / SME", "Local authority", "Association", "Individual"],
    s2: "02 / YOUR SERVICE", dom: "Area of work *", domPh: "Select a service",
    doms: ["Cybersecurity (audit, pentest, vulnerabilities)", "Microsoft 365 protection", "SOC / SIEM and detection", "Cloud & Infrastructure", "Backup & data recovery", "Training & awareness", "Network & cabling (fibre, RJ45, Wi-Fi)", "Hardware & software checks", "Other / not sure yet"],
    s3: "03 / YOUR PRIORITY", prio: ["Normal", "Important", "Urgent"],
    msg: "Describe your project *", msgPh: "Your context, your goals, the difficulties you face…",
    quote: "Would you like a quote?", yes: "Yes", no: "No", pref: "Preferred contact", prefs: ["Email", "Phone"],
    consent: "I agree that my information may be used to answer my request. *",
    send: "SEND MY REQUEST ↗", sending: "SENDING…", priv: "Your information stays confidential.",
    ok: "Thank you, your request has been sent. We will reply quickly.", err: "Sending failed. Please try again or email us directly.", busy: "Too many requests in a short time. Please try again in a few minutes.",
    prioL: "Priority", quoteL: "Quote wanted", prefL: "Preferred contact",
    term: "TERMINAL", illus: "ILLUSTRATION",
  },
} as const;

const TERM: [string, string?][] = [["HCD // CYBER DEFENSE CENTER"], ["> Initializing security interface..."], ["> Cyber Defense ........", "READY"], ["> Cloud Security .......", "READY"], ["> Data Protection ......", "READY"], ["> Threat Intelligence ..", "READY"], ["> HORIZON CYBER DEFENSE"], ["> SECURE YOUR DIGITAL FUTURE"]];

const CSS = `
.hc{position:relative;z-index:10;padding:64px 20px;color:#e6f4ff}
.hc *{box-sizing:border-box}.hc-r>div{min-width:0}
.hc-g{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start}
@media (max-width:900px){.hc-g{grid-template-columns:1fr}}
.hc-k{display:inline-block;font-size:11px;letter-spacing:.2em;font-weight:800;color:#e6f4ff;margin-bottom:14px}
.hc h2{font-size:clamp(1.8rem,3.6vw,2.4rem);line-height:1.15;margin:0 0 14px;font-weight:500}
.hc h2 b{font-weight:500;color:#2fd4ff}
.hc-lead{color:#a9c4dd;font-size:.95rem;line-height:1.65;margin:0 0 18px;max-width:520px}
.hc-term{border:1px solid #1d4f80;border-radius:10px;background:#030a16;overflow:hidden;margin-bottom:16px;box-shadow:0 0 24px rgba(47,212,255,.12)}
.hc-th{display:flex;align-items:center;gap:6px;padding:8px 12px;background:#06182c;border-bottom:1px solid #12304f;font-size:10px;letter-spacing:.14em;color:#9bb7d3;font-family:Consolas,monospace}
.hc-th u{width:9px;height:9px;border-radius:999px;background:#f43f5e;text-decoration:none}.hc-th u:nth-child(2){background:#fbbf24}.hc-th u:nth-child(3){background:#34d399}
.hc-th em{margin-left:auto;font-style:normal;color:#fbbf24;font-weight:800}
.hc-tp{padding:12px 14px;font-family:Consolas,"Courier New",monospace;font-size:12.5px;line-height:1.75;color:#5eead4}
.hc-tp div{opacity:0;animation:hcL .35s ease forwards}.hc-tp div:first-child{color:#fff;font-weight:700}.hc-tp b{color:#00d9ff}
@keyframes hcL{to{opacity:1}}
.hc-c4{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:520px){.hc-c4{grid-template-columns:1fr}}
.hc-c{border:1px solid #1d4f80;background:rgba(10,29,54,.72);border-radius:14px;padding:16px}
.hc-c i{font-style:normal;font-size:1.5rem;display:block;margin-bottom:12px}.hc-c b{display:block;font-size:.95rem;margin-bottom:6px}.hc-c p{margin:0;font-size:.78rem;line-height:1.55;color:#9bb7d3}
.hc-sh{font-size:11px;letter-spacing:.2em;font-weight:800;color:#2fd4ff;margin:22px 0 12px;padding-top:18px;border-top:1px solid #12304f}
.hc-st{display:flex;align-items:center;gap:12px;margin:10px 0;font-size:.9rem}
.hc-st i{font-style:normal;width:28px;height:28px;border-radius:999px;border:1px solid #2fd4ff;color:#2fd4ff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex:none}
.hc-ct{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.hc-ct a{border:1px solid #1d4f80;border-radius:999px;padding:8px 16px;font-size:.82rem;color:#e6f4ff;text-decoration:none;background:rgba(10,29,54,.72)}
.hc-f{border:1px solid #1d4f80;background:rgba(8,24,46,.88);border-radius:20px;padding:22px;box-shadow:0 0 40px rgba(47,127,208,.15)}
.hc-fk{font-size:11px;letter-spacing:.2em;color:#2fd4ff;font-weight:800;font-family:Consolas,monospace}
.hc-f h3{margin:6px 0 6px;font-size:1.5rem;font-weight:500}.hc-fs{color:#9bb7d3;font-size:.82rem;margin:0 0 16px}
.hc-r{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:520px){.hc-r{grid-template-columns:1fr}}
.hc-f label.l{display:block;font-size:.76rem;color:#cfe3f6;margin:10px 0 5px}
.hc-in,.hc-f select,.hc-f textarea{width:100%;border-radius:10px;border:1px solid #1d4f80;background:#050f20;color:#e6f4ff;padding:11px 13px;font-size:.88rem;font-family:inherit}
.hc-in::placeholder,.hc-f textarea::placeholder{color:#5f7f9f}
.hc-f textarea{min-height:96px;resize:vertical}
.hc-sec{font-size:11px;letter-spacing:.18em;font-weight:800;color:#2fd4ff;margin:18px 0 8px;font-family:Consolas,monospace}
.hc-ch{display:flex;flex-wrap:wrap;gap:8px}
.hc-ch label{position:relative}.hc-ch input{position:absolute;opacity:0;inset:0;cursor:pointer}
.hc-ch span{display:block;border:1px solid #2a5c8a;border-radius:999px;padding:8px 16px;font-size:.8rem;background:transparent;color:#e6f4ff}
.hc-ch input:checked+span{background:linear-gradient(135deg,#22d3ee,#06b6d4);color:#031018;font-weight:700;border-color:transparent}
.hc-ch input:focus-visible+span{outline:2px solid #fff;outline-offset:2px}
.hc-ck{display:flex;gap:10px;align-items:flex-start;font-size:.76rem;color:#9bb7d3;margin:16px 0 14px;line-height:1.5}
.hc-btn{width:100%;border:0;border-radius:12px;padding:14px;font-weight:800;letter-spacing:.04em;font-size:.88rem;color:#031018;background:linear-gradient(90deg,#22d3ee,#3b82f6);cursor:pointer;font-family:inherit}
.hc-btn:disabled{opacity:.6;cursor:default}
.hc-msg{margin:12px 0 0;font-size:.85rem;border-radius:10px;padding:10px 14px;border:1px solid #2a5c8a}.hc-msg.ok{border-color:#34d399;color:#34d399}.hc-msg.err{border-color:#f43f5e;color:#fda4af}
.hc-pv{text-align:center;color:#7d97b3;font-size:.72rem;margin:12px 0 0}
.hc-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
@media (prefers-reduced-motion:reduce){.hc-tp div{animation:none;opacity:1}}
`;

export default function HcdContact({ lang, phone, email }: { lang: Lang; phone?: string | null; email?: string | null }) {
  const t = TXT[lang];
  const [who, setWho] = useState(0);
  const [prio, setPrio] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState(""); const [human, setHuman] = useState(""); const [hk, setHk] = useState(0);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const g = (k: string) => String(f.get(k) ?? "");
    const extra = `[${t.prioL} : ${t.prio[prio]} | ${t.quoteL} : ${g("quote")} | ${t.prefL} : ${g("pref")}]`;
    setStatus("sending");
    setNote("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: g("name"), email: g("email"), company: g("company"), phone: g("phone"),
          who: t.who[who], topic: g("topic"), concern: "", when: "",
          message: extra + "\n\n" + g("message"), consent: f.get("consent") === "on", website: g("website"), human,
        }),
      });
      if (r.ok) { setStatus("ok"); setNote(t.ok); form.reset(); setWho(0); setPrio(0); }
      else if (r.status === 403) { clearPass(); setHuman(""); setHk((k) => k + 1); setStatus("error"); setNote(lang === "EN" ? "Please verify again that you are human." : "Merci de refaire la vérification « humain »."); } else { setStatus("error"); setNote(r.status === 429 ? t.busy : t.err); }
    } catch {
      setStatus("error");
      setNote(t.err);
    }
  };

  return (
    <div className="hc">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="hc-g">
        <div>
          <span className="hc-k">{t.kick}</span>
          <h2>{t.h2a}<b>{t.h2b}</b></h2>
          <p className="hc-lead">{t.lead}</p>
          <div className="hc-term" aria-hidden="true">
            <div className="hc-th"><u /><u /><u />{t.term}<em>{t.illus}</em></div>
            <div className="hc-tp">{TERM.map(([a, r], i) => <div key={i} style={{ animationDelay: i * 0.25 + "s" }}>{a}{r && <> <b>{r}</b></>}</div>)}</div>
          </div>
          <div className="hc-c4">{t.cards.map((c) => <div className="hc-c" key={c[1]}><i aria-hidden="true">{c[0] === "HDD" ? <HddIcon /> : c[0]}</i><b>{c[1]}</b><p>{c[2]}</p></div>)}</div>
          <div className="hc-sh">{t.stepsH}</div>
          {t.steps.map((s, i) => <div className="hc-st" key={s}><i>{"0" + (i + 1)}</i>{s}</div>)}
          {(phone || email) && (
            <div className="hc-ct">
              {phone && <a href={"tel:" + String(phone).replace(/\s/g, "")}>☎ {phone}</a>}
              {email && <a href={"mailto:" + email}>✉ {email}</a>}
              <HcdEchange lang={lang} mode="short" />
            </div>
          )}
        </div>
        <form className="hc-f" onSubmit={submit}>
          <div className="hc-fk">{t.fk}</div>
          <h3>{t.fh}</h3>
          <p className="hc-fs">{t.fs}</p>
          <div className="hc-r">
            <div><label className="l" htmlFor="hc-name">{t.name}</label><input required className="hc-in" id="hc-name" name="name" autoComplete="name" placeholder={t.namePh} maxLength={100} /></div>
            <div><label className="l" htmlFor="hc-email">{t.email}</label><input required className="hc-in" id="hc-email" name="email" type="email" autoComplete="email" placeholder={t.emailPh} maxLength={200} /></div>
            <div><label className="l" htmlFor="hc-comp">{t.comp}</label><input className="hc-in" id="hc-comp" name="company" autoComplete="organization" placeholder={t.opt} maxLength={120} /></div>
            <div><label className="l" htmlFor="hc-phone">{t.phone}</label><input className="hc-in" id="hc-phone" name="phone" type="tel" autoComplete="tel" placeholder={t.opt} maxLength={40} /></div>
          </div>
          <div className="hc-sec">{t.s1}</div>
          <div className="hc-ch" role="radiogroup" aria-label={t.s1}>
            {t.who.map((w, i) => <label key={w}><input type="radio" name="who" checked={who === i} onChange={() => setWho(i)} /><span>{w}</span></label>)}
          </div>
          <div className="hc-sec">{t.s2}</div>
          <label className="l" htmlFor="hc-topic" style={{ display: "block", fontSize: ".76rem", margin: "0 0 5px" }}>{t.dom}</label>
          <select required id="hc-topic" name="topic" defaultValue="">
            <option value="" disabled>{t.domPh}</option>
            {t.doms.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <div className="hc-sec">{t.s3}</div>
          <div className="hc-ch" role="radiogroup" aria-label={t.s3}>
            {t.prio.map((p, i) => <label key={p}><input type="radio" name="prio" checked={prio === i} onChange={() => setPrio(i)} /><span>{p}</span></label>)}
          </div>
          <label className="l" htmlFor="hc-msg">{t.msg}</label>
          <textarea required id="hc-msg" name="message" placeholder={t.msgPh} maxLength={2800} />
          <div className="hc-r">
            <div><label className="l" htmlFor="hc-quote">{t.quote}</label><select id="hc-quote" name="quote" defaultValue={t.yes}><option>{t.yes}</option><option>{t.no}</option></select></div>
            <div><label className="l" htmlFor="hc-pref">{t.pref}</label><select id="hc-pref" name="pref" defaultValue={t.prefs[0]}>{t.prefs.map((p) => <option key={p}>{p}</option>)}</select></div>
          </div>
          <div className="hc-hp" aria-hidden="true"><label>Site web<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <label className="hc-ck"><input required type="checkbox" name="consent" /><span>{t.consent}</span></label>
          <HumanCheck key={hk} lang={lang} onPass={setHuman} /><button className="hc-btn" type="submit" disabled={status === "sending" || !human}>{status === "sending" ? t.sending : t.send}</button>
          <p role="status" aria-live="polite" className={"hc-msg" + (status === "ok" ? " ok" : status === "error" ? " err" : "")} style={{ display: note ? "block" : "none" }}>{note}</p>
          <p className="hc-pv">🔒 {t.priv}</p>
        </form>
      </div>
    </div>
  );
}
