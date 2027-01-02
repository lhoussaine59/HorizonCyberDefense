"use client";

// hcd-sensibilisation : page de presentation des formations de sensibilisation (prix a renseigner dans PRIX)
import { useEffect, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";
import HumanCheck from "../_site/humain";

type Bi = [string, string];

const dl = (i: number) => ({ "--d": i * 90 + "ms" }) as React.CSSProperties;

/* Adresse encodee (base64) : affichee seulement apres la verification humaine */
const MAIL_B64 = "Y29udGFjdEBob3Jpem9uY3liZXJkZWZlbnNlLmZy";

/* Prix : laisser vide tant que le tarif n'est pas fixe. Exemple : express: "a partir de 300 EUR HT" */
const PRIX = { express: "", bases: "", ecole: "" };

const PUBLICS: { t: Bi; s: Bi }[] = [
  { t: ["PME & PMI", "Small & mid-sized businesses"], s: ["Équipes, dirigeants et services administratifs.", "Teams, managers and administrative staff."] },
  { t: ["Syndicats & associations", "Unions & associations"], s: ["Élus, permanents et adhérents.", "Representatives, staff and members."] },
  { t: ["Salariés", "Employees"], s: ["Tous métiers, sans prérequis techniques.", "Every job, no technical background needed."] },
  { t: ["Écoles & jeunes", "Schools & young people"], s: ["Élèves, enseignants et parents.", "Pupils, teachers and parents."] },
];

const OFFRES: { k: "express" | "bases" | "ecole"; t: Bi; s: Bi; pts: Bi[] }[] = [
  { k: "express", t: ["Sensibilisation express", "Express awareness session"], s: ["Une session courte pour toute l'équipe : l'essentiel à retenir.", "A short session for the whole team: the essentials to remember."], pts: [["Les menaces les plus courantes", "The most common threats"], ["Les bons réflexes au quotidien", "Good everyday habits"], ["Aide-mémoire remis à chacun", "A memo for everyone"]] },
  { k: "bases", t: ["Formation aux bases de la cybersécurité", "Cybersecurity basics training"], s: ["Un programme plus complet, avec exercices pratiques, adapté à votre organisation.", "A fuller programme with hands-on exercises, tailored to your organisation."], pts: [["Programme construit avec vous", "Programme built with you"], ["Exemples concrets de votre métier", "Real examples from your line of work"], ["Exercices et mises en situation", "Exercises and role-play"]] },
  { k: "ecole", t: ["Interventions en établissements scolaires", "School sessions"], s: ["Pour les élèves, les enseignants et les parents, avec un langage adapté à l'âge.", "For pupils, teachers and parents, with age-appropriate language."], pts: [["Ateliers ludiques et interactifs", "Fun, interactive workshops"], ["Vie privée, réseaux sociaux, harcèlement", "Privacy, social media, bullying"], ["Conseils pour les familles", "Advice for families"]] },
];

const PROG: Bi[] = [
  ["Repérer l'hameçonnage", "Spotting phishing"],
  ["Mots de passe solides", "Strong passwords"],
  ["Double authentification", "Two-factor authentication"],
  ["Sauvegardes", "Backups"],
  ["Appareils mobiles & télétravail", "Mobile devices & remote work"],
  ["Réflexes en cas d'incident", "What to do in an incident"],
];

const STEPS: { t: Bi; s: Bi }[] = [
  { t: ["On échange", "We talk"], s: ["Vos besoins, votre public, vos contraintes.", "Your needs, your audience, your constraints."] },
  { t: ["Session adaptée", "Tailored session"], s: ["Exemples concrets, en présentiel ou en visio.", "Concrete examples, on site or online."] },
  { t: ["Bilan", "Wrap-up"], s: ["Aide-mémoire des bons réflexes pour chacun.", "A memo of good habits for everyone."] },
];

const TX = {
  FR: {
    kicker: "SENSIBILISATION & FORMATION", h1a: "Formez vos équipes aux bases ", h1b: "de la cybersécurité.",
    lead: "Des sessions de sensibilisation claires et concrètes, adaptées à votre organisation : pour que chacun connaisse les bons réflexes et sache quoi faire en cas de doute.",
    cta: "Demander une formation", reply: "Réponse par e-mail", verify: "Vérifiez que vous êtes un humain pour afficher l'adresse.", open: "Ouvrir mon e-mail", or: "Ou écrivez à :", who: "POUR QUI ?", offers: "NOS PRESTATIONS", prog: "AU PROGRAMME", how: "COMMENT ÇA SE PASSE",
    price: "Tarif", soon: "Tarif à venir", quote: "Sur devis, selon votre organisation.",
    needT: "Un besoin précis ? Parlons-en.", needS: "Décrivez votre organisation et le nombre de personnes : je reviens vers vous par e-mail.",
    kids: "Jeunes de 9 à 15 ans : découvrez aussi nos ateliers →", subject: "Demande de formation / sensibilisation",
    body: "Bonjour,\n\nOrganisation :\nNombre de personnes :\nPublic (salariés, élèves…) :\nPrestation souhaitée :\n\nMerci.",
    title: "Sensibilisation et formation à la cybersécurité pour les équipes | HCD",
  },
  EN: {
    kicker: "AWARENESS & TRAINING", h1a: "Train your teams in the basics ", h1b: "of cybersecurity.",
    lead: "Clear, practical awareness sessions tailored to your organisation, so everyone knows the good habits and what to do when in doubt.",
    cta: "Request a training", reply: "Reply by e-mail", verify: "Please confirm you are human to show the address.", open: "Open my e-mail", or: "Or write to:", who: "WHO IS IT FOR?", offers: "OUR SERVICES", prog: "PROGRAMME", how: "HOW IT WORKS",
    price: "Price", soon: "Price coming soon", quote: "Quote on request, based on your organisation.",
    needT: "A specific need? Let's talk.", needS: "Describe your organisation and the number of people: I will get back to you by e-mail.",
    kids: "Ages 9 to 15: discover our workshops too →", subject: "Training / awareness request",
    body: "Hello,\n\nOrganisation:\nNumber of people:\nAudience (employees, pupils…):\nService wanted:\n\nThank you.",
    title: "Cybersecurity awareness and training for teams | HCD",
  },
} as const;

const CSS = `
.sn{max-width:1080px;margin:0 auto;padding:8px 0 24px}
.sn-k{display:inline-block;border:1px solid #fbbf24;color:#fbbf24;border-radius:999px;padding:4px 14px;font-size:.72rem;font-weight:800;letter-spacing:.08em}
.sn h1{font-size:clamp(1.7rem,4vw,2.5rem);line-height:1.15;margin:14px 0 10px;color:var(--fg)}.sn h1 em{color:var(--acc);font-style:normal}
.sn-lead{color:var(--mut);max-width:760px;line-height:1.7;font-size:1.02rem}
.sn-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:18px}
.sn-cta{display:inline-flex;align-items:center;gap:8px;border:2px solid #fbbf24;border-radius:999px;padding:10px 22px;font-weight:800;color:#ffecbe;background:rgba(251,191,36,.10);text-decoration:none;font-size:.92rem}
.sn-cta:hover{box-shadow:0 0 14px rgba(251,191,36,.35)}
.sn-chip{border:1px solid var(--line);border-radius:999px;padding:6px 14px;color:var(--mut);font-size:.8rem;background:var(--chip)}
.sn-h{color:var(--acc);font-size:.78rem;font-weight:800;letter-spacing:.1em;margin:34px 0 12px}
.sn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}
.sn-card{border:1px solid var(--line);border-radius:16px;padding:16px 18px;background:var(--card)}
.sn-card b{display:block;color:var(--fg);margin:6px 0 4px}.sn-card p{color:var(--mut);font-size:.88rem;line-height:1.55;margin:0}
.sn-dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:var(--acc)}
.sn-offer{display:flex;flex-direction:column;gap:8px}
.sn-offer ul{margin:4px 0 0;padding:0;list-style:none;display:grid;gap:6px}
.sn-offer li{color:var(--mut);font-size:.86rem;padding-left:18px;position:relative}.sn-offer li:before{content:"✓";position:absolute;left:0;color:var(--acc)}
.sn-price{margin-top:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px}
.sn-pill{border:1px solid #fbbf24;color:#fbbf24;border-radius:999px;padding:4px 14px;font-size:.8rem;font-weight:800}
.sn-pill.set{border-color:var(--acc);color:var(--acc)}
.sn-quote{color:var(--mut);font-size:.78rem}
.sn-chips{display:flex;gap:10px;flex-wrap:wrap}
.sn-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.sn-n{display:inline-flex;width:30px;height:30px;border:2px solid var(--acc);color:var(--acc);border-radius:50%;align-items:center;justify-content:center;font-weight:800;margin-right:10px}
.sn-box{margin-top:36px;border:1px solid var(--acc);border-radius:18px;padding:20px 24px;background:var(--card);display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.sn-box b{color:var(--fg);font-size:1.1rem}.sn-box p{color:var(--mut);margin:4px 0 0;font-size:.92rem}
.sn-hc{flex-basis:100%;border-top:1px solid var(--line);padding-top:14px}.sn-hc p{margin:0 0 10px}
.sn-act{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.sn-act b{color:var(--fg)}
button.sn-cta{cursor:pointer;font-family:inherit}
.sn-js [data-rv]{opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease;transition-delay:var(--d,0ms)}
.sn-js [data-rv].sn-in{opacity:1;transform:none}
.sn-js [data-rv].sn-done{transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;transition-delay:0ms}
.sn-js .sn-card.sn-done:hover{transform:translateY(-3px);border-color:var(--acc)}
@media (prefers-reduced-motion:reduce){.sn-js [data-rv]{opacity:1;transform:none;transition:none}}
.sn-kids{display:inline-block;margin-top:22px;color:var(--mut);text-decoration:none}.sn-kids:hover{color:var(--acc)}
.st[data-theme="light"] .sn-cta{color:#7a4a00;background:#fff6dc;border-color:#d9a441}
.st[data-theme="light"] .sn-k,.st[data-theme="light"] .sn-pill:not(.set){color:#b45309;border-color:#d9a441}
`;

export default function SensibilisationPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const L = lang as Lang;
  const li = L === "FR" ? 0 : 1;
  const t = TX[L];
  const [ask, setAsk] = useState(false);
  const [human, setHuman] = useState(false);
  const addr = human ? atob(MAIL_B64) : "";
  const mail = addr ? "mailto:" + addr + "?subject=" + encodeURIComponent(t.subject) + "&body=" + encodeURIComponent(t.body) : "";

  useEffect(() => { document.title = t.title; }, [t.title]);

  /* Apparition douce, une seule fois par element (desactivee si l'utilisateur reduit les animations) */
  useEffect(() => {
    const root = document.querySelector(".sn");
    if (!root) return;
    root.classList.add("sn-js");
    const els = Array.from(root.querySelectorAll("[data-rv]"));
    const show = (el: Element) => { el.classList.add("sn-in"); window.setTimeout(() => el.classList.add("sn-done"), 1100); };
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(show); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="sn">
        <section>
          <span className="sn-k" data-rv style={dl(0)}>{t.kicker}</span>
          <h1 data-rv style={dl(1)}>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="sn-lead" data-rv style={dl(2)}>{t.lead}</p>
          <div className="sn-row" data-rv style={dl(3)}>
            <a className="sn-cta" href="#demande" onClick={() => setAsk(true)}><span aria-hidden="true">&#9993;</span>{t.cta}</a>
            <span className="sn-chip">{t.reply}</span>
          </div>
        </section>

        <h2 className="sn-h" data-rv>{t.who}</h2>
        <div className="sn-grid">
          {PUBLICS.map((p, i) => (
            <div className="sn-card" data-rv style={dl(i)} key={p.t[0]}><span className="sn-dot" /><b>{p.t[li]}</b><p>{p.s[li]}</p></div>
          ))}
        </div>

        <h2 className="sn-h" data-rv>{t.offers}</h2>
        <div className="sn-grid">
          {OFFRES.map((o, i) => (
            <div className="sn-card sn-offer" data-rv style={dl(i)} key={o.k}>
              <b>{o.t[li]}</b>
              <p>{o.s[li]}</p>
              <ul>{o.pts.map((p) => <li key={p[0]}>{p[li]}</li>)}</ul>
              <div className="sn-price">
                {PRIX[o.k] ? <span className="sn-pill set">{t.price} : {PRIX[o.k]}</span> : <span className="sn-pill">{t.soon}</span>}
                <span className="sn-quote">{t.quote}</span>
              </div>
            </div>
          ))}
        </div>

        <h2 className="sn-h" data-rv>{t.prog}</h2>
        <div className="sn-chips">{PROG.map((p, i) => <span className="sn-chip" data-rv style={dl(i)} key={p[0]}>{p[li]}</span>)}</div>

        <h2 className="sn-h" data-rv>{t.how}</h2>
        <div className="sn-steps">
          {STEPS.map((s, i) => (
            <div className="sn-card" data-rv style={dl(i)} key={s.t[0]}><span className="sn-n">{i + 1}</span><b style={{ display: "inline" }}>{s.t[li]}</b><p style={{ marginTop: 8 }}>{s.s[li]}</p></div>
          ))}
        </div>

        <div className="sn-box" id="demande" data-rv>
          <div><b>{t.needT}</b><p>{t.needS}</p></div>
          {!ask && <button type="button" className="sn-cta" onClick={() => setAsk(true)}><span aria-hidden="true">&#9993;</span>{t.cta}</button>}
          {ask && !human && (
            <div className="sn-hc">
              <p>{t.verify}</p>
              <HumanCheck lang={lang} onPass={(p) => setHuman(Boolean(p))} />
            </div>
          )}
          {human && (
            <div className="sn-act">
              <a className="sn-cta" href={mail}><span aria-hidden="true">&#9993;</span>{t.open}</a>
              <span className="sn-quote">{t.or} <b>{addr}</b></span>
            </div>
          )}
        </div>
        <a className="sn-kids" data-rv href="/ateliers-jeunes">{t.kids}</a>
      </main>
    </SiteShell>
  );
}
