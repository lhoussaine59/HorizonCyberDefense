"use client";

import { useEffect, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

const CSS = `
.aj-trio{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:var(--card);margin:6px 0 10px}
.aj-trio div{padding:26px 18px;text-align:center;border-right:1px solid var(--line)}
.aj-trio div:last-child{border-right:0}
.aj-trio strong{display:block;font:800 1.25rem Georgia,serif;letter-spacing:.14em;color:var(--acc)}
.aj-trio span{display:block;margin-top:6px;font-size:.84rem;color:var(--mut)}
.aj-btns{display:flex;gap:12px;flex-wrap:wrap}
.aj-two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.aj-table{width:100%;border-collapse:collapse;font-size:.92rem}
.aj-table th,.aj-table td{text-align:left;padding:11px 8px;border-bottom:1px solid var(--line)}
.aj-table th{color:var(--mut);font-weight:600;width:38%}
.aj-small{font-size:.78rem;color:var(--mut);margin:10px 0 0}
.aj-blur{filter:blur(6px);user-select:none;pointer-events:none;display:inline-block}
.aj-bub{position:fixed;right:24px;bottom:24px;z-index:60;width:min(340px,calc(100% - 32px));display:flex;gap:12px;padding:14px 34px 14px 14px;border:1px solid rgba(251,146,60,.6);border-radius:16px 16px 4px 16px;background:linear-gradient(135deg,#0d1c3c,#101f40);color:#cfe3f5;box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 18px rgba(251,146,60,.2);animation:ajBub .6s ease both}
.aj-bub b{display:block;font-size:.75rem;letter-spacing:.14em;color:#fb923c;margin-bottom:4px}
.aj-bub span{font-size:.84rem;line-height:1.45}
.aj-bub button{position:absolute;top:6px;right:8px;border:0;background:none;color:#7a8aa8;font-size:1.1rem;cursor:pointer;line-height:1}
.aj-bub button:hover{color:#fff}
.aj-soon{display:inline-flex;margin-top:12px;font-size:.68rem;font-weight:800;letter-spacing:.06em;border:1px solid #d9a441;color:#d97706;background:rgba(245,158,11,.08);border-radius:999px;padding:3px 11px}.aj-play{display:inline-flex;margin-top:12px;margin-left:0;font-size:.68rem;font-weight:800;letter-spacing:.06em;border:1px solid var(--acc);color:var(--acc);background:transparent;border-radius:999px;padding:3px 11px;text-decoration:none}.aj-play:hover{box-shadow:0 0 12px rgba(34,211,238,.35)}@keyframes ajBub{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.aj-bub{animation:none}}
.aj-age{font-weight:800;color:var(--acc);font-size:1.05rem;margin:0 0 4px}
@media(max-width:760px){.aj-trio{grid-template-columns:1fr}.aj-trio div{border-right:0;border-bottom:1px solid var(--line)}.aj-trio div:last-child{border-bottom:0}.aj-two{grid-template-columns:1fr}}
`;

/** Mettre false pour afficher de nouveau les âges, la durée, le nombre de participants et le tarif. */
const HIDE = true;
const mask = (v: string) => v.replace(/\d/g, "0");
function Bl({ v }: { v: string }) {
  return HIDE ? <span className="aj-blur" aria-hidden="true">{mask(v)}</span> : <>{v}</>;
}
function Lead({ s }: { s: string }) {
  const parts = s.split(/(\d+ (?:à|to) \d+)/);
  return <>{parts.map((p, i) => (i % 2 ? <Bl key={i} v={p} /> : p))}</>;
}
const WIP = {
  FR: { t: "PAGE EN COURS DE TRAVAUX", x: "Les âges, tarifs et modalités seront confirmés très bientôt. Merci de votre patience !", c: "Fermer" },
  EN: { t: "PAGE UNDER CONSTRUCTION", x: "Ages, prices and details will be confirmed very soon. Thank you for your patience!", c: "Close" },
};

type Item = { soon?: boolean; href?: string; icon: string; title: string; text: string };
const T: Record<Lang, { title: string; soon: string; kicker: string; h1a: string; h1b: string; lead: string; lead2: string; discover: string; book: string; trio: [string, string][]; wsTitle: string; ws: Item[]; pedaTitle: string; ages: [string, string][]; peda: string; trainerTitle: string; trainer: string; infoTitle: string; info: [string, string][]; note: string; ctaTitle: string; ctaText: string }> = {
  FR: {
    title: "Ateliers cybersécurité pour les jeunes | Horizon Cyber Defense",
    kicker: "ATELIERS JEUNES", h1a: "Apprendre la cybersécurité ", h1b: "dès le plus jeune âge.",
    lead: "Comprendre le numérique, reconnaître les dangers et adopter les bons réflexes.",
    lead2: "Des ateliers interactifs et accessibles pour accompagner les enfants de 9 à 15 ans vers une utilisation plus sûre et responsable d'Internet.",
    discover: "Découvrir le programme", book: "Être prévenu(e) de l'ouverture", soon: "à venir",
    trio: [["DÉCOUVRIR", "le numérique et ses usages"], ["COMPRENDRE", "les risques et les pièges"], ["SE PROTÉGER", "avec de bons réflexes"]],
    wsTitle: "Les ateliers",
    ws: [
      { icon: "🛡️", title: "Sécurité sur Internet", text: "Apprendre à reconnaître les sites suspects, les arnaques et les tentatives de phishing." },
      { icon: "🔐", title: "Mots de passe et comptes", text: "Découvrir comment protéger ses comptes et ses informations personnelles." },
      { icon: "📱", title: "Smartphones et réseaux sociaux", text: "Comprendre les risques liés aux applications, aux publications et au partage de données." },
      { icon: "🎮", title: "Jeux vidéo et sécurité", text: "Identifier les arnaques dans les jeux en ligne et adopter les bons comportements." },
      { icon: "🤖", title: "Intelligence artificielle", text: "Découvrir l'IA, comprendre ses possibilités et apprendre à vérifier les informations." },
      { icon: "🚨", title: "Réagir face aux cybermenaces", text: "Savoir quoi faire en cas de piratage, de message suspect ou de cyberharcèlement." },
      { icon: "🐍", title: "Jeux en Python", text: "Créer son propre jeu en Python : personnages, score et niveaux. On programme, on teste, on joue.", soon: true, href: "/jeu" },
      { icon: "💻", title: "Les bases du Python", text: "Découvrir la programmation pas à pas : variables, boucles et conditions, avec des défis courts et animés.", soon: true, href: "/cours-python" },
      { icon: "🔧", title: "Maintenance informatique", text: "Comprendre comment fonctionne un ordinateur et apprendre à le dépanner : composants, mises à jour, bons réflexes de sécurité.", soon: true },
    ],
    pedaTitle: "Une pédagogie adaptée à chaque âge",
    ages: [["9 à 11 ans", "Découverte, jeux pédagogiques et sensibilisation."], ["12 à 15 ans", "Mises en situation, exercices pratiques et compréhension des cybermenaces."]],
    peda: "Une approche pédagogique fondée sur l'expérience technique, des exemples concrets et des exercices adaptés aux jeunes.",
    trainerTitle: "Votre intervenant",
    trainer: "Expert en cybersécurité, Cloud & Data et formateur. Je rends la cybersécurité accessible aux jeunes grâce à des exemples concrets, des activités ludiques et une pédagogie adaptée.",
    infoTitle: "Informations pratiques",
    info: [["Public", "9 à 15 ans"], ["Durée", "1 h 30"], ["Participants", "4 à 8 enfants"], ["Modalité", "Visioconférence"], ["Tarif", "25 € par enfant"], ["Programme", "Ateliers interactifs et quiz"]],
    note: "Les modalités et le tarif sont donnés à titre indicatif.",
    ctaTitle: "Ouverture prochaine", ctaText: "Les ateliers ne sont pas encore ouverts. Écrivez-nous : nous vous prévenons dès l'ouverture des inscriptions.",
  },
  EN: {
    title: "Cybersecurity workshops for young people | Horizon Cyber Defense",
    kicker: "YOUTH WORKSHOPS", h1a: "Learn cybersecurity ", h1b: "from an early age.",
    lead: "Understand the digital world, recognise dangers and adopt good habits.",
    lead2: "Interactive, accessible workshops to help children aged 9 to 15 use the Internet more safely and responsibly.",
    discover: "Discover the programme", book: "Get notified when it opens", soon: "coming soon",
    trio: [["DISCOVER", "the digital world and its uses"], ["UNDERSTAND", "the risks and the traps"], ["PROTECT YOURSELF", "with good habits"]],
    wsTitle: "The workshops",
    ws: [
      { icon: "🛡️", title: "Internet safety", text: "Learn to recognise suspicious websites, scams and phishing attempts." },
      { icon: "🔐", title: "Passwords and accounts", text: "Discover how to protect your accounts and personal information." },
      { icon: "📱", title: "Smartphones and social media", text: "Understand the risks of apps, posts and data sharing." },
      { icon: "🎮", title: "Video games and security", text: "Spot scams in online games and adopt good behaviour." },
      { icon: "🤖", title: "Artificial intelligence", text: "Discover AI, understand what it can do and learn to check information." },
      { icon: "🚨", title: "Reacting to cyber threats", text: "Know what to do after a hack, a suspicious message or cyberbullying." },
      { icon: "🐍", title: "Python games", text: "Build your own game in Python: characters, score and levels. Code it, test it, play it.", soon: true, href: "/jeu" },
      { icon: "💻", title: "Python basics", text: "Learn to program step by step: variables, loops and conditions, with short, animated challenges.", soon: true, href: "/cours-python" },
      { icon: "🔧", title: "Computer maintenance", text: "Understand how a computer works and learn to troubleshoot it: components, updates and good security habits.", soon: true },
    ],
    pedaTitle: "Teaching adapted to each age",
    ages: [["Ages 9 to 11", "Discovery, educational games and awareness."], ["Ages 12 to 15", "Role-play, practical exercises and understanding cyber threats."]],
    peda: "A teaching approach based on technical experience, concrete examples and exercises suited to young people.",
    trainerTitle: "Your instructor",
    trainer: "Cybersecurity, Cloud & Data expert and trainer. I make cybersecurity accessible to young people through concrete examples, fun activities and teaching adapted to their age.",
    infoTitle: "Practical information",
    info: [["Audience", "Ages 9 to 15"], ["Duration", "1 h 30"], ["Participants", "4 to 8 children"], ["Format", "Video call"], ["Price", "€25 per child"], ["Programme", "Interactive workshops and quiz"]],
    note: "Format and price are given as a guide.",
    ctaTitle: "Opening soon", ctaText: "The workshops are not open yet. Write to us and we will let you know as soon as registration opens.",
  },
};

export default function AteliersJeunesPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = T[lang];
  const [wip, setWip] = useState(true);
  useEffect(() => { document.title = t.title; }, [t.title]);
  return (
    <SiteShell active="ateliers" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick">HORIZON CYBER DEFENSE · {t.kicker} · {t.soon.toUpperCase()}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead" style={{ marginBottom: 8, color: "var(--fg)", fontWeight: 600 }}>{t.lead}</p>
          <p className="st-lead"><Lead s={t.lead2} /></p>
          <div className="aj-btns">
            <a className="st-btn" href="/#contact">{t.book}</a>
            <a className="st-btn o" href="#programme">{t.discover}</a>
          </div>
        </section>
        <div className="aj-trio" aria-label="DÉCOUVRIR · COMPRENDRE · SE PROTÉGER">
          {t.trio.map(([a, b]) => <div key={a}><strong>{a}</strong><span>{b}</span></div>)}
        </div>
        <section className="st-sec" id="programme" aria-labelledby="aj-ws">
          <h2 id="aj-ws">{t.wsTitle}</h2>
          <div className="st-grid">
            {t.ws.map((w) => (
              <article className="st-card" key={w.title}>
                <div className="st-ic" aria-hidden="true">{w.icon}</div>
                <h3>{w.title}</h3>
                <p style={{ margin: 0, color: "var(--mut)", fontSize: ".9rem" }}>{w.text}</p>
                {"soon" in w && w.soon && !(w.href || w.icon.includes("\u{1F527}") || w.icon.includes("\u{1F6E1}") || w.icon.includes("\u{1F510}") || w.icon.includes("\u{1F4F1}") || w.icon.includes("\u{1F3AE}") || w.icon.includes("\u{1F916}") || w.icon.includes("\u{1F6A8}")) ? <span className="aj-soon">{t.soon.toUpperCase()}</span> : null}
                {w.href || w.icon.includes("\u{1F527}") || w.icon.includes("\u{1F6E1}") || w.icon.includes("\u{1F510}") || w.icon.includes("\u{1F4F1}") || w.icon.includes("\u{1F3AE}") || w.icon.includes("\u{1F916}") || w.icon.includes("\u{1F6A8}") ? <a className="aj-play" href={w.href ?? (w.icon.includes("\u{1F6A8}") ? "/cours-cybermenaces" : w.icon.includes("\u{1F916}") ? "/cours-ia" : w.icon.includes("\u{1F3AE}") ? "/cours-jeux-securite" : w.icon.includes("\u{1F4F1}") ? "/cours-smartphones-reseaux" : w.icon.includes("\u{1F510}") ? "/cours-mots-de-passe" : w.icon.includes("\u{1F6E1}") ? "/cours-securite-internet" : "/cours-maintenance")}>{w.href === "/jeu" ? (lang === "FR" ? "▶ ESSAYER LE JEU" : "▶ TRY THE GAME") : (lang === "FR" ? "▶ COMMENCER LE COURS" : "▶ START THE COURSE")}</a> : null}
              </article>
            ))}
          </div>
        </section>
        <section className="st-sec aj-two">
          <div className="st-card">
            <h2 style={{ fontSize: "1.15rem" }}>{t.pedaTitle}</h2>
            {t.ages.map(([a, b]) => <div key={a} style={{ marginBottom: 12 }}><p className="aj-age"><Bl v={a} /></p><p style={{ margin: 0, color: "var(--mut)", fontSize: ".9rem" }}>{b}</p></div>)}
            <p style={{ margin: "14px 0 0", fontSize: ".9rem" }}>{t.peda}</p>
          </div>
          <div className="st-card">
            <h2 style={{ fontSize: "1.15rem" }}>{t.trainerTitle}</h2>
            <p style={{ margin: 0, color: "var(--mut)", fontSize: ".92rem" }}>{t.trainer}</p>
            <h2 style={{ fontSize: "1.15rem", marginTop: 22 }}>{t.infoTitle}</h2>
            <table className="aj-table"><tbody>{t.info.map(([k, v], i) => <tr key={k}><th scope="row">{k}</th><td>{[0, 1, 2, 4].includes(i) ? <Bl v={v} /> : v}</td></tr>)}</tbody></table>
            <p className="aj-small">{t.note}</p>
          </div>
        </section>
        <section className="st-cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <a className="st-btn" href="/#contact">{t.book}</a>
        </section>
      </main>
      {wip && (
        <aside className="aj-bub" role="status">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}><path d="M9 3h6l4 17H5z" /><path d="M7.5 10h9M6.3 15h11.4" /><path d="M3 20h18" /></svg>
          <div><b>{WIP[lang].t}</b><span>{WIP[lang].x}</span></div>
          <button type="button" aria-label={WIP[lang].c} onClick={() => setWip(false)}>×</button>
        </aside>
      )}
    </SiteShell>
  );
}
