"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

// Python execute dans le navigateur grace a Pyodide (charge seulement au clic).
const PYO_BASE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";

const PY = `import random

MOTS = {
    1: ["PORTE", "CLE", "CODE", "MAIL", "ROBOT"],
    2: ["SECRET", "PIRATE", "RESEAU", "SERVEUR", "CLAVIER"],
    3: ["MOTDEPASSE", "CHIFFREMENT", "ANTIVIRUS", "NAVIGATEUR", "PROTEGER"],
}
DECALAGES = {1: (1, 3), 2: (4, 9), 3: (10, 25)}

def coder(mot, decalage):
    resultat = ""
    for lettre in mot:
        position = (ord(lettre) - 65 + decalage) % 26
        resultat += chr(position + 65)
    return resultat

def nouvelle_mission(niveau):
    mot = random.choice(MOTS[niveau])
    petit, grand = DECALAGES[niveau]
    decalage = random.randint(petit, grand)
    return [coder(mot, decalage), decalage, mot]

def verifier(reponse, mot):
    return reponse.strip().upper() == mot
`;

type PyFn = (...a: unknown[]) => unknown;
type PyodideT = { runPython: (c: string) => unknown; globals: { get: (n: string) => PyFn } };
declare global { interface Window { loadPyodide?: (o: { indexURL: string }) => Promise<PyodideT>; } }

const CSS = `
.jg-k{color:#22d3ee!important}
.jg-two{display:grid;grid-template-columns:1.05fr .95fr;gap:18px;margin:8px 0 30px}
.jg-card{padding:18px!important}
.jg-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.jg-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:5px 12px;font-size:.78rem;color:#22d3ee;font-weight:700;background:transparent}
.jg-pill.a{border-color:#f59e0b;color:#fbbf24}
.jg-dots{display:flex;gap:6px}.jg-dots i{width:22px;height:6px;border-radius:9px;background:var(--line)}.jg-dots i.on{background:#22d3ee}
.jg-scr{border:1px solid var(--line);border-radius:14px;padding:16px;background:rgba(4,11,22,.55);font-family:Consolas,Menlo,monospace;text-align:center}
.jg-sub{color:var(--mut);font-size:.82rem;font-family:inherit}
.jg-sub b{color:#22d3ee}
.jg-msg{font-size:clamp(1.5rem,5vw,2.1rem);letter-spacing:.3em;color:#34d399;margin:10px 0 6px;font-weight:700;word-break:break-all}
.jg-rule{margin:10px auto 0;overflow-x:auto;font-size:.68rem;line-height:1.5;color:var(--mut);white-space:pre;text-align:left;display:inline-block;max-width:100%}
.jg-rule b{color:#22d3ee;font-weight:700}
.jg-hint{margin-top:12px;border:1px dashed rgba(251,191,36,.5);border-radius:12px;padding:9px 12px;font-size:.84rem;color:#fbbf24;font-family:inherit;text-align:left}
.jg-row{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
.jg-in{flex:1;min-width:140px;border:1px solid #22d3ee;border-radius:999px;padding:11px 18px;font-size:1.05rem;letter-spacing:.2em;color:var(--fg);background:var(--card);font-family:Consolas,Menlo,monospace;text-transform:uppercase}
.jg-btn{border:1px solid #22d3ee;border-radius:999px;padding:11px 22px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.92rem}
.jg-btn:hover{box-shadow:0 0 14px rgba(34,211,238,.35)}.jg-btn:disabled{opacity:.6;cursor:wait}
.jg-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.jg-fb{margin-top:10px;border-radius:999px;padding:8px 16px;font-size:.85rem;display:inline-block}
.jg-ok{border:1px solid #34d399;color:#34d399}.jg-no{border:1px solid #f87171;color:#f87171}
.jg-code{margin:0;font-family:Consolas,Menlo,monospace;font-size:.76rem;line-height:1.65;color:var(--fg);white-space:pre;overflow-x:auto;background:rgba(4,11,22,.55);border:1px solid var(--line);border-radius:14px;padding:14px}
.jg-code .c{color:#64748b}.jg-code .s{color:#fbbf24}.jg-code .k{color:#7dd3fc}.jg-code .f{color:#a5b4fc}.jg-code .n{color:#34d399}
.jg-code .hl{display:inline-block;width:calc(100% + 28px);margin:0 -14px;padding:0 14px;background:rgba(34,211,238,.16);border-left:3px solid #22d3ee;box-sizing:border-box}
.jg-exp{margin-top:12px;font-size:.86rem;color:var(--mut);line-height:1.55}
.jg-exp li{margin:5px 0}.jg-exp b{color:var(--fg)}
.jg-foot{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.jg-intro{text-align:center;padding:18px 8px}
.jg-intro p{color:var(--mut);font-size:.9rem;line-height:1.55;margin:0 0 14px}
.jg-paid{margin:0 0 30px;border:1px dashed #f59e0b;border-radius:16px;padding:14px 18px;display:flex;gap:14px;align-items:center;background:rgba(245,158,11,.06)}
.jg-paid p{margin:2px 0 0;color:var(--mut);font-size:.86rem;line-height:1.5}.jg-paid b{color:#fbbf24}.jg-paid .ic{font-size:1.8rem}
@media(max-width:820px){.jg-paid{flex-direction:column;align-items:flex-start}}
@keyframes jg-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.jg-card{animation:jg-in .5s ease both}
@media(max-width:820px){.jg-two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.jg-card{animation:none}}
`;

