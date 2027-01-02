"use client";

// hcd-jeux-securite : cours express gratuit (5 leçons) sur les jeux vidéo et la sécurité, suite payante annoncée
import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Bi = [string, string];
type Vis = { k: "url"; url: string; page: Bi } | { k: "msg"; from: Bi; text: Bi } | { k: "none" };
type Sc = { v: Vis; q: Bi; o: Bi[]; ok: number; why: Bi };
type Les = { t: Bi; intro: Bi; sc: Sc[]; help?: boolean };

const LES: Les[] = [
  {
    t: ["Les faux cadeaux dans les jeux", "Fake gifts in games"],
    intro: ["Des pièces gratuites, des objets rares, des comptes « boostés » : les arnaqueurs adorent les jeux. Leur but est presque toujours de voler ton compte ou de te faire installer un virus.", "Free coins, rare items, “boosted” accounts: scammers love games. Their goal is almost always to steal your account or make you install a virus."],
    sc: [
      { v: { k: "msg", from: ["Générateur gratuit", "Free generator"], text: ["Clique ici pour obtenir 10 000 pièces gratuites ! Il suffit de donner ton identifiant et ton mot de passe.", "Click here to get 10,000 free coins! Just give your username and password."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je donne mes identifiants pour avoir les pièces", "I give my login to get the coins"], ["Je ne clique pas : ça n'existe pas", "I do not click: it does not exist"]], ok: 1, why: ["Les générateurs de monnaie gratuite n'existent pas. Ils servent à voler ton compte.", "Free currency generators do not exist. They are used to steal your account."] },
      { v: { k: "url", url: "https://[[pieces-gratuites-illimitees]].click/jeu", page: ["« Télécharge ce programme pour avoir des pièces infinies ! »", "“Download this program to get infinite coins!”"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je télécharge le programme", "I download the program"], ["Je ne télécharge rien : c'est un piège", "I download nothing: it is a trap"]], ok: 1, why: ["Une adresse bizarre et une promesse impossible : un programme comme celui-ci cache souvent un virus.", "An odd address and an impossible promise: a program like this often hides a virus."] },
      { v: { k: "msg", from: ["Joueur inconnu", "Unknown player"], text: ["Je suis modérateur du jeu ! Donne-moi ton mot de passe pour vérifier ton compte.", "I am a game moderator! Give me your password to check your account."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je lui donne, c'est un modérateur", "I give it, he is a moderator"], ["Je ne le donne jamais : un vrai modérateur ne le demande pas", "I never give it: a real moderator does not ask"]], ok: 1, why: ["Aucun vrai modérateur ni aucune équipe du jeu ne te demandera ton mot de passe.", "No real moderator or game team will ever ask for your password."] },
    ],
  },
  {
    t: ["Échanges et achats", "Trades and purchases"],
    intro: ["Dans un jeu, on peut échanger des objets ou acheter avec de l'argent réel. Les arnaqueurs jouent sur la confiance, la pression du temps et l'envie d'avoir un objet rare.", "In a game you can trade items or buy with real money. Scammers play on trust, time pressure and the wish to own a rare item."],
    sc: [
      { v: { k: "msg", from: ["Joueur", "Player"], text: ["Prête-moi ton objet rare, je te le rends dans 5 minutes, promis !", "Lend me your rare item, I will give it back in 5 minutes, promise!"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je lui prête, il a promis", "I lend it, he promised"], ["Je refuse : je risque de ne jamais le revoir", "I refuse: I may never see it again"]], ok: 1, why: ["Un « prêt » d'objet est une arnaque classique. Une fois donné, l'objet est perdu.", "A “loan” of an item is a classic scam. Once given, the item is gone."] },
      { v: { k: "none" }, q: ["Le jeu propose d'acheter un pack avec la carte bancaire de tes parents. Que fais-tu ?", "The game offers a pack to buy with your parents' bank card. What do you do?"], o: [["J'achète, ils ne verront rien", "I buy it, they will not notice"], ["Je demande d'abord à mes parents", "I ask my parents first"]], ok: 1, why: ["On n'utilise jamais la carte d'un adulte sans son accord, et les achats se voient sur le compte.", "You never use an adult's card without their agreement, and purchases show on the account."] },
      { v: { k: "msg", from: ["Boutique du jeu", "Game shop"], text: ["⏰ Offre limitée : plus que 5 minutes pour acheter ce pack !", "⏰ Limited offer: only 5 minutes left to buy this pack!"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["J'achète vite avant la fin", "I buy fast before it ends"], ["Je respire : la pression du temps sert à faire acheter", "I breathe: time pressure is meant to make you buy"]], ok: 1, why: ["« Vite, il ne reste que quelques minutes » pousse à acheter sans réfléchir. Prends le temps d'en parler avec un adulte.", "“Hurry, only minutes left” pushes you to buy without thinking. Take the time to talk with an adult."] },
    ],
  },
  {
    t: ["Pseudo, chat et inconnus", "Username, chat and strangers"],
    intro: ["En ligne, tu peux parler à des joueurs du monde entier. Ton pseudo et ce que tu dis en chat ne doivent jamais révéler qui tu es vraiment ni où tu habites.", "Online you can talk to players from all over the world. Your username and what you say in chat must never reveal who you really are or where you live."],
    sc: [
      { v: { k: "none" }, q: ["Quel pseudo est le plus sûr ?", "Which username is the safest?"], o: [["Lucas-Martin-Lyon-2014", "Lucas-Martin-Lyon-2014"], ["Renard-Bleu42", "Renard-Bleu42"]], ok: 1, why: ["Un bon pseudo ne contient ni ton nom, ni ta ville, ni ton année de naissance.", "A good username contains neither your name, your town nor your birth year."] },
      { v: { k: "msg", from: ["Joueur (chat vocal)", "Player (voice chat)"], text: ["T'as quel âge ? Tu t'appelles comment ? Tu habites où ?", "How old are you? What is your name? Where do you live?"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je réponds, c'est un coéquipier", "I answer, he is a teammate"], ["Je ne réponds pas, je coupe le micro ou je le bloque", "I do not answer, I mute the mic or block him"]], ok: 1, why: ["Un coéquipier n'a pas besoin de savoir qui tu es ni où tu vis. Tu peux couper le micro ou bloquer un joueur à tout moment.", "A teammate does not need to know who you are or where you live. You can mute the mic or block a player at any time."] },
      { v: { k: "msg", from: ["Joueur", "Player"], text: ["On se retrouve en vrai ? Viens, je suis juste à côté.", "Shall we meet in real life? Come on, I am nearby."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["J'y vais, on joue bien ensemble", "I go, we play well together"], ["Non, jamais sans en parler à mes parents", "No, never without telling my parents"]], ok: 1, why: ["On ne rencontre jamais en vrai une personne connue seulement en ligne sans l'accord et la présence d'un adulte.", "You never meet in real life someone known only online without an adult's agreement and presence."] },
    ],
  },
  {
    t: ["Triches et programmes douteux", "Cheats and shady programs"],
    intro: ["Les logiciels de triche, les « mods » piratés et les fichiers envoyés par des inconnus sont l'une des principales façons d'attraper un virus. Un jeu officiel ne te demande jamais d'installer un programme venu d'ailleurs.", "Cheat software, pirated “mods” and files sent by strangers are one of the main ways to catch a virus. An official game never asks you to install a program from elsewhere."],
    sc: [
      { v: { k: "none" }, q: ["Un site propose un logiciel de triche pour gagner à tous les coups. Que fais-tu ?", "A site offers cheat software to win every time. What do you do?"], o: [["Je le télécharge", "I download it"], ["Non : ces fichiers cachent souvent des virus et tricher peut faire bannir le compte", "No: these files often hide viruses and cheating can get the account banned"]], ok: 1, why: ["Les logiciels de triche sont un appât très courant pour installer des virus. En plus, ils sont interdits par les jeux.", "Cheat software is a very common bait to install viruses. Besides, games forbid it."] },
      { v: { k: "none" }, q: ["Une vidéo dit : « Copie ce code dans ton ordinateur pour avoir des objets gratuits ». Que fais-tu ?", "A video says: “Copy this code into your computer to get free items”. What do you do?"], o: [["Je copie, c'est facile", "I copy it, it is easy"], ["Je ne copie rien que je ne comprends pas et je préviens un adulte", "I copy nothing I do not understand and I tell an adult"]], ok: 1, why: ["Copier du code ou une commande d'une vidéo peut donner le contrôle de ton ordinateur à un pirate.", "Copying code or a command from a video can give a hacker control of your computer."] },
      { v: { k: "msg", from: ["Un ami (nom connu)", "A friend (known name)"], text: ["Regarde mon nouveau mod, ouvre ce fichier !", "Check out my new mod, open this file!"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je l'ouvre, ça vient d'un ami", "I open it, it comes from a friend"], ["Je ne l'ouvre pas sans l'avis d'un adulte, même si ça vient d'un ami", "I do not open it without an adult's opinion, even from a friend"]], ok: 1, why: ["Le compte de ton ami a peut-être été piraté. Demande-lui par un autre moyen s'il a vraiment envoyé ce fichier.", "Your friend's account may have been hacked. Ask him another way if he really sent this file."] },
    ],
  },
  {
    t: ["Bien jouer, c'est aussi bien se comporter", "Playing well also means behaving well"],
    intro: ["Un bon joueur respecte les autres, sait bloquer et signaler, et fait des pauses. Et si quelque chose ne va pas, il en parle à un adulte.", "A good player respects others, knows how to block and report, and takes breaks. And if something is wrong, they talk to an adult."],
    help: true,
    sc: [
      { v: { k: "msg", from: ["Joueur adverse", "Opposing player"], text: ["Nul ! Tu joues trop mal, quitte la partie !", "Useless! You play so badly, leave the game!"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je l'insulte aussi", "I insult him back"], ["Je le bloque, je le signale et je continue sans lui", "I block him, report him and keep playing without him"]], ok: 1, why: ["Répondre aux insultes aggrave les choses. Bloquer et signaler permet aux équipes du jeu d'agir.", "Answering insults makes things worse. Blocking and reporting lets the game team act."] },
      { v: { k: "none" }, q: ["Tu joues depuis 3 heures et tu as les yeux fatigués. Que fais-tu ?", "You have been playing for 3 hours and your eyes are tired. What do you do?"], o: [["Je continue, la partie est importante", "I keep going, the game matters"], ["Je fais une pause : je bouge, je bois de l'eau et je repose mes yeux", "I take a break: I move, drink water and rest my eyes"]], ok: 1, why: ["Les pauses font partie du jeu sain. On les décide avec ses parents, avec un temps de jeu qui laisse de la place aux autres activités.", "Breaks are part of healthy play. You agree on them with your parents, with playing time that leaves room for other activities."] },
      { v: { k: "none" }, q: ["Quelque chose dans le jeu te met mal à l'aise. Que fais-tu ?", "Something in the game makes you uncomfortable. What do you do?"], o: [["Je garde ça pour moi", "I keep it to myself"], ["J'en parle à un adulte de confiance : ce n'est pas ma faute", "I tell a trusted adult: it is not my fault"]], ok: 1, why: ["Tu ne seras pas puni(e) : les adultes sont là pour t'aider à mettre fin au problème.", "You will not be punished: adults are there to help you end the problem."] },
    ],
  },
];

const LOCKED: Bi[] = [
  ["Payer dans les jeux, avec les parents", "Paying in games, with parents"],
  ["Contrôle parental : régler avec tes parents", "Parental controls: set up with your parents"],
  ["Streaming et vidéos de jeux : vie privée", "Streaming and game videos: privacy"],
  ["Récupérer un compte de jeu volé", "Recovering a stolen game account"],
  ["Équilibre : jouer sans excès", "Balance: playing without overdoing it"],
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
  FR: { kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Jeux vidéo et ", h1b: "sécurité", lead: "Cours express gratuit : apprends en 5 minutes à repérer les arnaques dans les jeux en ligne et à bien te comporter.", free: "leçons gratuites", lesson: "LEÇON", of: "sur", freeTag: "GRATUITE", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", step: "Question", bad: "Pas tout à fait, réessaie !", next: "Question suivante →", nextL: "Leçon suivante →", done: "🎉 Leçon réussie !", end: "🏆 Bravo, tu as terminé le cours express ! Tu sais maintenant repérer les faux cadeaux, éviter les pièges des achats et des échanges, protéger ton pseudo et bien te comporter en jeu.", other: "← Ateliers jeunes", help: "Numéros utiles (gratuits) : 3018 pour le harcèlement et les violences numériques, 119 si un enfant est en danger.", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (paiements avec les parents, contrôle parental, streaming, compte volé…) sera bientôt disponible en version payante, réservée aux parents. Le cours express reste gratuit.", soon: "BIENTÔT", page: "Page du site" },
  EN: { kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Video games and ", h1b: "safety", lead: "Free express course: learn in 5 minutes to spot scams in online games and to behave well.", free: "free lessons", lesson: "LESSON", of: "of", freeTag: "FREE", locked: "🔒 FULL COURSE · PAID · COMING SOON", step: "Question", bad: "Not quite, try again!", next: "Next question →", nextL: "Next lesson →", done: "🎉 Lesson complete!", end: "🏆 Well done, you finished the express course! You can now spot fake gifts, avoid purchase and trade traps, protect your username and behave well in games.", other: "← Youth workshops", help: "Useful numbers (free, France): 3018 for bullying and digital violence, 119 if a child is in danger.", moreT: "Want to go further?", more: "The full course (payments with parents, parental controls, streaming, stolen account…) will soon be available as a paid version, for parents. The express course stays free.", soon: "SOON", page: "Website page" },
} as const;

const KEY = "hcd-jeux-securite";

function Url({ u }: { u: string }) {
  const parts = u.split(/(\[\[.*?\]\])/);
  return <>{parts.map((p, i) => (p.startsWith("[[") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}

export default function CoursJeuxSecuritePage() {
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

  useEffect(() => { document.title = lang === "FR" ? "Jeux vidéo et sécurité — cours express gratuit | HCD" : "Video games and safety — free express course | HCD"; }, [lang]);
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
