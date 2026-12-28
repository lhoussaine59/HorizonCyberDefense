"use client";

import { useEffect } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

const P1 = "M170 470 C 420 470 520 330 760 330";
const P2 = "M170 490 C 460 540 700 540 930 520";
const P3 = "M170 450 C 420 380 700 200 1010 190";

const CSS = `
.as-main{position:relative;overflow:hidden;padding-bottom:34px}
.as-main>*:not(.as-bg){position:relative;z-index:1}
.as-bg{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;opacity:.7;pointer-events:none}
.as-ln{stroke-dasharray:6 8;animation:asFl 1.6s linear infinite}
.as-dot{fill:var(--acc);offset-rotate:0deg;animation:asPk 3.2s linear infinite;filter:drop-shadow(0 0 5px var(--acc))}
.as-d1{offset-path:path('${P1}')}.as-d2{offset-path:path('${P2}');animation-delay:-1.1s}.as-d3{offset-path:path('${P3}');animation-delay:-2.1s}
.as-led{animation:asPu 1.4s ease-in-out infinite}
@keyframes asFl{to{stroke-dashoffset:-60}}
@keyframes asPk{0%{offset-distance:0%;opacity:0}10%{opacity:1}90%{opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes asPu{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes asIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.as-chips{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 24px}
.as-chips span{border-radius:999px;border:1px solid var(--line);background:var(--card);padding:8px 18px;font-size:.85rem;font-weight:600}
.as-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.as-step{background:color-mix(in srgb,var(--card) 62%,transparent);border:1px solid var(--line);border-radius:16px;padding:20px;animation:asIn .6s ease both}
.as-step:nth-child(2){animation-delay:.12s}.as-step:nth-child(3){animation-delay:.24s}
.as-n{width:34px;height:34px;border-radius:999px;background:linear-gradient(135deg,#00c6ff,#0072ff);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;margin-bottom:10px}
.as-step h3{margin:0 0 6px;font-size:1.05rem}.as-step p{margin:0;color:var(--mut);font-size:.9rem;line-height:1.5}
.as-sec{margin-top:18px;background:color-mix(in srgb,var(--card) 82%,transparent);border:1px solid var(--line);border-radius:16px;padding:20px 22px;display:flex;gap:26px;align-items:center;animation:asIn .6s ease .36s both}
.as-sec h3{margin:0 0 10px;font-size:1.05rem}
.as-sec ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:8px 26px;font-size:.9rem}
.as-sec li:before{content:"\\2713  ";color:var(--acc);font-weight:800}
.as-sec .st-btn{white-space:nowrap;flex:none}
@media(max-width:820px){.as-steps{grid-template-columns:1fr}.as-sec{flex-direction:column;align-items:flex-start}.as-sec ul{grid-template-columns:1fr}.as-bg{opacity:.35}}
@media(prefers-reduced-motion:reduce){.as-ln,.as-dot,.as-led,.as-step,.as-sec{animation:none}.as-dot{display:none}}
`;