const TX = {
  FR: {
    kicker: "ATELIERS JEUNES · 9-15 ANS", moreT: "Envie d'aller plus loin ?", more: "Le cours complet de Python (modules, fichiers, classes, créer tes propres jeux…) sera bientôt disponible en version payante, réservée aux parents. Le jeu reste gratuit.", soon: "BIENTÔT",
    h1a: "Mission Cyber : ", h1b: "le message secret",
    lead: "Un jeu écrit en Python qui tourne dans ton navigateur. Déchiffre les messages, puis découvre le code derrière le jeu.",
    level: "NIVEAU", pts: "points", start: "▶ Lancer la mission", loading: "Chargement de Python…",
    intro: "Un agent t'envoie des messages codés : chaque lettre a été décalée dans l'alphabet. À toi de retrouver le mot de passe ! Le premier lancement charge Python (environ 10 Mo).",
    msg: "Un agent a envoyé ce message codé :", shift: "Chaque lettre a été décalée de", places: "place(s) dans l'alphabet.", hidden: "Le décalage est secret… utilise un indice !",
    hint: "💡 Indice", hintShift: "Le décalage est de", hintFirst: "La première lettre du mot est", back: "Pour décoder, recule dans l'alphabet.",
    check: "Valider", ph: "Ton mot de passe", good: "✓ Bravo ! Le mot de passe est", bad: "Pas encore… essaie encore !", next: "Mission suivante →",
    winT: "Mission accomplie, agent secret !", winP: "Tu as déchiffré tous les messages. Tu viens de comprendre le code de César, un chiffrement vieux de plus de 2000 ans.", again: "↻ Rejouer",
    codeT: "🐍 LE CODE PYTHON DU JEU", ro: "Lecture seule", explain: "📖 Expliquer ce code", hide: "Masquer l'explication",
    e1: ["ord(lettre)", "donne le numéro d'une lettre (A = 65)."], e2: ["+ decalage", "pousse la lettre plus loin dans l'alphabet."], e3: ["% 26", "revient à A après Z : l'alphabet tourne en rond."], e4: ["chr(...)", "redonne la lettre à partir du numéro."],
    err: "Impossible de charger Python. Vérifie ta connexion internet et réessaie.", row1: "Alphabet", row2: "Code",
  },
  EN: {
    kicker: "YOUTH WORKSHOPS · AGES 9-15", moreT: "Want to go further?", more: "The full Python course (modules, files, classes, making your own games…) will soon be available as a paid version, for parents. The game stays free.", soon: "SOON",
    h1a: "Cyber Mission: ", h1b: "the secret message",
    lead: "A game written in Python that runs in your browser. Decode the messages, then discover the code behind the game.",
    level: "LEVEL", pts: "points", start: "▶ Start the mission", loading: "Loading Python…",
    intro: "An agent sends you coded messages: every letter was shifted in the alphabet. Find the password! The first launch loads Python (about 10 MB).",
    msg: "An agent sent this coded message:", shift: "Every letter was shifted by", places: "place(s) in the alphabet.", hidden: "The shift is secret… use a hint!",
    hint: "💡 Hint", hintShift: "The shift is", hintFirst: "The first letter of the word is", back: "To decode, go back in the alphabet.",
    check: "Check", ph: "Your password", good: "✓ Well done! The password is", bad: "Not yet… try again!", next: "Next mission →",
    winT: "Mission complete, secret agent!", winP: "You decoded every message. You just understood the Caesar cipher, an encryption over 2000 years old.", again: "↻ Play again",
    codeT: "🐍 THE GAME'S PYTHON CODE", ro: "Read only", explain: "📖 Explain this code", hide: "Hide the explanation",
    e1: ["ord(lettre)", "gives the number of a letter (A = 65)."], e2: ["+ decalage", "pushes the letter further along the alphabet."], e3: ["% 26", "goes back to A after Z: the alphabet loops."], e4: ["chr(...)", "turns the number back into a letter."],
    err: "Could not load Python. Check your internet connection and try again.", row1: "Alphabet", row2: "Code",
  },
} as const;

