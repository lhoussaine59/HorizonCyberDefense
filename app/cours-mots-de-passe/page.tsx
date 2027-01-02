"use client";

// hcd-mots-de-passe : cours express gratuit (5 leçons) sur les mots de passe et les comptes, suite payante annoncée
import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Bi = [string, string];
type Vis = { k: "url"; url: string; page: Bi } | { k: "msg"; from: Bi; text: Bi } | { k: "none" };
type Sc = { v: Vis; q: Bi; o: Bi[]; ok: number; why: Bi };
type Les = { t: Bi; intro: Bi; sc: Sc[]; help?: boolean };

const LES: Les[] = [
  {
    t: ["Fort ou faible ?", "Strong or weak?"],
    intro: ["Ce qui compte le plus, c'est la longueur. Une petite phrase que toi seul(e) connais est bien plus solide qu'un prénom avec une année.", "What matters most is length. A short sentence only you know is much stronger than a first name with a year."],
    sc: [
      { v: { k: "none" }, q: ["Lequel est le plus solide ?", "Which one is the strongest?"], o: [["Lucas2014", "Lucas2014"], ["Mon-velo-rouge-traverse-la-foret", "Mon-velo-rouge-traverse-la-foret"], ["123456", "123456"]], ok: 1, why: ["Une phrase longue est très difficile à deviner. « 123456 » et un prénom avec une année sont les premiers essais des pirates.", "A long sentence is very hard to guess. “123456” and a first name with a year are the first guesses hackers try."] },
      { v: { k: "none" }, q: ["Qu'est-ce qui rend un mot de passe facile à deviner ?", "What makes a password easy to guess?"], o: [["Ton prénom et ton année de naissance", "Your first name and your birth year"], ["Une phrase de cinq mots au hasard", "A sentence of five random words"]], ok: 0, why: ["Les informations sur toi (prénom, date de naissance, nom de ton animal) se devinent ou se trouvent facilement.", "Information about you (first name, birth date, your pet's name) is easy to guess or find."] },
      { v: { k: "none" }, q: ["Écrire « p@ssw0rd » au lieu de « password » rend-il le mot de passe solide ?", "Does writing “p@ssw0rd” instead of “password” make it strong?"], o: [["Oui, les pirates ne connaissent pas cette astuce", "Yes, hackers do not know this trick"], ["Non, cette astuce est très connue : mieux vaut allonger", "No, this trick is very well known: better make it longer"]], ok: 1, why: ["Remplacer des lettres par des signes est une astuce que les pirates testent déjà. Allonger le mot de passe est bien plus efficace.", "Swapping letters for symbols is a trick hackers already test. Making the password longer works much better."] },
    ],
  },
  {
    t: ["Un mot de passe par compte", "One password per account"],
    intro: ["Imagine une seule clé pour la maison, le vélo et l'école : si on te la vole, tout s'ouvre. Chaque compte doit avoir sa propre clé.", "Imagine one key for the house, the bike and the school: if it is stolen, everything opens. Every account should have its own key."],
    sc: [
      { v: { k: "none" }, q: ["Un site de jeux est piraté et ton mot de passe est volé. Tu as le même pour ta messagerie. Quel est le risque ?", "A games site is hacked and your password is stolen. You use the same one for your email. What is the risk?"], o: [["Aucun, ce sont deux sites différents", "None, they are two different sites"], ["Les pirates peuvent l'essayer sur tes autres comptes", "Hackers can try it on your other accounts"]], ok: 1, why: ["Les pirates testent les mots de passe volés sur beaucoup d'autres sites. Un mot de passe différent par compte limite les dégâts.", "Hackers try stolen passwords on many other sites. A different password per account limits the damage."] },
      { v: { k: "none" }, q: ["Comment retenir beaucoup de mots de passe ?", "How can you remember many passwords?"], o: [["Utiliser le même partout", "Use the same one everywhere"], ["Demander à un adulte de t'aider avec un gestionnaire de mots de passe", "Ask an adult to help you with a password manager"], ["Les envoyer à un ami pour ne pas les perdre", "Send them to a friend so you do not lose them"]], ok: 1, why: ["Un gestionnaire retient tout à ta place dans un coffre protégé. Tu n'as plus qu'un seul mot de passe à retenir.", "A manager remembers everything for you in a protected vault. You only have one password left to remember."] },
      { v: { k: "none" }, q: ["Tu notes un mot de passe sur papier. Où le ranges-tu ?", "You write a password on paper. Where do you keep it?"], o: [["Collé sous l'écran", "Stuck under the screen"], ["Dans un endroit privé à la maison, loin de l'ordinateur", "In a private place at home, away from the computer"]], ok: 1, why: ["Un papier bien rangé peut aider, mais il ne doit jamais être visible à côté de l'ordinateur ni emporté à l'école.", "A paper kept safely can help, but it must never be visible next to the computer or taken to school."] },
    ],
  },
  {
    t: ["Le gestionnaire de mots de passe", "The password manager"],
    intro: ["Un gestionnaire, c'est un coffre-fort numérique : il garde tous tes mots de passe et n'en demande qu'un seul, le mot de passe principal. On l'installe avec un adulte.", "A manager is a digital safe: it keeps all your passwords and asks for only one, the main password. You set it up with an adult."],
    sc: [
      { v: { k: "none" }, q: ["À quoi sert un gestionnaire de mots de passe ?", "What is a password manager for?"], o: [["À garder tous tes mots de passe dans un coffre protégé", "To keep all your passwords in a protected vault"], ["À deviner les mots de passe des autres", "To guess other people's passwords"]], ok: 0, why: ["Il retient et remplit tes mots de passe à ta place, en sécurité.", "It remembers and fills in your passwords for you, safely."] },
      { v: { k: "none" }, q: ["Le mot de passe principal du coffre doit être…", "The main password of the vault must be…"], o: [["Court et facile à deviner", "Short and easy to guess"], ["Très solide et jamais partagé", "Very strong and never shared"]], ok: 1, why: ["C'est la clé de tout le coffre : il doit être long, unique et secret.", "It is the key to the whole vault: it must be long, unique and secret."] },
      { v: { k: "none" }, q: ["Qui doit t'aider à en installer un ?", "Who should help you set one up?"], o: [["Un adulte de confiance", "A trusted adult"], ["Un inconnu rencontré sur un forum", "A stranger met on a forum"]], ok: 0, why: ["On choisit l'outil et on le règle avec un parent ou un enseignant, jamais avec un inconnu.", "You choose the tool and set it up with a parent or a teacher, never with a stranger."] },
    ],
  },
  {
    t: ["La double protection", "Two-step protection"],
    intro: ["La double protection (ou double authentification) ajoute une 2e étape après le mot de passe : un code reçu sur le téléphone ou dans une application. Même si quelqu'un trouve ton mot de passe, il lui manque le code.", "Two-step protection (two-factor authentication) adds a 2nd step after the password: a code received on the phone or in an app. Even if someone finds your password, they lack the code."],
    sc: [
      { v: { k: "none" }, q: ["Un code arrive par SMS alors que tu n'as rien demandé. Que fais-tu ?", "A code arrives by SMS although you asked for nothing. What do you do?"], o: [["Je l'ignore et je préviens un adulte : quelqu'un essaie peut-être d'entrer dans mon compte", "I ignore it and tell an adult: someone may be trying to get into my account"], ["Je le donne à la personne qui me le demande", "I give it to the person who asks for it"]], ok: 0, why: ["Un code que tu n'as pas demandé veut dire que quelqu'un essaie ton compte. Ne le donne à personne.", "A code you did not ask for means someone is trying your account. Give it to nobody."] },
      { v: { k: "msg", from: ["« Support du jeu »", "“Game support”"], text: ["Bonjour ! Pour sécuriser ton compte, envoie-nous le code que tu viens de recevoir par SMS.", "Hello! To secure your account, send us the code you just received by SMS."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je donne le code pour être aidé", "I give the code to get help"], ["Je ne donne jamais le code, même à un « support »", "I never give the code, even to “support”"]], ok: 1, why: ["Un vrai service ne demande jamais ton code. Celui qui le demande veut entrer dans ton compte.", "A real service never asks for your code. Whoever asks wants to get into your account."] },
      { v: { k: "none" }, q: ["Pourquoi activer la double protection ?", "Why turn on two-step protection?"], o: [["Même avec ton mot de passe, il faut encore le code pour entrer", "Even with your password, the code is still needed to get in"], ["Pour pouvoir utiliser un mot de passe plus court", "So you can use a shorter password"]], ok: 0, why: ["C'est une deuxième serrure. Elle ne remplace pas un bon mot de passe : elle s'ajoute.", "It is a second lock. It does not replace a good password: it adds to it."] },
    ],
  },
  {
    t: ["Compte piraté ? Les bons réflexes", "Hacked account? Good reflexes"],
    intro: ["Un compte piraté se repère à des signes : des messages que tu n'as pas écrits, une connexion inconnue, un mot de passe qui ne marche plus. Dans ce cas, on agit vite avec un adulte.", "A hacked account shows signs: messages you did not write, an unknown login, a password that no longer works. In that case, act fast with an adult."],
    help: true,
    sc: [
      { v: { k: "msg", from: ["Un ami", "A friend"], text: ["Pourquoi tu m'envoies des liens bizarres ?", "Why are you sending me weird links?"] }, q: ["Tu n'as rien envoyé. Que penses-tu ?", "You sent nothing. What do you think?"], o: [["Mon compte est peut-être piraté : je préviens un adulte et on change le mot de passe", "My account may be hacked: I tell an adult and we change the password"], ["Ce n'est pas grave, j'attends", "It is not serious, I wait"]], ok: 0, why: ["Des messages que tu n'as pas écrits sont un signe classique. Plus on agit vite, moins il y a de dégâts.", "Messages you did not write are a classic sign. The faster you act, the less damage there is."] },
      { v: { k: "none" }, q: ["Tu t'es connecté(e) sur un ordinateur de la bibliothèque. Avant de partir ?", "You logged in on a library computer. Before leaving?"], o: [["Je me déconnecte du compte", "I log out of the account"], ["Je ferme juste la fenêtre", "I only close the window"]], ok: 0, why: ["Fermer la fenêtre ne suffit pas : la personne suivante pourrait utiliser ton compte. On se déconnecte toujours.", "Closing the window is not enough: the next person could use your account. Always log out."] },
      { v: { k: "none" }, q: ["Un site a perdu les données de ses clients. Tu y as un compte. Que fais-tu ?", "A site lost its customers' data. You have an account there. What do you do?"], o: [["Rien, ça ne me concerne pas", "Nothing, it does not concern me"], ["Avec un adulte, je change vite le mot de passe de ce site et des comptes qui avaient le même", "With an adult, I quickly change the password of this site and of accounts that had the same one"]], ok: 1, why: ["Après une fuite, on change le mot de passe tout de suite, partout où il était utilisé.", "After a leak, you change the password right away, everywhere it was used."] },
    ],
  },
];

const LOCKED: Bi[] = [
  ["Atelier : la méthode des phrases secrètes", "Workshop: the secret phrase method"],
  ["Gérer les comptes en famille", "Managing accounts as a family"],
  ["Comptes de jeux et boutiques en ligne", "Game accounts and online shops"],
  ["Récupérer un compte piraté", "Recovering a hacked account"],
  ["Vie privée et réglages des comptes", "Privacy and account settings"],
];

const CSS = `
.si-k{color:#22d3ee!important}
.si-two{display:grid;grid-template-columns:290px 1fr;gap:18px;margin:8px 0 30px;align-items:start}
.si-card{padding:16px!important;animation:si-in .5s ease both}
.si-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:4px 12px;font-size:.76rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none}
.si-pill.g{border-color:#34d399;color:#34d399}.si-pill.a{border-color:#f59e0b;color:#fbbf24}
.si-bar{height:6px;border-radius:9px;background:var(--line);margin:10px 0 12px;overflow:hidden}.si-bar i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#34d399)}
.si-ls{display:flex;gap:9px;align-items:center;font-size:.82rem;padding:5px 8px;border-radius:999px;color:var(--mut);background:transparent;border:0;cursor:pointer;width:100%;text-align:left}
.si-ls:hover{background:rgba(34,211,238,.08)}
.si-ls .n{width:22px;height:22px;border-radius:50%;border:1px solid #22d3ee;display:flex;align-items:center;justify-content:center;font-size:.66rem;color:#22d3ee;flex:none;font-weight:700}
.si-ls.done .n{background:#34d399;border-color:#34d399;color:#031018}
.si-ls.cur{background:rgba(34,211,238,.16);color:var(--fg);font-weight:700}
.si-ls.lock{opacity:.55;cursor:default}.si-ls.lock:hover{background:transparent}.si-ls.lock .n{border-color:#64748b;color:#94a3b8}
.si-sep{margin:12px 0 6px;font-size:.68rem;letter-spacing:.1em;color:#fbbf24;font-weight:800}
.si-h2{margin:10px 0 8px;font-size:1.25rem}
.si-p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 12px}
.si-br{border:1px solid var(--line);border-radius:14px;background:rgba(4,11,22,.6);overflow:hidden;margin:6px 0 12px}
.si-top{display:flex;align-items:center;gap:10px;padding:9px 12px;background:rgba(17,28,51,.9)}
.si-dots i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#475569;margin-right:5px}
.si-url{flex:1;border-radius:999px;background:#060d1a;border:1px solid #334155;padding:6px 14px;font-family:Consolas,Menlo,monospace;font-size:.85rem;color:var(--fg);overflow-wrap:anywhere}
.si-url b{color:#f87171}
.si-page{padding:18px;text-align:center;color:var(--mut);font-size:.86rem}
.si-msg{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:6px 0 12px;background:rgba(4,11,22,.6)}
.si-msg small{display:block;color:#22d3ee;font-weight:800;margin-bottom:4px}.si-msg span{color:var(--fg);font-size:.93rem;line-height:1.5}
.si-q{font-weight:700;color:var(--fg);margin:6px 0 4px;font-size:.95rem}
.si-opt{display:block;width:100%;text-align:left;margin:7px 0 0;border:1px solid #22d3ee;color:#22d3ee;background:transparent;border-radius:999px;padding:8px 16px;font-size:.86rem;cursor:pointer}
.si-opt:hover{box-shadow:0 0 12px rgba(34,211,238,.3)}
.si-opt.ok{background:#34d399;border-color:#34d399;color:#031018;font-weight:800}.si-opt.ko{border-color:#f87171;color:#f87171}
.si-win{border:1px solid #34d399;border-radius:12px;padding:10px 14px;color:#34d399;font-size:.88rem;line-height:1.6;margin-top:10px}
.si-bad{border:1px solid #f87171;border-radius:12px;padding:10px 14px;color:#f87171;font-size:.88rem;margin-top:10px}
.si-help{border:1px solid rgba(34,211,238,.4);border-radius:12px;padding:10px 14px;color:var(--mut);font-size:.86rem;line-height:1.6;margin-top:12px}.si-help b{color:var(--fg)}
.si-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.si-btn{border:1px solid #22d3ee;border-radius:999px;padding:8px 18px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.86rem;text-decoration:none}
.si-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.si-step{font-size:.76rem;color:var(--mut);margin-bottom:6px}
.si-paid{margin-top:16px;border:1px dashed #f59e0b;border-radius:16px;padding:14px 18px;display:flex;gap:14px;align-items:center;background:rgba(245,158,11,.06)}
.si-paid p{margin:2px 0 0;color:var(--mut);font-size:.86rem;line-height:1.5}.si-paid b{color:#fbbf24}.si-paid .ic{font-size:1.8rem}
@keyframes si-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.si-two{grid-template-columns:1fr}.si-paid{flex-direction:column;align-items:flex-start}}
@media(prefers-reduced-motion:reduce){.si-card{animation:none}}
`;

const TX = {
  FR: { kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Mots de passe et ", h1b: "comptes", lead: "Cours express gratuit : apprends en 5 minutes à protéger tes comptes avec de bons mots de passe.", free: "leçons gratuites", lesson: "LEÇON", of: "sur", freeTag: "GRATUITE", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", step: "Question", bad: "Pas tout à fait, réessaie !", next: "Question suivante →", nextL: "Leçon suivante →", done: "🎉 Leçon réussie !", end: "🏆 Bravo, tu as terminé le cours express ! Tu sais maintenant choisir un mot de passe solide, en avoir un par compte, activer la double protection et réagir si un compte est piraté.", other: "← Ateliers jeunes", help: "Un adulte peut trouver de l'aide et des conseils sur cybermalveillance.gouv.fr.", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (phrases secrètes, comptes en famille, comptes de jeux, compte piraté…) sera bientôt disponible en version payante, réservée aux parents. Le cours express reste gratuit.", soon: "BIENTÔT", page: "Page du site" },
  EN: { kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Passwords and ", h1b: "accounts", lead: "Free express course: learn in 5 minutes to protect your accounts with good passwords.", free: "free lessons", lesson: "LESSON", of: "of", freeTag: "FREE", locked: "🔒 FULL COURSE · PAID · COMING SOON", step: "Question", bad: "Not quite, try again!", next: "Next question →", nextL: "Next lesson →", done: "🎉 Lesson complete!", end: "🏆 Well done, you finished the express course! You can now pick a strong password, use one per account, turn on two-step protection and react if an account is hacked.", other: "← Youth workshops", help: "An adult can find help and advice on cybermalveillance.gouv.fr (France).", moreT: "Want to go further?", more: "The full course (secret phrases, family accounts, game accounts, hacked account…) will soon be available as a paid version, for parents. The express course stays free.", soon: "SOON", page: "Website page" },
} as const;

const KEY = "hcd-mots-de-passe";

function Url({ u }: { u: string }) {
  const parts = u.split(/(\[\[.*?\]\])/);
  return <>{parts.map((p, i) => (p.startsWith("[[") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}

export default function CoursMotsDePassePage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const L = lang as Lang;
  const li = L === "FR" ? 0 : 1;
  const t = TX[L];
  const [cur, setCur] = useState(0);
  const [si, setSi] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [pick, setPick] = useState<number | null>(null);
  const loaded = useRef(false);

  const les = LES[cur];
  const sc = les.sc[si];
  const okPick = pick === sc.ok;
  const lastSc = si === les.sc.length - 1;
  const allDone = done.length === LES.length;

  useEffect(() => { document.title = lang === "FR" ? "Mots de passe et comptes — cours express gratuit | HCD" : "Passwords and accounts — free express course | HCD"; }, [lang]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const o = JSON.parse(raw) as { done?: number[]; last?: number };
        if (Array.isArray(o.done)) setDone(o.done.filter((n) => Number.isInteger(n) && n >= 0 && n < LES.length));
        if (typeof o.last === "number" && o.last >= 0 && o.last < LES.length) setCur(o.last);
      }
    } catch { /* stockage indisponible */ }
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify({ done, last: cur })); } catch { /* rien */ }
  }, [done, cur]);
  useEffect(() => { setSi(0); setPick(null); }, [cur]);

  function answer(i: number) {
    setPick(i);
    if (i === sc.ok && lastSc) setDone((d) => (d.includes(cur) ? d : [...d, cur]));
  }

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick si-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="si-two">
          <div className="st-card si-card">
            <span className="si-pill g">★ {done.length} / {LES.length} {t.free}</span>
            <div className="si-bar"><i style={{ width: Math.round((done.length / LES.length) * 100) + "%" }} /></div>
            {LES.map((l, i) => (
              <button key={i} type="button" className={"si-ls" + (done.includes(i) ? " done" : "") + (cur === i ? " cur" : "")} onClick={() => setCur(i)}>
                <span className="n">{done.includes(i) ? "✓" : i + 1}</span><span>{l.t[li]}</span>
              </button>
            ))}
            <div className="si-sep">{t.locked}</div>
            {LOCKED.map((l, i) => (
              <div key={i} className="si-ls lock" aria-disabled="true"><span className="n">{LES.length + i + 1}</span><span>{l[li]}</span></div>
            ))}
          </div>
          <div className="st-card si-card">
            <span className="si-pill">{t.lesson} {cur + 1} {t.of} {LES.length} · {t.freeTag}</span>
            <h2 className="si-h2">{les.t[li]}</h2>
            <p className="si-p">{les.intro[li]}</p>
            <div className="si-step">{t.step} {si + 1} / {les.sc.length}</div>
            {sc.v.k === "url" && (
              <div className="si-br"><div className="si-top"><span className="si-dots"><i /><i /><i /></span><div className="si-url"><Url u={sc.v.url} /></div></div><div className="si-page">{sc.v.page[li]}</div></div>
            )}
            {sc.v.k === "msg" && (
              <div className="si-msg"><small>✉️ {sc.v.from[li]}</small><span>{sc.v.text[li]}</span></div>
            )}
            <div className="si-q">{sc.q[li]}</div>
            {sc.o.map((op, i) => (
              <button key={i} type="button" className={"si-opt" + (pick === i ? (i === sc.ok ? " ok" : " ko") : "")} onClick={() => answer(i)}>{op[li]}{pick === i && i === sc.ok ? " ✓" : ""}</button>
            ))}
            {pick !== null && !okPick && <div className="si-bad">{t.bad}</div>}
            {okPick && <div className="si-win">✓ {sc.why[li]}</div>}
            {les.help && okPick && <div className="si-help">💡 <b>{t.help}</b></div>}
            {okPick && lastSc && <div className="si-win">{allDone ? t.end : t.done}</div>}
            <div className="si-row">
              {okPick && !lastSc && <button type="button" className="si-btn go" onClick={() => { setSi(si + 1); setPick(null); }}>{t.next}</button>}
              {okPick && lastSc && cur < LES.length - 1 && <button type="button" className="si-btn go" onClick={() => setCur(cur + 1)}>{t.nextL}</button>}
              <a className="si-btn" href="/ateliers-jeunes">{t.other}</a>
            </div>
            <div className="si-paid"><span className="ic">🔒</span><div><b>{t.moreT}</b><p>{t.more}</p></div><span className="si-pill a">{t.soon}</span></div>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
