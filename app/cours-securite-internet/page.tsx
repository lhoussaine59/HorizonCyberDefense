"use client";

// hcd-securite-internet : cours express gratuit (5 leçons), suite payante annoncée
import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Bi = [string, string];
type Vis = { k: "url"; url: string; page: Bi } | { k: "msg"; from: Bi; text: Bi } | { k: "none" };
type Sc = { v: Vis; q: Bi; o: Bi[]; ok: number; why: Bi };
type Les = { t: Bi; intro: Bi; sc: Sc[]; help?: boolean };

const LES: Les[] = [
  {
    t: ["Reconnaître un faux site", "Spot a fake website"],
    intro: ["Une adresse de site (URL) se lit comme une adresse de maison : un seul caractère changé et tu arrives ailleurs. Regarde toujours ce qui se trouve juste avant le « .fr », « .com » ou « .org ».", "A website address (URL) reads like a house address: change one character and you end up somewhere else. Always look at what comes right before “.fr”, “.com” or “.org”."],
    sc: [
      { v: { k: "url", url: "https://fr.wikipedia.org/wiki/Chat", page: ["Une encyclopédie : articles, images, aucune demande de mot de passe.", "An encyclopedia: articles, pictures, no password requested."] }, q: ["Ce site est-il fiable ?", "Is this site trustworthy?"], o: [["Oui, c'est le vrai site", "Yes, it is the real site"], ["Non, c'est un piège", "No, it is a trap"]], ok: 0, why: ["Le nom est écrit correctement, l'adresse est courte et claire. Tu peux lire tranquillement.", "The name is spelled correctly and the address is short and clear. You can read safely."] },
      { v: { k: "url", url: "https://fr.[[wikipedla]].org/wiki/Chat", page: ["Le site ressemble à une encyclopédie, mais un bandeau demande de te connecter.", "The site looks like an encyclopedia, but a banner asks you to log in."] }, q: ["Ce site est-il fiable ?", "Is this site trustworthy?"], o: [["Oui, c'est le vrai site", "Yes, it is the real site"], ["Non, c'est un piège", "No, it is a trap"]], ok: 1, why: ["Regarde bien : « wikipedla » au lieu de « wikipedia ». Les pirates changent une lettre pour te tromper.", "Look closely: “wikipedla” instead of “wikipedia”. Hackers swap one letter to fool you."] },
      { v: { k: "url", url: "https://[[gratuit-cadeaux-enfants]].xyz/gagner", page: ["🔒 Le cadenas est affiché. « Tu as gagné ! Entre ton nom et ton adresse. »", "🔒 The padlock is shown. “You won! Enter your name and address.”"] }, q: ["Le cadenas est là : on peut y aller ?", "The padlock is there: is it safe?"], o: [["Oui, le cadenas garantit que c'est sûr", "Yes, the padlock guarantees it is safe"], ["Non, un cadenas ne prouve pas que le site est honnête", "No, a padlock does not prove the site is honest"]], ok: 1, why: ["Le cadenas veut seulement dire que la connexion est protégée, pas que le site est gentil. Un cadeau trop beau et une adresse bizarre : c'est un piège.", "The padlock only means the connection is protected, not that the site is nice. Too-good gift and odd address: it is a trap."] },
    ],
  },
  {
    t: ["Les messages piégés", "Trick messages"],
    intro: ["Les arnaqueurs utilisent 3 astuces : un cadeau trop beau, une menace, et la pression du temps (« vite ! »). Si tu vois l'une d'elles, stop : ne clique pas.", "Scammers use 3 tricks: a too-good gift, a threat, and time pressure (“hurry!”). If you see one of them, stop: do not click."],
    sc: [
      { v: { k: "msg", from: ["Service Jeux", "Games Service"], text: ["🎁 Félicitations ! Tu as gagné 1 000 pièces gratuites. Clique vite et entre ton mot de passe pour les recevoir !", "🎁 Congratulations! You won 1,000 free coins. Click fast and enter your password to get them!"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je clique vite", "I click fast"], ["Je ne clique pas : c'est un piège", "I do not click: it is a trap"]], ok: 1, why: ["Un cadeau trop beau + « vite » + ton mot de passe demandé : les 3 signes d'un piège.", "Too-good gift + “hurry” + your password requested: the 3 signs of a trap."] },
      { v: { k: "msg", from: ["Assistance", "Support"], text: ["⚠️ Ton compte sera supprimé dans 1 heure ! Clique ici pour le sauver.", "⚠️ Your account will be deleted in 1 hour! Click here to save it."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je clique pour sauver mon compte", "I click to save my account"], ["Je ne clique pas et je préviens un adulte", "I do not click and I tell an adult"]], ok: 1, why: ["Une menace et une limite de temps servent à te faire paniquer. Un vrai service ne te presse pas comme ça.", "A threat and a time limit are meant to make you panic. A real service does not rush you like that."] },
      { v: { k: "msg", from: ["Application de l'école", "School app"], text: ["Sortie vendredi : pense à apporter un pique-nique.", "Trip on Friday: remember to bring a packed lunch."] }, q: ["Ce message arrive par l'application habituelle de l'école, sans lien ni demande secrète. Et alors ?", "This message arrives through the usual school app, with no link or secret request. So?"], o: [["C'est normal, je peux le lire", "It is normal, I can read it"], ["C'est forcément un piège", "It is surely a trap"]], ok: 0, why: ["Tout n'est pas un piège ! Ici, rien de pressant, aucun lien, et le message arrive par le canal habituel.", "Not everything is a trap! Here nothing is urgent, there is no link, and the message comes through the usual channel."] },
    ],
  },
  {
    t: ["Un mot de passe solide", "A strong password"],
    intro: ["Un bon mot de passe est long, différent pour chaque compte, et secret. Une petite phrase est plus solide qu'un mot avec un chiffre.", "A good password is long, different for each account, and secret. A short sentence is stronger than a word with a digit."],
    sc: [
      { v: { k: "none" }, q: ["Lequel est le plus solide ?", "Which one is the strongest?"], o: [["azerty123", "azerty123"], ["Chat2010", "Chat2010"], ["Mon-chat-mange-3-souris-bleues", "Mon-chat-mange-3-souris-bleues"]], ok: 2, why: ["Une phrase longue est très difficile à deviner et facile à retenir. « azerty123 » est l'un des premiers essayés par les pirates.", "A long sentence is very hard to guess and easy to remember. “azerty123” is one of the first ones hackers try."] },
      { v: { k: "none" }, q: ["Utiliser le même mot de passe partout : bonne idée ?", "Using the same password everywhere: good idea?"], o: [["Oui, c'est plus facile à retenir", "Yes, it is easier to remember"], ["Non, si un site est piraté, tous mes comptes sont en danger", "No, if one site is hacked, all my accounts are at risk"]], ok: 1, why: ["Un seul mot de passe volé ouvre toutes les portes. Un mot de passe différent par compte limite les dégâts.", "One stolen password opens every door. A different password per account limits the damage."] },
      { v: { k: "none" }, q: ["Ton meilleur ami te demande ton mot de passe pour jouer sur ton compte. Que fais-tu ?", "Your best friend asks for your password to play on your account. What do you do?"], o: [["Je le lui donne, c'est mon ami", "I give it, he is my friend"], ["Je refuse gentiment : un mot de passe reste secret", "I politely refuse: a password stays secret"]], ok: 1, why: ["Même entre amis, on ne donne pas son mot de passe : il peut être partagé ou perdu. Seuls tes parents peuvent le connaître si besoin.", "Even between friends you do not share a password: it can be passed on or lost. Only your parents may know it if needed."] },
    ],
  },
  {
    t: ["Ce qu'on ne partage jamais", "What you never share"],
    intro: ["Sur Internet, tout ce que tu écris ou publies peut être vu, copié et gardé. Certaines informations restent toujours privées.", "On the Internet, everything you write or post can be seen, copied and kept. Some information always stays private."],
    sc: [
      { v: { k: "msg", from: ["Joueur inconnu", "Unknown player"], text: ["Salut ! Tu habites où ? Dans quelle école tu vas ?", "Hi! Where do you live? Which school do you go to?"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je réponds, il a l'air gentil", "I answer, he seems nice"], ["Je ne réponds pas et j'en parle à un adulte", "I do not answer and I tell an adult"]], ok: 1, why: ["On ne donne jamais son adresse ni son école à quelqu'un qu'on ne connaît pas en vrai.", "You never give your address or school to someone you do not know in real life."] },
      { v: { k: "none" }, q: ["Tu veux publier une photo. Laquelle est la plus sûre ?", "You want to post a picture. Which one is the safest?"], o: [["Toi devant ta maison, le numéro de la rue visible", "You in front of your house, the street number visible"], ["Ton dessin terminé", "Your finished drawing"], ["Toi avec le nom de ton école sur ton sac", "You with your school name on your bag"]], ok: 1, why: ["Une photo peut révéler où tu habites ou où tu vas. Un dessin ne dit rien de privé.", "A picture can reveal where you live or where you go. A drawing reveals nothing private."] },
      { v: { k: "none" }, q: ["Un jeu te demande ton adresse et ta date de naissance pour jouer. Que fais-tu ?", "A game asks for your address and birth date to play. What do you do?"], o: [["Je remplis, sinon je ne peux pas jouer", "I fill it in, otherwise I cannot play"], ["Je demande d'abord à un adulte", "I ask an adult first"]], ok: 1, why: ["Les informations personnelles se donnent seulement avec l'accord d'un adulte, et rarement : un jeu n'a pas besoin de ton adresse.", "Personal information is given only with an adult's agreement, and rarely: a game does not need your address."] },
    ],
  },
  {
    t: ["Un doute ? Je préviens un adulte", "In doubt? I tell an adult"],
    intro: ["Tout le monde peut se faire piéger, même les experts. Le plus important est de le dire vite : un adulte peut t'aider, et ce n'est pas une faute.", "Anyone can be tricked, even experts. The most important thing is to say it quickly: an adult can help, and it is not your fault."],
    help: true,
    sc: [
      { v: { k: "none" }, q: ["Tu as cliqué sur un lien bizarre et ton écran change. Que fais-tu ?", "You clicked a strange link and your screen changes. What do you do?"], o: [["Je ferme et je n'en parle à personne", "I close it and tell nobody"], ["Je le dis tout de suite à un adulte", "I tell an adult right away"], ["Je continue à jouer", "I keep playing"]], ok: 1, why: ["Plus on prévient vite, plus on peut limiter les dégâts (changer les mots de passe, vérifier l'appareil).", "The faster you tell, the more damage can be limited (change passwords, check the device)."] },
      { v: { k: "msg", from: ["Inconnu", "Unknown"], text: ["Un message méchant ou qui te fait peur.", "A mean message or one that scares you."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je réponds pour me défendre", "I answer to defend myself"], ["Je ne réponds pas, je garde le message et j'en parle à un adulte de confiance", "I do not answer, I keep the message and talk to a trusted adult"]], ok: 1, why: ["Ne réponds pas, garde une trace et parles-en. Tu n'es pas seul(e) : le 3018 (harcèlement et violences numériques) est gratuit et confidentiel.", "Do not answer, keep a trace and talk about it. You are not alone: 3018 (bullying and digital violence) is free and confidential."] },
      { v: { k: "none" }, q: ["Tu as peur d'être grondé(e) si tu dis que tu as cliqué. Que fais-tu ?", "You are afraid of being scolded if you say you clicked. What do you do?"], o: [["Je me tais", "I stay silent"], ["Je le dis : se faire piéger n'est pas une faute", "I tell: being tricked is not a fault"]], ok: 1, why: ["Les arnaqueurs piègent même les adultes. Mieux vaut le dire tout de suite que garder un problème qui grossit.", "Scammers trick adults too. Better to tell right away than to keep a problem that grows."] },
    ],
  },
];

const LOCKED: Bi[] = [
  ["Réseaux sociaux : réglages et vie privée", "Social media: settings and privacy"],
  ["Jeux en ligne et inconnus", "Online games and strangers"],
  ["Cyberharcèlement : que faire", "Cyberbullying: what to do"],
  ["Achats et faux concours", "Purchases and fake contests"],
  ["Wi-Fi public et téléchargements", "Public Wi-Fi and downloads"],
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
  FR: { kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Sécurité sur ", h1b: "Internet", lead: "Cours express gratuit : apprends en 5 minutes à repérer les faux sites, les arnaques et les messages piégés.", free: "leçons gratuites", lesson: "LEÇON", of: "sur", freeTag: "GRATUITE", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", step: "Question", bad: "Pas tout à fait, réessaie !", next: "Question suivante →", nextL: "Leçon suivante →", done: "🎉 Leçon réussie !", end: "🏆 Bravo, tu as terminé le cours express ! Tu sais maintenant repérer un faux site, un message piégé, choisir un mot de passe solide et protéger tes informations.", other: "← Ateliers jeunes", help: "Numéros utiles (gratuits) : 3018 pour le harcèlement et les violences numériques, 119 si un enfant est en danger.", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (réseaux sociaux, jeux en ligne, cyberharcèlement, achats…) sera bientôt disponible en version payante, réservée aux parents. Le cours express reste gratuit.", soon: "BIENTÔT", page: "Page du site" },
  EN: { kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Internet ", h1b: "safety", lead: "Free express course: learn in 5 minutes to spot fake sites, scams and trick messages.", free: "free lessons", lesson: "LESSON", of: "of", freeTag: "FREE", locked: "🔒 FULL COURSE · PAID · COMING SOON", step: "Question", bad: "Not quite, try again!", next: "Next question →", nextL: "Next lesson →", done: "🎉 Lesson complete!", end: "🏆 Well done, you finished the express course! You can now spot a fake site, a trick message, pick a strong password and protect your information.", other: "← Youth workshops", help: "Useful numbers (free, France): 3018 for bullying and digital violence, 119 if a child is in danger.", moreT: "Want to go further?", more: "The full course (social media, online games, cyberbullying, shopping…) will soon be available as a paid version, for parents. The express course stays free.", soon: "SOON", page: "Website page" },
} as const;

const KEY = "hcd-securite-internet";

function Url({ u }: { u: string }) {
  const parts = u.split(/(\[\[.*?\]\])/);
  return <>{parts.map((p, i) => (p.startsWith("[[") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}

export default function CoursSecuritePage() {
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

  useEffect(() => { document.title = lang === "FR" ? "Sécurité sur Internet — cours express gratuit | HCD" : "Internet safety — free express course | HCD"; }, [lang]);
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
            {les.help && okPick && <div className="si-help">📞 <b>{t.help}</b></div>}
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