const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PER_LEVEL = 3;

function colorize(src: string): string {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.split("\n").map((ln) => {
    const hl = ln.includes("ord(");
    let h = ln
      .replace(/(#.*)$/, '<span class="c">$1</span>')
      .replace(/("[^"]*")/g, '<span class="s">$1</span>')
      .replace(/\b(def|for|in|return|import)\b/g, '<span class="k">$1</span>')
      .replace(/\b(ord|chr|random|strip|upper|choice|randint)\b/g, '<span class="f">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="n">$1</span>');
    if (hl) h = '<span class="hl">' + h + "</span>";
    return h;
  }).join("\n");
}
const CODE_HTML = colorize(PY);

type Mission = { code: string; shift: number; word: string };
type Phase = "intro" | "loading" | "play" | "win" | "error";

export default function JeuPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TX[lang as Lang];
  const [phase, setPhase] = useState<Phase>("intro");
  const [level, setLevel] = useState(1);
  const [done, setDone] = useState(0);
  const [score, setScore] = useState(0);
  const [mission, setMission] = useState<Mission | null>(null);
  const [hints, setHints] = useState(0);
  const [answer, setAnswer] = useState("");
  const [fb, setFb] = useState<"" | "ok" | "no">("");
  const [explain, setExplain] = useState(false);
  const py = useRef<{ nouvelle: PyFn; verifier: PyFn } | null>(null);
  const used = useRef<string[]>([]);

  useEffect(() => { document.title = lang === "FR" ? "Mission Cyber — jeu Python | HCD" : "Cyber Mission — Python game | HCD"; }, [lang]);

  function newMission(lv: number) {
    if (!py.current) return;
    let m: Mission | null = null;
    for (let i = 0; i < 12; i++) {
      const r = py.current.nouvelle(lv) as { toJs: () => [string, number, string]; destroy: () => void };
      const [code, shift, word] = r.toJs();
      r.destroy();
      m = { code, shift, word };
      if (!used.current.includes(word)) break;
    }
    if (m) { used.current.push(m.word); setMission(m); }
    setHints(0); setAnswer(""); setFb("");
  }

  async function start() {
    setPhase("loading");
    try {
      if (!window.loadPyodide) {
        await new Promise<void>((ok, ko) => {
          const s = document.createElement("script");
          s.src = PYO_BASE + "pyodide.js"; s.async = true;
          s.onload = () => ok(); s.onerror = () => ko(new Error("load"));
          document.head.appendChild(s);
        });
      }
      const p = await window.loadPyodide!({ indexURL: PYO_BASE });
      p.runPython(PY);
      py.current = { nouvelle: p.globals.get("nouvelle_mission"), verifier: p.globals.get("verifier") };
      used.current = [];
      setLevel(1); setDone(0); setScore(0);
      setPhase("play");
      newMission(1);
    } catch {
      setPhase("error");
    }
  }

  function check() {
    if (!mission || !py.current || fb === "ok") return;
    const good = py.current.verifier(answer, mission.word) === true;
    if (good) {
      const gain = Math.max(5, 20 * level - 10 * hints);
      setScore((s) => s + gain);
      setFb("ok");
    } else setFb("no");
  }

  function next() {
    const d = done + 1;
    if (d >= PER_LEVEL) {
      if (level >= 3) { setPhase("win"); return; }
      setLevel(level + 1); setDone(0); newMission(level + 1);
    } else { setDone(d); newMission(level); }
  }

  function again() { used.current = []; setLevel(1); setDone(0); setScore(0); setPhase("play"); newMission(1); }

  const shiftVisible = !!mission && (level < 3 || hints >= 1);
  const firstVisible = !!mission && hints >= (level < 3 ? 1 : 2);
  const maxHints = level < 3 ? 1 : 2;
  const shifted = mission ? ALPHA.slice(mission.shift) + ALPHA.slice(0, mission.shift) : "";
  const spaced = (s: string) => s.split("").join(" ");

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick jg-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
          <p><a className="jg-btn" href="/jeu/morpion" style={{ display: "inline-block", textDecoration: "none" }}>{lang === "FR" ? "❌ Autre jeu : Morpion contre l IA" : "❌ Other game: Tic-Tac-Toe vs AI"}</a></p>
          <p><a className="jg-btn" href="/jeu/memory" style={{ display: "inline-block", textDecoration: "none" }}>{lang === "FR" ? "🧠 Autre jeu : Memory Cyber" : "🧠 Other game: Cyber Memory"}</a></p>
          <p><a className="jg-btn" href="/jeu/pendu" style={{ display: "inline-block", textDecoration: "none" }}>{lang === "FR" ? "🛡️ Autre jeu : Le Pendu Cyber" : "🛡️ Other game: Cyber Hangman"}</a></p>
          <p><a className="jg-btn" href="/jeu/space" style={{ display: "inline-block", textDecoration: "none" }}>{lang === "FR" ? "🚀 Autre jeu : Space Defender" : "🚀 Other game: Space Defender"}</a></p>
          <p><a className="jg-btn" href="/jeu/worm" style={{ display: "inline-block", textDecoration: "none" }}>{lang === "FR" ? "🐛 Autre jeu : Data Worm" : "🐛 Other game: Data Worm"}</a></p>
        </section>
        <div className="jg-two">
          <div className="st-card jg-card">
            {(phase === "intro" || phase === "loading" || phase === "error") && (
              <div className="jg-intro">
                <p>{t.intro}</p>
                <button type="button" className="jg-btn go" disabled={phase === "loading"} onClick={start}>
                  {phase === "loading" ? t.loading : t.start}
                </button>
                {phase === "error" && <p style={{ color: "#f87171", marginTop: 12 }}>{t.err}</p>}
              </div>
            )}
            {phase === "play" && mission && (
              <>
                <div className="jg-top">
                  <span className="jg-pill">{t.level} {level} / 3</span>
                  <div className="jg-dots" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i < done + (fb === "ok" ? 1 : 0) ? "on" : ""} />)}</div>
                  <span className="jg-pill a">★ {score} {t.pts}</span>
                </div>
                <div className="jg-scr">
                  <div className="jg-sub">{t.msg}</div>
                  <div className="jg-msg" aria-label={mission.code}>{mission.code}</div>
                  <div className="jg-sub">
                    {shiftVisible ? <>{t.shift} <b>{mission.shift}</b> {t.places}</> : t.hidden}
                  </div>
                  {shiftVisible && (
                    <pre className="jg-rule">{t.row1}  {spaced(ALPHA)}{"\n"}{t.row2.padEnd(t.row1.length)}  <b>{spaced(shifted)}</b></pre>
                  )}
                  {shiftVisible && <div className="jg-hint">{t.back}</div>}
                  {firstVisible && <div className="jg-hint">{t.hintFirst} <b>{mission.word[0]}</b></div>}
                </div>
                <div className="jg-row">
                  <input className="jg-in" value={answer} maxLength={mission.word.length} placeholder={t.ph} aria-label={t.ph}
                    autoComplete="off" autoCapitalize="characters" spellCheck={false} disabled={fb === "ok"}
                    onChange={(e) => { setAnswer(e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase()); setFb(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") check(); }} />
                  {fb !== "ok" && <button type="button" className="jg-btn go" onClick={check}>{t.check}</button>}
                </div>
                <div className="jg-foot">
                  {fb !== "ok" && hints < maxHints && <button type="button" className="jg-btn" onClick={() => setHints(hints + 1)}>{t.hint}</button>}
                  {fb === "ok" && <button type="button" className="jg-btn go" onClick={next}>{t.next}</button>}
                </div>
                {fb === "ok" && <div className="jg-fb jg-ok">{t.good} « {mission.word} »</div>}
                {fb === "no" && <div className="jg-fb jg-no">{t.bad}</div>}
              </>
            )}
            {phase === "win" && (
              <div className="jg-intro">
                <div className="jg-msg" style={{ letterSpacing: ".1em" }}>🏆</div>
                <h2 style={{ margin: "4px 0 10px" }}>{t.winT}</h2>
                <p>{t.winP}</p>
                <p><span className="jg-pill a">★ {score} {t.pts}</span></p>
                <button type="button" className="jg-btn go" onClick={again}>{t.again}</button>
              </div>
            )}
          </div>
          <div className="st-card jg-card">
            <div className="jg-top"><span className="jg-pill">{t.codeT}</span><span className="jg-pill">{t.ro}</span></div>
            <pre className="jg-code" aria-label="Python" dangerouslySetInnerHTML={{ __html: CODE_HTML }} />
            <div className="jg-foot">
              <button type="button" className="jg-btn" onClick={() => setExplain(!explain)}>{explain ? t.hide : t.explain}</button>
            </div>
            {explain && (
              <ul className="jg-exp">
                {[t.e1, t.e2, t.e3, t.e4].map((e) => <li key={e[0]}><b>{e[0]}</b> {e[1]}</li>)}
              </ul>
            )}
          </div>
        </div>
        <div className="jg-paid"><span className="ic">🔒</span><div><b>{t.moreT}</b><p>{t.more}</p></div><span className="jg-pill a">{t.soon}</span></div>
      </main>
    </SiteShell>
  );
}
