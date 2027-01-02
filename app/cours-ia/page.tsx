"use client";

// hcd-ia : cours express gratuit (5 leçons) sur l'intelligence artificielle, suite payante annoncée
import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Bi = [string, string];
type Vis = { k: "url"; url: string; page: Bi } | { k: "msg"; from: Bi; text: Bi } | { k: "none" };
type Sc = { v: Vis; q: Bi; o: Bi[]; ok: number; why: Bi };
type Les = { t: Bi; intro: Bi; sc: Sc[]; help?: boolean };

const LES: Les[] = [
  {
    t: ["C'est quoi une IA ?", "What is an AI?"],
    intro: ["Une intelligence artificielle (IA) est un programme qui a appris à partir d'énormes quantités d'exemples : textes, images, sons. Elle peut écrire, traduire ou reconnaître des images, mais elle ne pense pas ni ne ressent comme un humain.", "An artificial intelligence (AI) is a program that learned from huge amounts of examples: texts, images, sounds. It can write, translate or recognise pictures, but it does not think or feel like a human."],
    sc: [
      { v: { k: "none" }, q: ["Comment une IA apprend-elle ?", "How does an AI learn?"], o: [["Elle étudie énormément d'exemples et repère des régularités", "It studies huge numbers of examples and spots patterns"], ["Elle pense et ressent comme un humain", "It thinks and feels like a human"]], ok: 0, why: ["Une IA repère des ressemblances dans des millions d'exemples. Elle n'a ni émotions ni vie comme nous.", "An AI spots similarities across millions of examples. It has no emotions or life as we do."] },
      { v: { k: "none" }, q: ["Un assistant IA discute avec toi. Est-ce une personne ?", "An AI assistant chats with you. Is it a person?"], o: [["Oui, il a des amis et des sentiments", "Yes, it has friends and feelings"], ["Non, c'est un programme qui imite une conversation", "No, it is a program that imitates a conversation"]], ok: 1, why: ["Il peut paraître très humain, mais c'est un programme. Il ne te connaît pas et ne ressent rien.", "It can seem very human, but it is a program. It does not know you and feels nothing."] },
      { v: { k: "none" }, q: ["Que peut faire une IA ?", "What can an AI do?"], o: [["Reconnaître des images, traduire et écrire du texte", "Recognise pictures, translate and write text"], ["Comprendre exactement ce que tu ressens", "Understand exactly what you feel"]], ok: 0, why: ["Les IA sont utiles pour certaines tâches précises, mais elles ne remplacent ni les amis ni les adultes de confiance.", "AIs are useful for some precise tasks, but they do not replace friends or trusted adults."] },
    ],
  },
  {
    t: ["Une IA peut se tromper", "An AI can be wrong"],
    intro: ["Une IA écrit souvent avec beaucoup d'assurance, même quand elle se trompe. Elle peut inventer des faits, des dates ou des sources qui n'existent pas. Il faut toujours vérifier.", "An AI often writes with great confidence, even when it is wrong. It can invent facts, dates or sources that do not exist. Always check."],
    sc: [
      { v: { k: "msg", from: ["Assistant IA", "AI assistant"], text: ["Le mont Blanc se trouve en Espagne et mesure 1 200 m. J'en suis sûr à 100 % !", "Mont Blanc is in Spain and is 1,200 m high. I am 100% sure!"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je le crois : il est sûr de lui", "I believe it: it sounds sure"], ["Je vérifie ailleurs : une IA peut se tromper même avec assurance", "I check elsewhere: an AI can be wrong even when confident"]], ok: 1, why: ["Le mont Blanc est à la frontière entre la France et l'Italie. Le ton sûr d'une IA ne prouve rien.", "Mont Blanc is on the border between France and Italy. An AI's confident tone proves nothing."] },
      { v: { k: "none" }, q: ["Pourquoi une IA peut-elle donner une fausse réponse ?", "Why can an AI give a wrong answer?"], o: [["Elle écrit ce qui semble probable, pas forcément ce qui est vrai", "It writes what seems likely, not necessarily what is true"], ["Elle veut te mentir", "It wants to lie to you"]], ok: 0, why: ["Elle ne ment pas exprès : elle complète des phrases avec ce qui est probable. Parfois, c'est faux.", "It does not lie on purpose: it completes sentences with what is likely. Sometimes that is wrong."] },
      { v: { k: "none" }, q: ["Pour un devoir, une IA te donne une date. Que fais-tu ?", "For homework, an AI gives you a date. What do you do?"], o: [["Je la recopie directement", "I copy it straight away"], ["Je la vérifie dans mon manuel ou sur un site fiable", "I check it in my textbook or on a reliable site"]], ok: 1, why: ["Une information importante se vérifie toujours avec une source fiable.", "Important information is always checked with a reliable source."] },
    ],
  },
  {
    t: ["Vérifier une information", "Checking information"],
    intro: ["Pour savoir si une information est vraie, pose-toi trois questions : qui l'a écrite, quand, et avec quelles sources ? Puis compare avec une autre source sérieuse.", "To know if information is true, ask three questions: who wrote it, when, and with which sources? Then compare with another serious source."],
    sc: [
      { v: { k: "none" }, q: ["Quelle source est la plus fiable pour une information scientifique ?", "Which source is the most reliable for scientific information?"], o: [["Une encyclopédie ou le site d'un organisme officiel", "An encyclopedia or an official organisation's site"], ["Une vidéo anonyme sans aucune source", "An anonymous video with no source"]], ok: 0, why: ["Une source fiable dit qui l'a écrite et cite d'où viennent ses informations.", "A reliable source says who wrote it and cites where its information comes from."] },
      { v: { k: "none" }, q: ["Tu vois une info surprenante. Combien de sources pour la vérifier ?", "You see a surprising piece of information. How many sources to check it?"], o: [["Une seule suffit si elle a beaucoup de likes", "One is enough if it has many likes"], ["Au moins deux sources différentes et sérieuses", "At least two different, serious sources"]], ok: 1, why: ["Les likes ne prouvent pas que c'est vrai. Deux sources sérieuses qui disent la même chose, c'est beaucoup plus sûr.", "Likes do not prove it is true. Two serious sources saying the same thing is much safer."] },
      { v: { k: "none" }, q: ["Que regarder d'abord dans un article ?", "What should you look at first in an article?"], o: [["Qui l'a écrit, quand, et s'il cite ses sources", "Who wrote it, when, and whether it cites its sources"], ["Le nombre de partages", "The number of shares"]], ok: 0, why: ["L'auteur, la date et les sources montrent le sérieux d'un article. Le nombre de partages, non.", "The author, date and sources show how serious an article is. The number of shares does not."] },
    ],
  },
  {
    t: ["Fausses images et fausses voix", "Fake images and fake voices"],
    intro: ["Aujourd'hui, une IA peut créer des images, des vidéos et même des voix très réalistes qui sont fausses. Avant de croire ou de partager, prends le temps de vérifier.", "Today an AI can create very realistic images, videos and even voices that are fake. Before believing or sharing, take the time to check."],
    sc: [
      { v: { k: "msg", from: ["Vidéo partagée", "Shared video"], text: ["🔥 Une personnalité dit quelque chose d'incroyable ! Partage vite !", "🔥 A public figure says something incredible! Share fast!"] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je partage vite", "I share fast"], ["Je ne partage pas avant d'avoir vérifié : la vidéo ou la voix peuvent être truquées", "I do not share before checking: the video or voice can be faked"]], ok: 1, why: ["Partager une fausse vidéo aide à tromper d'autres personnes. Vérifie d'abord auprès de sources sérieuses.", "Sharing a fake video helps trick other people. Check with serious sources first."] },
      { v: { k: "none" }, q: ["Quel indice peut montrer qu'une image a été créée par une IA ?", "Which clue can show an image was made by an AI?"], o: [["Des détails étranges : mains, lettres déformées, ombres bizarres", "Strange details: hands, warped letters, odd shadows"], ["Elle est en couleurs", "It is in colour"]], ok: 0, why: ["Ces défauts peuvent aider, mais ils ne sont pas toujours visibles : en cas de doute, cherche la source de l'image.", "These flaws can help, but they are not always visible: when in doubt, look for the source of the image."] },
      { v: { k: "msg", from: ["Appel avec la voix de ton père", "Call with your father's voice"], text: ["C'est moi, j'ai un problème urgent. Envoie-moi vite de l'argent, ne dis rien à maman.", "It is me, I have an urgent problem. Send me money quickly, do not tell mom."] }, q: ["Que fais-tu ?", "What do you do?"], o: [["Je fais ce qu'il demande, c'est sa voix", "I do what he asks, it is his voice"], ["Je raccroche et je rappelle mon père ou ma mère au numéro que je connais", "I hang up and call my father or mother back on the number I know"]], ok: 1, why: ["Une voix peut être imitée par une IA. Urgence + secret + argent : rappelle la personne au numéro habituel.", "A voice can be imitated by an AI. Urgency + secret + money: call the person back on the usual number."] },
    ],
  },
  {
    t: ["Bien utiliser l'IA", "Using AI wisely"],
    intro: ["L'IA peut t'aider à comprendre, mais elle ne doit pas faire ton travail à ta place ni recevoir tes informations privées. Tu restes le pilote.", "AI can help you understand, but it must not do your work for you nor receive your private information. You stay the pilot."],
    sc: [
      { v: { k: "none" }, q: ["Pour tes devoirs, que peux-tu faire avec une IA ?", "For your homework, what can you do with an AI?"], o: [["Lui faire écrire tout le devoir et le rendre", "Have it write the whole homework and hand it in"], ["L'utiliser pour mieux comprendre, puis faire mon travail moi-même", "Use it to understand better, then do my own work"]], ok: 1, why: ["Rendre un devoir écrit par une IA, c'est tricher, et tu n'apprends rien. Pour comprendre, elle peut t'aider, si ton professeur est d'accord.", "Handing in homework written by an AI is cheating, and you learn nothing. To understand, it can help, if your teacher agrees."] },
      { v: { k: "none" }, q: ["Une IA te demande ton nom, ton école et une photo pour « mieux t'aider ». Que fais-tu ?", "An AI asks for your name, your school and a photo to “help you better”. What do you do?"], o: [["Je donne tout", "I give everything"], ["Je ne donne aucune information personnelle", "I give no personal information"]], ok: 1, why: ["Ce que tu écris à une IA peut être enregistré. On ne lui donne jamais d'informations privées.", "What you write to an AI may be recorded. Never give it private information."] },
      { v: { k: "none" }, q: ["Une réponse d'IA te semble douteuse ou te choque. Que fais-tu ?", "An AI answer seems doubtful or shocks you. What do you do?"], o: [["J'en parle à un adulte et je vérifie", "I tell an adult and I check"], ["Je garde ça pour moi", "I keep it to myself"]], ok: 0, why: ["Parler avec un adulte aide à faire la part des choses, et ce n'est jamais ta faute.", "Talking with an adult helps you make sense of it, and it is never your fault."] },
    ],
  },
];

const LOCKED: Bi[] = [
  ["Bien poser ses questions à une IA", "Asking an AI good questions"],
  ["IA et devoirs : les règles du jeu", "AI and homework: the rules"],
  ["Deepfakes : comment les repérer", "Deepfakes: how to spot them"],
  ["Vie privée et assistants IA", "Privacy and AI assistants"],
  ["Créer avec l'IA : images, musique, histoires", "Creating with AI: images, music, stories"],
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
  FR: { kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Intelligence ", h1b: "artificielle", lead: "Cours express gratuit : comprends ce qu'est une IA, ses limites, et apprends à vérifier les informations.", free: "leçons gratuites", lesson: "LEÇON", of: "sur", freeTag: "GRATUITE", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", step: "Question", bad: "Pas tout à fait, réessaie !", next: "Question suivante →", nextL: "Leçon suivante →", done: "🎉 Leçon réussie !", end: "🏆 Bravo, tu as terminé le cours express ! Tu sais maintenant ce qu'est une IA, pourquoi elle peut se tromper, comment vérifier une information et comment l'utiliser intelligemment.", other: "← Ateliers jeunes", help: "Numéros utiles (gratuits) : 3018 pour le harcèlement et les violences numériques, 119 si un enfant est en danger.", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (bien poser ses questions, IA et devoirs, deepfakes, créer avec l'IA…) sera bientôt disponible en version payante, réservée aux parents. Le cours express reste gratuit.", soon: "BIENTÔT", page: "Page du site" },
  EN: { kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Artificial ", h1b: "intelligence", lead: "Free express course: understand what an AI is, its limits, and learn to check information.", free: "free lessons", lesson: "LESSON", of: "of", freeTag: "FREE", locked: "🔒 FULL COURSE · PAID · COMING SOON", step: "Question", bad: "Not quite, try again!", next: "Next question →", nextL: "Next lesson →", done: "🎉 Lesson complete!", end: "🏆 Well done, you finished the express course! You now know what an AI is, why it can be wrong, how to check information and how to use it wisely.", other: "← Youth workshops", help: "Useful numbers (free, France): 3018 for bullying and digital violence, 119 if a child is in danger.", moreT: "Want to go further?", more: "The full course (asking good questions, AI and homework, deepfakes, creating with AI…) will soon be available as a paid version, for parents. The express course stays free.", soon: "SOON", page: "Website page" },
} as const;

const KEY = "hcd-ia";

function Url({ u }: { u: string }) {
  const parts = u.split(/(\[\[.*?\]\])/);
  return <>{parts.map((p, i) => (p.startsWith("[[") ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>))}</>;
}

export default function CoursIaPage() {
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

  useEffect(() => { document.title = lang === "FR" ? "Intelligence artificielle — cours express gratuit | HCD" : "Artificial intelligence — free express course | HCD"; }, [lang]);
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
