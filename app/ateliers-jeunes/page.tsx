"use client";

import { useEffect, useState } from "react";

type Lang = "FR" | "EN";

const T = {
  FR: {
    title: "Ateliers cybersécurité pour les 9-15 ans | Horizon Cyber Defense",
    home: "Accueil", crumb: "Ateliers enfants", kicker: "ATELIERS DE VACANCES · EN VISIO",
    h1a: "Cybersécurité : ", h1b: "l'atelier des 9-15 ans",
    quote: "« Surfer malin, rester protégé : on apprend en s'amusant ! »",
    nextTitle: "Prochaine session",
    next: "Vacances de Noël : séances du 21 au 31 décembre 2026, ouvertes à toutes les zones.",
    book: "Réserver une place", how: "Voir le déroulé",
    stats: [
      { tag: "Tarif", value: "25 €", text: "par enfant, pour une séance" },
      { tag: "Durée", value: "1 h 30", text: "d'activités et d'échanges" },
      { tag: "Groupe", value: "4 à 8 enfants", text: "en petit groupe, pour que chacun participe" },
    ],
    progTitle: "Au programme",
    prog: [
      "Repérer les pièges du web",
      "Comprendre comment fonctionne le phishing",
      "Choisir et protéger ses mots de passe",
      "Sécuriser ses comptes et son téléphone",
      "Aiguiser son esprit critique",
      "Réseaux et jeux : mesurer les risques",
    ],
    progLast: "Et surtout : savoir réagir en cas de souci",
    flowTitle: "Comment ça se passe",
    flow: [
      ["En visio, depuis la maison.", " Le lien de connexion arrive par e-mail la veille."],
      ["Un ordinateur ou une tablette", " avec caméra et micro. Un téléphone fonctionne, avec moins de confort."],
      ["Un adulte au lancement", " pour aider à se connecter ; ensuite, l'enfant est autonome."],
      ["Deux groupes d'âge :", " 9-11 ans et 12-15 ans, avec des exemples et des mots adaptés."],
      ["Un quiz final,", " puis une fiche récapitulative à garder pour en reparler en famille."],
      ["Rien à installer, aucun compte à créer.", " Les vrais mots de passe de l'enfant ne sont jamais utilisés."],
    ],
    by: "Un atelier proposé par Horizon Cyber Defense",
    alt: "Trois enfants souriants devant un ordinateur portable",
  },
  EN: {
    title: "Cybersecurity workshops for ages 9-15 | Horizon Cyber Defense",
    home: "Home", crumb: "Kids workshops", kicker: "HOLIDAY WORKSHOPS · ONLINE",
    h1a: "Cybersecurity: ", h1b: "the workshop for ages 9-15",
    quote: "“Surf smart, stay protected: learning is more fun when it's playful!”",
    nextTitle: "Next session",
    next: "Christmas break: sessions from December 21 to 31, 2026, open to all school zones.",
    book: "Book a seat", how: "See how it works",
    stats: [
      { tag: "Price", value: "€25", text: "per child, for one session" },
      { tag: "Duration", value: "1 h 30", text: "of activities and discussion" },
      { tag: "Group", value: "4 to 8 kids", text: "small groups, so everyone takes part" },
    ],
    progTitle: "What we'll cover",
    prog: [
      "Spotting traps on the web",
      "Understanding how phishing works",
      "Choosing and protecting passwords",
      "Securing accounts and phones",
      "Sharpening critical thinking",
      "Social media and games: measuring the risks",
    ],
    progLast: "Above all: knowing what to do when something goes wrong",
    flowTitle: "How it works",
    flow: [
      ["Online, from home.", " The connection link is sent by email the day before."],
      ["A computer or a tablet", " with camera and microphone. A phone works, with less comfort."],
      ["An adult at the start", " to help with the connection; after that, the child is on their own."],
      ["Two age groups:", " 9-11 and 12-15, with examples and words that fit each age."],
      ["A final quiz,", " then a summary sheet to keep and talk about again as a family."],
      ["Nothing to install, no account to create.", " The child's real passwords are never used."],
    ],
    by: "A workshop offered by Horizon Cyber Defense",
    alt: "Three smiling children in front of a laptop",
  },
} as const;

