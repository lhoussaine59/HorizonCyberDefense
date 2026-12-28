"use client";

import { useEffect, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

const CSS = `
.ch-k{display:inline-flex;align-items:center;gap:8px}
.ch-wip{display:flex;align-items:center;gap:16px;margin:10px 0 0;padding:18px 22px;border:1px dashed rgba(251,146,60,.55);border-radius:14px;background:repeating-linear-gradient(135deg,rgba(251,146,60,.07) 0 10px,transparent 10px 20px)}
.ch-wip b{display:block;color:#fb923c;letter-spacing:.12em;font-size:.78rem;margin-bottom:2px}
.ch-wip p{margin:0;color:var(--mut);font-size:.92rem}
.ch-wip .st-btn{margin-left:auto;white-space:nowrap}
.ch-bub{position:fixed;right:24px;bottom:24px;z-index:60;width:min(320px,calc(100% - 32px));display:flex;gap:12px;padding:14px 34px 14px 14px;border:1px solid rgba(251,146,60,.6);border-radius:16px 16px 4px 16px;background:linear-gradient(135deg,#0d1c3c,#101f40);color:#cfe3f5;box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 18px rgba(251,146,60,.2);animation:chBub .6s ease both}
.ch-bub b{display:block;font-size:.75rem;letter-spacing:.14em;color:#fb923c;margin-bottom:4px}
.ch-bub span{font-size:.84rem;line-height:1.45}
.ch-bub button{position:absolute;top:6px;right:8px;border:0;background:none;color:#7a8aa8;font-size:1.1rem;cursor:pointer;line-height:1}
.ch-bub button:hover{color:#fff}
@keyframes chBub{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.ch-bub{animation:none}}
@media(max-width:760px){.ch-wip{flex-direction:column;align-items:flex-start}.ch-wip .st-btn{margin-left:0}}
`;

const Cone = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
    <path d="M9 3h6l4 17H5z" /><path d="M7.5 10h9M6.3 15h11.4" /><path d="M3 20h18" />
  </svg>
);

type Item = { icon: string; title: string; text: string };
const T: Record<Lang, { title: string; kicker: string; h1a: string; h1b: string; lead: string; items: Item[]; wipT: string; wipX: string; book: string; bubT: string; bubX: string; close: string }> = {
  FR: {
    title: "Chaîne Horizon Cyber Defense | En construction",
    kicker: "CHAÎNE HCD · EN TRAVAUX",
    h1a: "Une chaîne pour ", h1b: "échanger avec vous.",
    lead: "Une chaîne en ligne où la cybersécurité, le cloud et la data s'expliquent simplement, avec une vraie place pour vos questions et vos retours.",
    items: [
      { icon: "💡", title: "Des conseils concrets", text: "Cybersécurité, cloud et data expliqués avec des exemples simples, sans jargon." },
      { icon: "❓", title: "Vos questions, nos réponses", text: "Posez vos questions : les plus utiles seront traitées dans la chaîne." },
      { icon: "💬", title: "Des échanges avec les abonnés", text: "Commentaires, retours d'expérience et sujets proposés par la communauté." },
      { icon: "🧰", title: "Des ressources utiles", text: "Des liens vers les quiz de l'Academy et des conseils à appliquer tout de suite." },
    ],
    wipT: "EN COURS DE PRÉPARATION", wipX: "La plateforme n'est pas encore choisie : nous l'annoncerons ici dès l'ouverture.",
    book: "Être prévenu(e) de l'ouverture",
    bubT: "PAGE EN COURS DE TRAVAUX", bubX: "La chaîne arrive bientôt. Merci de votre patience !", close: "Fermer",
  },
  EN: {
    title: "Horizon Cyber Defense channel | Under construction",
    kicker: "HCD CHANNEL · UNDER CONSTRUCTION",
    h1a: "A channel to ", h1b: "talk with you.",
    lead: "An online channel where cybersecurity, cloud and data are explained simply, with real room for your questions and feedback.",
    items: [
      { icon: "💡", title: "Practical advice", text: "Cybersecurity, cloud and data explained with simple examples, no jargon." },
      { icon: "❓", title: "Your questions, our answers", text: "Ask your questions: the most useful ones will be covered in the channel." },
      { icon: "💬", title: "Conversations with subscribers", text: "Comments, feedback and topics suggested by the community." },
      { icon: "🧰", title: "Useful resources", text: "Links to the Academy quizzes and tips you can apply right away." },
    ],
    wipT: "BEING PREPARED", wipX: "The platform has not been chosen yet: we will announce it here as soon as it opens.",
    book: "Get notified when it opens",
    bubT: "PAGE UNDER CONSTRUCTION", bubX: "The channel is coming soon. Thank you for your patience!", close: "Close",
  },
};

export default function ChainePage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = T[lang];
  const [bub, setBub] = useState(true);
  useEffect(() => { document.title = t.title; }, [t.title]);
  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick ch-k"><Cone s={16} />{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <section className="st-sec">
          <div className="st-grid">
            {t.items.map((w) => (
              <article className="st-card" key={w.title}>
                <div className="st-ic" aria-hidden="true">{w.icon}</div>
                <h3>{w.title}</h3>
                <p style={{ margin: 0, color: "var(--mut)", fontSize: ".9rem" }}>{w.text}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="ch-wip">
          <Cone s={30} />
          <div><b>{t.wipT}</b><p>{t.wipX}</p></div>
          <a className="st-btn" href="/#contact">{t.book}</a>
        </div>
      </main>
      {bub && (
        <aside className="ch-bub" role="status">
          <Cone s={22} />
          <div><b>{t.bubT}</b><span>{t.bubX}</span></div>
          <button type="button" aria-label={t.close} onClick={() => setBub(false)}>×</button>
        </aside>
      )}
    </SiteShell>
  );
}