type Step = { title: string; text: string };
const T: Record<Lang, { title: string; kicker: string; h1a: string; h1b: string; h1c: string; lead: string; chips: string[]; steps: Step[]; secT: string; sec: string[]; cta: string; srv: string; pc: string }> = {
  FR: {
    title: "Assistance à distance | Horizon Cyber Defense",
    kicker: "ASSISTANCE À DISTANCE",
    h1a: "Un expert ", h1b: "connecté à votre poste", h1c: ", en toute sécurité",
    lead: "Un problème sur votre ordinateur, votre messagerie ou votre cloud ? Je me connecte à distance, avec votre accord, et je vous explique ce que je fais à chaque étape.",
    chips: ["Dépannage", "Cybersécurité", "Cloud", "Microsoft 365", "Formation"],
    steps: [
      { title: "Vous me contactez", text: "Décrivez votre besoin par le formulaire ou le chat. Nous convenons ensemble d'un créneau et du périmètre." },
      { title: "Vous autorisez la connexion", text: "Je vous donne un code à usage unique. Vous restez devant l'écran et vous acceptez la session." },
      { title: "Compte rendu", text: "La session est fermée, l'accès est supprimé et vous recevez un résumé écrit de l'intervention." },
    ],
    secT: "Mes engagements de sécurité",
    sec: ["Accord écrit avant chaque intervention", "Vous êtes présent et pouvez couper à tout moment", "Aucun mot de passe conservé", "Accès fermé et révoqué en fin de session", "Outil protégé par double authentification", "Compte rendu détaillé après chaque intervention"],
    cta: "Demander une assistance", srv: "SERVEUR", pc: "POSTE CLIENT",
  },
  EN: {
    title: "Remote assistance | Horizon Cyber Defense",
    kicker: "REMOTE ASSISTANCE",
    h1a: "An expert ", h1b: "connected to your computer", h1c: ", securely",
    lead: "A problem with your computer, your mailbox or your cloud? I connect remotely, with your consent, and explain what I do at every step.",
    chips: ["Troubleshooting", "Cybersecurity", "Cloud", "Microsoft 365", "Training"],
    steps: [
      { title: "You contact me", text: "Describe your need through the form or the chat. We agree on a time slot and on the scope." },
      { title: "You authorize the connection", text: "I give you a one-time code. You stay in front of the screen and accept the session." },
      { title: "Written report", text: "The session is closed, access is removed and you receive a written summary of the work done." },
    ],
    secT: "My security commitments",
    sec: ["Written agreement before each intervention", "You are present and can stop at any time", "No password is kept", "Access closed and revoked at the end of the session", "Tool protected by two-factor authentication", "Detailed report after each intervention"],
    cta: "Request assistance", srv: "SERVER", pc: "CLIENT PC",
  },
};

export default function AssistancePage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = T[lang];
  useEffect(() => { document.title = t.title; }, [t.title]);
  return (
    <SiteShell active="assistance" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="as-main">
        <svg className="as-bg" viewBox="0 0 1184 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g stroke="var(--acc)" fill="none" strokeWidth="1.6">
            <path className="as-ln" d={P1} opacity=".7" />
            <path className="as-ln" d={P2} opacity=".6" />
            <path className="as-ln" d={P3} opacity=".5" />
          </g>
          <circle className="as-dot as-d1" r="4" />
          <circle className="as-dot as-d2" r="4" />
          <circle className="as-dot as-d3" r="4" />
          <g stroke="var(--acc)" fill="none" strokeWidth="2">
            <rect x="70" y="400" width="100" height="26" rx="5" /><rect x="70" y="432" width="100" height="26" rx="5" />
            <rect x="70" y="464" width="100" height="26" rx="5" /><rect x="70" y="496" width="100" height="26" rx="5" />
            <rect x="760" y="270" width="150" height="100" rx="8" /><path d="M820 370v26h30v-26M800 396h70" />
            <rect x="930" y="470" width="110" height="70" rx="6" /><path d="M915 548h140" />
            <rect x="1010" y="150" width="46" height="84" rx="8" />
            <path d="M790 300l12 10-12 10M815 322h24" strokeWidth="1.6" />
          </g>
          <g fill="var(--acc)">
            <circle className="as-led" cx="84" cy="413" r="3" /><circle className="as-led" cx="84" cy="445" r="3" style={{ animationDelay: ".3s" }} />
            <circle className="as-led" cx="84" cy="477" r="3" style={{ animationDelay: ".6s" }} /><circle className="as-led" cx="84" cy="509" r="3" style={{ animationDelay: ".9s" }} />
          </g>
          <text x="70" y="548" fill="var(--acc)" fontSize="12" letterSpacing="2">{t.srv}</text>
          <text x="760" y="262" fill="var(--acc)" fontSize="12" letterSpacing="2">{t.pc}</text>
        </svg>
        <section className="st-hero">
          <p className="st-kick">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em>{t.h1c}</h1>
          <p className="st-lead">{t.lead}</p>
          <div className="as-chips">{t.chips.map((c) => <span key={c}>{c}</span>)}</div>
        </section>
        <div className="as-steps">
          {t.steps.map((s, i) => (
            <article className="as-step" key={s.title}>
              <div className="as-n">{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <div className="as-sec">
          <div style={{ flex: 1 }}>
            <h3>{t.secT}</h3>
            <ul>{t.sec.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <a className="st-btn" href="/#contact">{t.cta}</a>
        </div>
      </main>
    </SiteShell>
  );
}