const CSS = `
.at{--ink:#14233a;--mut:#4d6178;--acc:#0d6c93;--line:#d3e2ee;--bg:#f3f7fb;background:var(--bg);color:var(--ink);font-family:"Segoe UI",Arial,sans-serif;min-height:100vh}
.at *{box-sizing:border-box}
.at-wrap{max-width:1080px;margin:0 auto;padding:0 28px}
.at-top{display:flex;justify-content:space-between;align-items:center;padding-top:26px;font-size:.78rem;color:var(--mut)}
.at-top a{color:var(--mut)} .at-top b{color:var(--acc);font-weight:600}
.at-lang button{border:1px solid var(--line);background:#fff;color:var(--mut);padding:4px 10px;font-size:.74rem;cursor:pointer}
.at-lang button:first-child{border-radius:6px 0 0 6px}.at-lang button:last-child{border-radius:0 6px 6px 0;border-left:0}
.at-lang button[aria-pressed="true"]{background:var(--acc);color:#fff;border-color:var(--acc)}
.at-hero{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center;padding:34px 0 46px}
.at-kick{font-size:.68rem;letter-spacing:.16em;font-weight:700;color:var(--acc);margin:0 0 12px}
.at h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(1.9rem,4.4vw,2.9rem);line-height:1.12;margin:0 0 18px}
.at-quote{color:var(--mut);margin:0 0 20px;font-size:.98rem}
.at-next{background:#fff;border-left:3px solid var(--acc);padding:12px 16px;margin:0 0 24px;max-width:470px;font-size:.9rem;line-height:1.45}
.at-next strong{display:block;margin-bottom:2px}
.at-btns{display:flex;gap:12px;flex-wrap:wrap}
.at-btn{display:inline-block;padding:11px 20px;border-radius:7px;font-weight:700;font-size:.88rem;text-decoration:none;border:1px solid var(--acc)}
.at-btn.p{background:var(--acc);color:#fff}.at-btn.s{background:#fff;color:var(--acc)}
.at-btn:focus-visible,.at-lang button:focus-visible{outline:3px solid #7cc4e2;outline-offset:2px}
.at-art svg{width:100%;height:auto;display:block}
.at-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding-bottom:50px}
.at-card{background:#fff;border:1px solid var(--line);border-radius:10px;padding:20px 22px}
.at-tag{display:inline-block;background:#e3f3fa;color:var(--acc);font-size:.64rem;font-weight:700;padding:3px 9px;border-radius:99px;margin-bottom:14px}
.at-val{font-family:Georgia,"Times New Roman",serif;font-size:1.6rem;margin-bottom:10px}
.at-sub{font-size:.82rem;color:var(--mut)}
.at-band{background:#eaf1f8;padding:46px 0 60px}
.at-cols{display:grid;grid-template-columns:1fr 1.1fr;gap:20px;align-items:start}
.at-box{background:#fff;border:1px solid var(--line);border-top:3px solid #1aa6d4;border-radius:10px;padding:22px 24px}
.at-box h2{font-size:.95rem;margin:0 0 14px}
.at-box ul{list-style:none;margin:0;padding:0}
.at-box li{position:relative;padding:9px 0 9px 26px;font-size:.88rem;line-height:1.45;border-bottom:1px solid #edf3f8}
.at-box li:last-child{border-bottom:0}
.at-box li::before{content:"✓";position:absolute;left:2px;top:9px;color:var(--acc);font-weight:700}
.at-by{text-align:center;color:var(--mut);font-size:.8rem;padding:22px 0 34px}
@media (max-width:820px){.at-hero,.at-cols,.at-stats{grid-template-columns:1fr}.at-art{max-width:420px;margin:0 auto}}
`;

