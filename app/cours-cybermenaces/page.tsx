"use client";

// hcd-cybermenaces : cours express gratuit (5 leçons) pour réagir face aux cybermenaces, suite payante annoncée
import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Bi = [string, string];
type Vis = { k: "url"; url: string; page: Bi } | { k: "msg"; from: Bi; text: Bi } | { k: "none" };
type Sc = { v: Vis; q: Bi; o: Bi[]; ok: number; why: Bi };
type Les = { t: Bi; intro: Bi; sc: Sc[]; help?: boolean };

const LES: Les[] = [
  {
    t: ["Message suspect : stop et réfléchis", "Suspicious message: stop and think"],
    intro: ["Un message qui te presse, te promet un cadeau ou te fait peur cherche souvent à te piéger. Avant de cliquer, arrête-toi : regarde qui écrit et ce qu'on te demande.", "A message that rushes you, promises a gift or scares you is often a trap. Before clicking, stop: look at who is writing and what they ask."],
    sc: [
      { v: { k: "msg", from: ["Message inconnu", "Unknown message"], text: ["Ton compte sera supprimé dans 10 minutes ! Clique vite sur ce lien pour le garder.", "Your account will be deleted in 10 minutes! Click this link fast to keep it."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je clique vite pour sauver mon compte", "I click fast to save my account"], ["Je ne clique pas : la pression et la peur sont des signes d'arnaque", "I do not click: pressure and fear are signs of a scam"]], ok: 1, why: ["Les arnaqueurs te font paniquer pour que tu n'aies pas le temps de réfléchir. Va plutôt sur le vrai site, en l'écrivant toi-même.", "Scammers make you panic so you have no time to think. Go to the real site instead, typing it yourself."] },
      { v: { k: "url", url: "https://[[connexion-compte-securise]].xyz/entrer", page: ["Une page qui ressemble à une connexion et te demande ton mot de passe.", "A page that looks like a login and asks for your password."] }, q: ["Ce lien te semble-t-il sûr ?", "Does this link look safe?"], o: [["Oui, il parle de sécurité", "Yes, it talks about security"], ["Non : ce n'est pas le vrai site, je n'y entre rien", "No: it is not the real site, I enter nothing there"]], ok: 1, why: ["Un faux site peut utiliser des mots rassurants. Le nom du site, juste avant la fin de l'adresse, est ce qui compte.", "A fake site can use reassuring words. The site name, right before the end of the address, is what matters."] },
      { v: { k: "none" }, q: ["Tu n'es pas sûr d'un message. Quelle est la bonne idée ?", "You are not sure about a message. What is the good idea?"], o: [["Le montrer à un adulte avant de faire quoi que ce soit", "Show it to an adult before doing anything"], ["Répondre pour demander si c'est vrai", "Reply to ask if it is real"]], ok: 0, why: ["Répondre confirme que ton adresse est utilisée. Mieux vaut demander à un adulte de confiance.", "Replying confirms your address is in use. Better to ask a trusted adult."] },
    ],
  },
  {
    t: ["Mon compte est piraté", "My account is hacked"],
    intro: ["Tu ne peux plus te connecter, ou des amis reçoivent des messages bizarres venant de toi ? Ton compte est peut-être piraté. Pas de panique : il y a des gestes simples, à faire vite.", "You cannot log in, or friends receive strange messages from you? Your account may be hacked. Do not panic: there are simple steps to take quickly."],
    sc: [
      { v: { k: "none" }, q: ["Tes amis reçoivent des liens bizarres envoyés depuis ton compte. Premier réflexe ?", "Your friends receive strange links sent from your account. First reaction?"], o: [["Prévenir un adulte et changer le mot de passe si j'y arrive encore", "Tell an adult and change the password if I still can"], ["Ne rien dire et espérer que ça passe", "Say nothing and hope it passes"]], ok: 0, why: ["Plus tu agis vite, moins il y a de dégâts. Et ce n'est pas une honte : ça arrive à beaucoup de monde.", "The faster you act, the less damage. And it is nothing to be ashamed of: it happens to many people."] },
      { v: { k: "none" }, q: ["Tu changes ton mot de passe. Lequel choisis-tu ?", "You change your password. Which do you choose?"], o: [["Un mot de passe long et nouveau, que je n'utilise nulle part ailleurs", "A long, new password I use nowhere else"], ["Le même qu'avant avec un chiffre en plus", "The same as before with one more digit"]], ok: 0, why: ["Un mot de passe trop proche de l'ancien se devine facilement. Il doit être nouveau et unique.", "A password too close to the old one is easy to guess. It must be new and unique."] },
      { v: { k: "none" }, q: ["Après un piratage, quoi d'autre faut-il faire avec un adulte ?", "After a hack, what else should you do with an adult?"], o: [["Activer la double protection et prévenir mes contacts", "Turn on double protection and warn my contacts"], ["Créer un compte identique avec le même mot de passe", "Create an identical account with the same password"]], ok: 0, why: ["La double protection bloque l'accès même si le mot de passe est connu. Prévenir les contacts évite qu'ils cliquent sur de faux liens.", "Double protection blocks access even if the password is known. Warning contacts stops them clicking fake links."] },
    ],
  },
  {
    t: ["Cyberharcèlement : ce qu'il faut faire", "Cyberbullying: what to do"],
    intro: ["Des messages méchants, des moqueries ou des menaces en ligne, ce n'est pas normal, et ce n'est jamais ta faute. Tu peux te protéger et tu peux être aidé.", "Mean messages, mockery or threats online are not normal, and it is never your fault. You can protect yourself and you can get help."],
    help: true,
    sc: [
      { v: { k: "msg", from: ["Message anonyme", "Anonymous message"], text: ["T'es nul, tout le monde se moque de toi. Personne ne t'aime.", "You are useless, everyone laughs at you. Nobody likes you."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je réponds sur le même ton pour me défendre", "I reply in the same tone to defend myself"], ["Je ne réponds pas, je garde une capture d'écran et j'en parle à un adulte", "I do not reply, I keep a screenshot and tell an adult"]], ok: 1, why: ["Répondre nourrit souvent le harcèlement. La capture d'écran sert de preuve, et un adulte peut t'aider.", "Replying often feeds the bullying. The screenshot is evidence, and an adult can help."] },
      { v: { k: "none" }, q: ["Quels gestes peuvent te protéger en ligne ?", "Which actions can protect you online?"], o: [["Bloquer la personne et signaler le message sur le site ou l'appli", "Block the person and report the message on the site or app"], ["Supprimer mon compte sans en parler à personne", "Delete my account without telling anyone"]], ok: 0, why: ["Bloquer et signaler arrêtent les messages. Et en parler reste le plus important.", "Blocking and reporting stop the messages. And talking about it remains the most important."] },
      { v: { k: "none" }, q: ["Un camarade est harcelé en ligne. Comment l'aider ?", "A classmate is being bullied online. How can you help?"], o: [["Lui dire que je suis là, ne pas relayer les messages, et prévenir un adulte", "Tell them I am there, not pass on the messages, and warn an adult"], ["Partager les moqueries, c'est drôle", "Share the mockery, it is funny"]], ok: 0, why: ["Partager, c'est participer au harcèlement. Ton soutien et celui d'un adulte peuvent tout changer.", "Sharing means taking part in the bullying. Your support and an adult's can change everything."] },
    ],
  },
  {
    t: ["J'ai cliqué, et maintenant ?", "I clicked, now what?"],
    intro: ["Tout le monde peut cliquer sur un faux lien un jour. L'important est de ne pas cacher l'erreur : plus vite un adulte est prévenu, plus on peut limiter les dégâts.", "Anyone can click a fake link one day. What matters is not hiding the mistake: the sooner an adult is told, the more the damage can be limited."],
    sc: [
      { v: { k: "none" }, q: ["Tu as cliqué sur un lien puis saisi ton mot de passe sur une page étrange. Que fais-tu ?", "You clicked a link then typed your password on a strange page. What do you do?"], o: [["J'en parle tout de suite à un adulte pour changer ce mot de passe", "I tell an adult right away so we can change that password"], ["J'attends pour voir s'il se passe quelque chose", "I wait to see if anything happens"]], ok: 0, why: ["Un mot de passe donné à un faux site doit être changé tout de suite, partout où il est utilisé.", "A password given to a fake site must be changed right away, everywhere it is used."] },
      { v: { k: "none" }, q: ["Tu as téléchargé un fichier douteux et l'ordinateur se comporte bizarrement. Que fais-tu ?", "You downloaded a doubtful file and the computer behaves oddly. What do you do?"], o: [["Je continue à m'en servir normalement", "I keep using it normally"], ["J'arrête d'utiliser l'appareil et je préviens un adulte", "I stop using the device and tell an adult"]], ok: 1, why: ["Un adulte pourra vérifier l'appareil avec un antivirus et décider quoi faire.", "An adult can check the device with antivirus software and decide what to do."] },
      { v: { k: "none" }, q: ["Tu as honte de ton erreur. Que te dire ?", "You feel ashamed of your mistake. What should you tell yourself?"], o: [["Les pros se font aussi piéger : le plus important est de le dire vite", "Experts get tricked too: the most important thing is to say it quickly"], ["Je dois absolument le cacher", "I must absolutely hide it"]], ok: 0, why: ["Les arnaques sont faites pour tromper. Parler vite est le meilleur réflexe, et personne ne te jugera.", "Scams are designed to trick. Speaking up quickly is the best reflex, and nobody will judge you."] },
    ],
  },
  {
    t: ["Demander de l'aide, à qui ?", "Asking for help, who to?"],
    intro: ["Tu n'es jamais seul face à un problème en ligne. Tu peux en parler à tes parents, à un professeur, à un adulte de confiance, ou appeler gratuitement des services spécialisés.", "You are never alone facing an online problem. You can talk to your parents, a teacher, a trusted adult, or call specialised services for free."],
    help: true,
    sc: [
      { v: { k: "none" }, q: ["Qui peut t'aider face à un problème en ligne ?", "Who can help you with an online problem?"], o: [["Un adulte de confiance : parent, professeur, proche", "A trusted adult: parent, teacher, relative"], ["Personne, je dois me débrouiller seul", "Nobody, I must manage alone"]], ok: 0, why: ["Demander de l'aide est une force. Un adulte peut agir, bloquer, signaler et te rassurer.", "Asking for help is a strength. An adult can act, block, report and reassure you."] },
      { v: { k: "none" }, q: ["Que fais-tu si tu ne peux pas en parler à un proche ?", "What do you do if you cannot talk to someone close?"], o: [["J'appelle le 3018 pour le harcèlement et les violences numériques, c'est gratuit et confidentiel", "I call 3018 for bullying and digital violence, it is free and confidential"], ["Je ne fais rien", "I do nothing"]], ok: 0, why: ["Le 3018 est un numéro gratuit, anonyme et confidentiel. Le 119 est pour un enfant en danger.", "3018 is a free, anonymous and confidential number. 119 is for a child in danger."] },
      { v: { k: "none" }, q: ["Quel est ton meilleur réflexe face à un message qui te met mal à l'aise ?", "What is your best reflex facing a message that makes you uncomfortable?"], o: [["Ne pas répondre, garder une preuve et en parler", "Not reply, keep evidence and talk about it"], ["Tout supprimer pour que personne ne le voie", "Delete everything so nobody sees it"]], ok: 0, why: ["Garder une preuve permet de signaler et de te défendre. Et en parler, c'est déjà te protéger.", "Keeping evidence lets you report and defend yourself. And talking about it is already protecting yourself."] },
    ],
  },
];

const LOCKED: Bi[] = [
  ["Reconnaître tous les types d'arnaques", "Recognising every kind of scam"],
  ["Récupérer un compte piraté pas à pas", "Recovering a hacked account step by step"],
  ["Cyberharcèlement : preuves et signalements", "Cyberbullying: evidence and reports"],
  ["Protéger ses appareils : antivirus et mises à jour", "Protecting your devices: antivirus and updates"],
  ["Le plan d'urgence de la famille", "The family emergency plan"],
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
  FR: { kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Réagir face aux ", h1b: "cybermenaces", lead: "Cours express gratuit : apprends quoi faire en cas de message suspect, de piratage ou de cyberharcèlement.", free: "leçons gratuites", lesson: "LEÇON", of: "sur", freeTag: "GRATUITE", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", step: "Question", bad: "Pas tout à fait, réessaie !", next: "Question suivante →", nextL: "Leçon suivante →", done: "🎉 Leçon réussie !", end: "🏆 Bravo, tu as terminé le cours express ! Tu sais maintenant repérer un message suspect, réagir à un piratage, te protéger du cyberharcèlement et demander de l'aide.", other: "← Ateliers jeunes", help: "Numéros utiles (gratuits) : 3018 pour le harcèlement et les violences numériques, 119 si un enfant est en danger.", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (tous les types d'arnaques, récupérer un compte, preuves et signalements, plan d'urgence familial…) sera bientôt disponible en version payante, réservée aux parents. Le cours express reste gratuit.", soon: "BIENTÔT", page: "Page du site" },
  EN: { kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Reacting to ", h1b: "cyberthreats", lead: "Free express course: learn what to do about a suspicious message, a hack or cyberbullying.", free: "free lessons", lesson: "LESSON", of: "of", freeTag: "FREE", locked: "🔒 FULL COURSE · PAID · COMING SOON", step: "Question", bad: "Not quite, try again!", next: "Next question →", nextL: "Next lesson →", done: "🎉 Lesson complete!", end: "🏆 Well done, you finished the express course! You now know how to spot a suspicious message, react to a hack, protect yourself from cyberbullying and ask for help.", other: "← Youth workshops", help: "Useful numbers (free, France): 3018 for bullying and digital violence, 119 if a child is in danger.", moreT: "Want to go further?", more: "The full course (every kind of scam, recovering an account, evidence and reports, family emergency plan…) will soon be available as a paid version, for parents. The express course stays free.", soon: "SOON", page: "Website page" },
} as const;

const KEY = "hcd-cybermenaces";

function Url({ u }: { u: string }) {
  const parts = u.split(/(\[\[.*?\]\])/);
  return <>{parts.map((p, i) => (p.startsWith("[[") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}

export default function CoursCybermenacesPage() {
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

  useEffect(() => { document.title = lang === "FR" ? "Réagir face aux cybermenaces — cours express gratuit | HCD" : "Reacting to cyberthreats — free express course | HCD"; }, [lang]);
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
