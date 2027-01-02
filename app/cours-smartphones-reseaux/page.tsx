"use client";

// hcd-smartphones : cours express gratuit (5 leçons) sur les smartphones et les réseaux sociaux, suite payante annoncée
import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Bi = [string, string];
type Vis = { k: "url"; url: string; page: Bi } | { k: "msg"; from: Bi; text: Bi } | { k: "none" };
type Sc = { v: Vis; q: Bi; o: Bi[]; ok: number; why: Bi };
type Les = { t: Bi; intro: Bi; sc: Sc[]; help?: boolean };

const LES: Les[] = [
  {
    t: ["Les applis et leurs autorisations", "Apps and their permissions"],
    intro: ["Quand tu installes une appli, elle demande des autorisations : accéder à ton micro, ta caméra, tes contacts ou ta position. Pose-toi toujours la question : en a-t-elle vraiment besoin ?", "When you install an app, it asks for permissions: access to your microphone, camera, contacts or location. Always ask yourself: does it really need that?"],
    sc: [
      { v: { k: "none" }, q: ["Une appli lampe de poche demande l'accès à tes contacts et à ton micro. Que fais-tu ?", "A flashlight app asks for access to your contacts and microphone. What do you do?"], o: [["J'accepte, c'est obligatoire", "I accept, it is mandatory"], ["Je refuse et j'en parle à un adulte : une lampe n'en a pas besoin", "I refuse and tell an adult: a flashlight does not need that"]], ok: 1, why: ["Une autorisation qui n'a aucun rapport avec l'appli est un signal d'alerte.", "A permission unrelated to what the app does is a warning sign."] },
      { v: { k: "none" }, q: ["Où télécharger une appli en sécurité ?", "Where can you safely download an app?"], o: [["Sur la boutique officielle du téléphone, avec un adulte", "From the phone's official store, with an adult"], ["Sur n'importe quel site qui la propose gratuitement", "From any site that offers it for free"]], ok: 0, why: ["Les applis hors boutique officielle peuvent cacher des virus ou voler des données.", "Apps from outside the official store can hide viruses or steal data."] },
      { v: { k: "none" }, q: ["Un jeu demande ta position tout le temps. Quelle est la meilleure réponse ?", "A game asks for your location all the time. What is the best answer?"], o: [["Toujours, sans limite", "Always, without limit"], ["Jamais, ou seulement quand l'appli est ouverte et si c'est utile", "Never, or only while the app is open and if it is useful"]], ok: 1, why: ["Ta position dit où tu es et où tu vas. Un jeu n'en a presque jamais besoin.", "Your location says where you are and where you go. A game almost never needs it."] },
    ],
  },
  {
    t: ["Ce que je publie reste", "What I post stays"],
    intro: ["Sur Internet, une publication peut être copiée, enregistrée et partagée en quelques secondes. Même supprimée, elle peut continuer d'exister ailleurs.", "On the Internet, a post can be copied, saved and shared within seconds. Even deleted, it can keep existing elsewhere."],
    sc: [
      { v: { k: "none" }, q: ["Tu supprimes une photo après 1 minute. Est-elle vraiment effacée pour tout le monde ?", "You delete a picture after 1 minute. Is it really gone for everyone?"], o: [["Oui, plus personne ne peut l'avoir", "Yes, nobody can have it anymore"], ["Non, quelqu'un a pu en faire une capture d'écran", "No, someone may have taken a screenshot"]], ok: 1, why: ["Une capture d'écran prend une seconde. Ce qui est publié peut toujours être gardé.", "A screenshot takes one second. Whatever is posted can always be kept."] },
      { v: { k: "none" }, q: ["Avant de publier, quelle question te poser ?", "Before posting, which question should you ask yourself?"], o: [["Serais-je à l'aise si toute l'école et mes parents voyaient ça ?", "Would I be comfortable if the whole school and my parents saw this?"], ["Est-ce que ça va avoir beaucoup de likes ?", "Will this get lots of likes?"]], ok: 0, why: ["Si la réponse est non, ne publie pas. Tu ne peux pas contrôler qui verra ta publication plus tard.", "If the answer is no, do not post. You cannot control who will see your post later."] },
      { v: { k: "none" }, q: ["Tu veux publier une photo d'un copain. Que fais-tu ?", "You want to post a picture of a friend. What do you do?"], o: [["Je la publie, c'est drôle", "I post it, it is funny"], ["Je lui demande son accord d'abord", "I ask for his agreement first"]], ok: 1, why: ["Chacun a droit au respect de son image. On demande toujours l'accord de la personne avant de la publier.", "Everyone has the right to respect for their image. Always ask the person's agreement before posting."] },
    ],
  },
  {
    t: ["Profil public ou privé ?", "Public or private profile?"],
    intro: ["Un profil public peut être vu par n'importe qui. Un profil privé ne montre tes publications qu'aux personnes que tu as acceptées. Les réglages de confidentialité se font avec un adulte.", "A public profile can be seen by anyone. A private profile only shows your posts to people you accepted. Privacy settings are set up with an adult."],
    sc: [
      { v: { k: "none" }, q: ["Ton profil est public. Qui peut voir tes photos ?", "Your profile is public. Who can see your pictures?"], o: [["Seulement mes amis", "Only my friends"], ["N'importe qui", "Anyone"]], ok: 1, why: ["Public veut dire visible par tout le monde, y compris des inconnus.", "Public means visible to everyone, including strangers."] },
      { v: { k: "none" }, q: ["Quelqu'un que tu ne connais pas en vrai veut devenir ton ami. Que fais-tu ?", "Someone you do not know in real life wants to be your friend. What do you do?"], o: [["J'accepte : plus d'amis, c'est mieux", "I accept: more friends is better"], ["Je refuse : j'accepte seulement les personnes que je connais", "I refuse: I only accept people I know"]], ok: 1, why: ["Derrière un profil, on ne sait jamais qui se cache vraiment. Mieux vaut n'accepter que des personnes connues.", "Behind a profile you never know who is really there. It is better to accept only people you know."] },
      { v: { k: "none" }, q: ["Tu veux t'inscrire sur un réseau social. Que fais-tu d'abord ?", "You want to sign up on a social network. What do you do first?"], o: [["Je mens sur mon âge pour pouvoir m'inscrire", "I lie about my age to sign up"], ["Je demande à mes parents : beaucoup de réseaux ont un âge minimum", "I ask my parents: many networks have a minimum age"]], ok: 1, why: ["Beaucoup de réseaux fixent un âge minimum. En parler avec tes parents permet de choisir ce qui te convient et de bien régler ton compte.", "Many networks set a minimum age. Talking with your parents lets you choose what suits you and set up your account properly."] },
    ],
  },
  {
    t: ["Tes données ont de la valeur", "Your data has value"],
    intro: ["Quand une appli est gratuite, c'est souvent toi qui « paies » avec tes données : ce que tu aimes, où tu vas, ce que tu regardes. Moins tu en donnes, mieux tu te protèges.", "When an app is free, it is often you who “pays” with your data: what you like, where you go, what you watch. The less you give, the better you protect yourself."],
    sc: [
      { v: { k: "none" }, q: ["Une appli est gratuite. Comment peut-elle gagner de l'argent ?", "An app is free. How can it make money?"], o: [["Souvent avec de la publicité et les données des utilisateurs", "Often with advertising and users' data"], ["Elle ne gagne rien du tout", "It makes nothing at all"]], ok: 0, why: ["Les données servent à te montrer des publicités ciblées. C'est pour cela qu'il faut limiter ce qu'on partage.", "Data is used to show you targeted ads. That is why you should limit what you share."] },
      { v: { k: "none" }, q: ["Une photo prise avec ton téléphone peut contenir le lieu où elle a été prise. Que faire avant de la publier ?", "A photo taken with your phone can contain the place where it was taken. What do you do before posting it?"], o: [["Rien, ce n'est pas important", "Nothing, it is not important"], ["Vérifier avec un adulte les réglages de localisation", "Check the location settings with an adult"]], ok: 1, why: ["Une photo peut trahir où tu habites ou où tu vas. On règle la localisation avant de publier.", "A photo can reveal where you live or where you go. Set the location before posting."] },
      { v: { k: "none" }, q: ["Un quiz « Quel animal es-tu ? » demande ton nom complet, ta ville et ton école. Que fais-tu ?", "A “Which animal are you?” quiz asks for your full name, your town and your school. What do you do?"], o: [["Je réponds, ce n'est qu'un jeu", "I answer, it is only a game"], ["Je ne réponds pas : un quiz n'a pas besoin de ces informations", "I do not answer: a quiz does not need this information"]], ok: 1, why: ["Les faux quiz servent parfois à collecter des informations. Un jeu n'a pas besoin de ton école ni de ton adresse.", "Fake quizzes are sometimes used to collect information. A game does not need your school or address."] },
    ],
  },
  {
    t: ["Inconnus et messages", "Strangers and messages"],
    intro: ["Tu peux recevoir des messages de personnes que tu ne connais pas. Certaines veulent juste discuter, d'autres veulent te piéger. Tu n'as pas à répondre, et tu peux toujours en parler à un adulte.", "You may receive messages from people you do not know. Some just want to chat, others want to trap you. You do not have to answer, and you can always talk to an adult."],
    help: true,
    sc: [
      { v: { k: "msg", from: ["Inconnu (profil sans photo)", "Unknown (profile without photo)"], text: ["Tu as l'air sympa ! On continue à parler sur une autre appli, mais ne le dis à personne.", "You seem nice! Let's keep talking on another app, but do not tell anyone."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je continue, c'est notre secret", "I continue, it is our secret"], ["Je ne réponds pas et j'en parle à un adulte", "I do not answer and I tell an adult"]], ok: 1, why: ["Demander de garder un secret et de changer d'appli est un signal d'alerte. Une personne bien intentionnée n'a pas besoin de cacher la conversation à tes parents.", "Asking you to keep a secret and switch apps is a warning sign. A well-meaning person does not need to hide the conversation from your parents."] },
      { v: { k: "msg", from: ["Joueur inconnu", "Unknown player"], text: ["Envoie-moi une photo de toi et je te donne des objets rares.", "Send me a picture of yourself and I will give you rare items."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["J'envoie la photo pour avoir les objets", "I send the picture to get the items"], ["Je ne réponds pas et je préviens un adulte", "I do not answer and I tell an adult"]], ok: 1, why: ["On n'envoie jamais de photo de soi à quelqu'un qu'on ne connaît pas, même contre un cadeau.", "You never send a picture of yourself to someone you do not know, even in exchange for a gift."] },
      { v: { k: "none" }, q: ["Un message te met mal à l'aise. Que fais-tu ?", "A message makes you uncomfortable. What do you do?"], o: [["Je garde ça pour moi", "I keep it to myself"], ["Je le montre à un adulte de confiance : ce n'est pas ma faute", "I show it to a trusted adult: it is not my fault"]], ok: 1, why: ["Si quelque chose te met mal à l'aise, parles-en. Tu ne seras pas puni(e) : un adulte est là pour t'aider.", "If something makes you uncomfortable, talk about it. You will not be punished: an adult is there to help you."] },
    ],
  },
];

const LOCKED: Bi[] = [
  ["Régler la vie privée, appli par appli", "Setting privacy, app by app"],
  ["Temps d'écran et bien-être", "Screen time and well-being"],
  ["Photos, droit à l'image et vie privée", "Photos, image rights and privacy"],
  ["Influenceurs, publicités et fausses informations", "Influencers, ads and fake news"],
  ["Cyberharcèlement : que faire", "Cyberbullying: what to do"],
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
  FR: { kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Smartphones et ", h1b: "réseaux sociaux", lead: "Cours express gratuit : apprends en 5 minutes à utiliser ton téléphone et les réseaux sociaux en sécurité.", free: "leçons gratuites", lesson: "LEÇON", of: "sur", freeTag: "GRATUITE", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", step: "Question", bad: "Pas tout à fait, réessaie !", next: "Question suivante →", nextL: "Leçon suivante →", done: "🎉 Leçon réussie !", end: "🏆 Bravo, tu as terminé le cours express ! Tu sais maintenant vérifier les autorisations d'une appli, réfléchir avant de publier, protéger ton profil et réagir face à un inconnu.", other: "← Ateliers jeunes", help: "Numéros utiles (gratuits) : 3018 pour le harcèlement et les violences numériques, 119 si un enfant est en danger.", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (réglages appli par appli, temps d'écran, droit à l'image, fausses informations…) sera bientôt disponible en version payante, réservée aux parents. Le cours express reste gratuit.", soon: "BIENTÔT", page: "Page du site" },
  EN: { kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Smartphones and ", h1b: "social media", lead: "Free express course: learn in 5 minutes to use your phone and social media safely.", free: "free lessons", lesson: "LESSON", of: "of", freeTag: "FREE", locked: "🔒 FULL COURSE · PAID · COMING SOON", step: "Question", bad: "Not quite, try again!", next: "Next question →", nextL: "Next lesson →", done: "🎉 Lesson complete!", end: "🏆 Well done, you finished the express course! You can now check an app's permissions, think before posting, protect your profile and react to a stranger.", other: "← Youth workshops", help: "Useful numbers (free, France): 3018 for bullying and digital violence, 119 if a child is in danger.", moreT: "Want to go further?", more: "The full course (app-by-app settings, screen time, image rights, fake news…) will soon be available as a paid version, for parents. The express course stays free.", soon: "SOON", page: "Website page" },
} as const;

const KEY = "hcd-smartphones";

function Url({ u }: { u: string }) {
  const parts = u.split(/(\[\[.*?\]\])/);
  return <>{parts.map((p, i) => (p.startsWith("[[") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}

export default function CoursSmartphonesPage() {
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

  useEffect(() => { document.title = lang === "FR" ? "Smartphones et réseaux sociaux — cours express gratuit | HCD" : "Smartphones and social media — free express course | HCD"; }, [lang]);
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