function Kids({ label }: { label: string }) {
  const eye = (x: number, y: number) => <g><circle cx={x} cy={y} r="3.4" fill="#1b1f2a" /><circle cx={x + 1.1} cy={y - 1.1} r="1" fill="#fff" /></g>;
  return (
    <svg viewBox="0 0 420 300" role="img" aria-label={label}>
      <defs>
        <radialGradient id="atg" cx="50%" cy="55%" r="55%"><stop offset="0" stopColor="#bfe6f7" /><stop offset="1" stopColor="#bfe6f7" stopOpacity="0" /></radialGradient>
        <linearGradient id="atl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe6ec" /><stop offset="1" stopColor="#b9c4cf" /></linearGradient>
      </defs>
      <ellipse cx="215" cy="170" rx="200" ry="120" fill="url(#atg)" />
      {/* Garçon de gauche */}
      <path d="M38 262Q40 168 92 160Q146 168 150 262Z" fill="#12a8db" />
      <path d="M72 162Q92 186 112 162" fill="none" stroke="#0b86b3" strokeWidth="4" strokeLinecap="round" />
      <g fill="#2a1a12"><circle cx="70" cy="92" r="16" /><circle cx="90" cy="82" r="18" /><circle cx="114" cy="88" r="17" /><circle cx="126" cy="106" r="13" /><circle cx="62" cy="112" r="12" /></g>
      <circle cx="95" cy="118" r="34" fill="#8a5a3c" />
      <path d="M64 104Q66 80 95 80Q124 80 126 104Q112 92 95 92Q78 92 64 104Z" fill="#2a1a12" />
      {eye(83, 118)}{eye(107, 118)}
      <path d="M78 109Q83 105 89 108M101 108Q107 105 112 109" stroke="#2a1a12" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M83 131Q95 144 107 131Z" fill="#fff" stroke="#3b2418" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M52 196q-14 -4 -14 -18v-10q0 -7 7 -7 6 0 6 7v7l3 -22q1 -6 7 -5 5 1 4 7l-2 17 18 8-9 19Z" fill="#8a5a3c" transform="translate(0 10)" />
      {/* Fille au centre */}
      <path d="M160 262Q164 166 215 160Q268 168 272 262Z" fill="#f5f9fc" stroke="#d3e2ee" />
      <path d="M198 162Q215 178 232 162" fill="none" stroke="#c4d4e2" strokeWidth="3" strokeLinecap="round" />
      <circle cx="186" cy="64" r="16" fill="#8d5a34" /><circle cx="244" cy="64" r="16" fill="#8d5a34" />
      <circle cx="215" cy="104" r="36" fill="#f6d2b8" />
      <path d="M180 100Q184 66 215 66Q246 66 250 100Q234 84 215 84Q196 84 180 100Z" fill="#8d5a34" />
      <circle cx="195" cy="118" r="5" fill="#f6a8a0" opacity=".55" /><circle cx="235" cy="118" r="5" fill="#f6a8a0" opacity=".55" />
      {eye(202, 106)}{eye(228, 106)}
      <path d="M196 98Q202 94 209 97M221 97Q228 94 234 98" stroke="#6b4426" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M201 120Q215 134 229 120Z" fill="#fff" stroke="#9a4c3c" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Garçon de droite */}
      <path d="M270 262Q274 168 330 160Q388 168 392 262Z" fill="#1a8be0" />
      <path d="M306 162Q330 186 354 162" fill="none" stroke="#1469b3" strokeWidth="4" strokeLinecap="round" />
      <circle cx="332" cy="118" r="34" fill="#e8b98c" />
      <path d="M298 112Q296 78 332 78Q368 78 366 112Q356 92 332 92Q308 92 298 112Z" fill="#14161c" />
      {eye(320, 118)}{eye(344, 118)}
      <path d="M312 108Q318 104 326 107M338 107Q346 104 352 108" stroke="#14161c" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M315 128Q332 150 349 128Z" fill="#fff" stroke="#7a3b2a" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="292" cy="122" r="8" fill="#e8b98c" /><circle cx="372" cy="122" r="8" fill="#e8b98c" />
      {/* Ordinateur */}
      <ellipse cx="228" cy="280" rx="150" ry="9" fill="#9fb4c6" opacity=".35" />
      <path d="M138 196Q138 184 150 184H300Q312 184 312 196V262H138Z" fill="url(#atl)" stroke="#aebbc7" />
      <path d="M118 262H332L346 276H104Z" fill="#cfd8e1" stroke="#aebbc7" />
      <g transform="translate(225 222)"><path d="M0 -14l12 4v9c0 8-5 13-12 16-7-3-12-8-12-16v-9z" fill="#0d6c93" /><path d="M-5 0l4 4 7-8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>
      {/* Main de la fille qui montre l'écran */}
      <path d="M196 214Q184 196 190 182" fill="none" stroke="#f6d2b8" strokeWidth="11" strokeLinecap="round" />
      <circle cx="190" cy="180" r="7" fill="#f6d2b8" />
      <path d="M190 176l-4 -14" stroke="#f6d2b8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function AteliersEnfants() {
  const [lang, setLang] = useState<Lang>("FR");
  useEffect(() => {
    try { const s = localStorage.getItem("hcd-lang"); if (s === "FR" || s === "EN") setLang(s); } catch { /* facultatif */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    document.title = T[lang].title;
  }, [lang]);
  function change(next: Lang) {
    setLang(next);
    try { localStorage.setItem("hcd-lang", next); } catch { /* facultatif */ }
  }
  const t = T[lang];
  return (
    <main className="at">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="at-wrap">
        <div className="at-top">
          <nav aria-label="Fil d'Ariane"><a href="/">{t.home}</a> › <b>{t.crumb}</b></nav>
          <div className="at-lang" role="group" aria-label="Langue / Language">
            <button type="button" aria-pressed={lang === "FR"} onClick={() => change("FR")}>FR</button>
            <button type="button" aria-pressed={lang === "EN"} onClick={() => change("EN")}>EN</button>
          </div>
        </div>
        <section className="at-hero">
          <div>
            <p className="at-kick">{t.kicker}</p>
            <h1>{t.h1a}{t.h1b}</h1>
            <p className="at-quote">{t.quote}</p>
            <div className="at-next"><strong>{t.nextTitle}</strong>{t.next}</div>
            <div className="at-btns">
              <a className="at-btn p" href="/#contact">{t.book}</a>
              <a className="at-btn s" href="#deroule">{t.how}</a>
            </div>
          </div>
          <div className="at-art"><Kids label={t.alt} /></div>
        </section>
        <section className="at-stats">
          {t.stats.map((s) => (
            <div className="at-card" key={s.tag}><span className="at-tag">{s.tag}</span><div className="at-val">{s.value}</div><div className="at-sub">{s.text}</div></div>
          ))}
        </section>
      </div>
      <div className="at-band" id="deroule">
        <div className="at-wrap at-cols">
          <section className="at-box">
            <h2>{t.progTitle}</h2>
            <ul>
              {t.prog.map((p) => <li key={p}>{p}</li>)}
              <li><strong>{t.progLast}</strong></li>
            </ul>
          </section>
          <section className="at-box">
            <h2>{t.flowTitle}</h2>
            <ul>
              {t.flow.map(([b, r]) => <li key={b}><strong>{b}</strong>{r}</li>)}
            </ul>
          </section>
        </div>
        <p className="at-by">{t.by}</p>
      </div>
    </main>
  );
}
