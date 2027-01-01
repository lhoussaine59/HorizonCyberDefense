"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../../_site/chrome";

// Python execute dans le navigateur grace a Pyodide (charge seulement au clic).
const PYO_BASE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";

const PY = `import random

LIGNES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]
partie = {}
memoire = {}

def gagnant(p):
    for a, b, c in LIGNES:
        if p[a] and p[a] == p[b] == p[c]:
            return p[a]
    return 0

def libres(p):
    return [i for i in range(9) if p[i] == 0]

def minimax(p, joueur):
    cle = (tuple(p), joueur)
    if cle in memoire:
        return memoire[cle]
    g = gagnant(p)
    if g == 2:
        return 1
    if g == 1:
        return -1
    if not libres(p):
        return 0
    scores = []
    for i in libres(p):
        p[i] = joueur
        scores.append(minimax(p, 3 - joueur))
        p[i] = 0
    memoire[cle] = max(scores) if joueur == 2 else min(scores)
    return memoire[cle]

def coup_gagnant(p, joueur):
    for i in libres(p):
        p[i] = joueur
        ok = gagnant(p) == joueur
        p[i] = 0
        if ok:
            return i
    return None

HASARD = [1.0, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.25, 0.2, 0.15, 0.1, 0.06, 0.03, 0.0]

def choisir_coup(p, niveau):
    if random.random() < HASARD[niveau - 1]:
        return random.choice(libres(p))
    if niveau <= 7:
        for joueur in (2, 1):
            c = coup_gagnant(p, joueur)
            if c is not None:
                return c
        return random.choice(libres(p))
    scores = {}
    for i in libres(p):
        p[i] = 2
        scores[i] = minimax(p, 1)
        p[i] = 0
    meilleur = max(scores.values())
    return random.choice([i for i in scores if scores[i] == meilleur])

def nouvelle_partie(niveau, ordi_commence):
    partie.update(plateau=[0] * 9, niveau=niveau, tour=1)
    if ordi_commence:
        partie["plateau"][random.choice([0, 2, 4, 6, 8])] = 2
    return etat()

def jouer(i):
    p = partie["plateau"]
    if p[i] == 0 and statut() == 0 and partie["tour"] == 1:
        p[i] = 1
        partie["tour"] = 2
    return etat()

def ordi():
    p = partie["plateau"]
    if statut() == 0 and partie["tour"] == 2:
        p[choisir_coup(p, partie["niveau"])] = 2
        partie["tour"] = 1
    return etat()

def statut():
    p = partie["plateau"]
    g = gagnant(p)
    if g:
        return g
    return 3 if not libres(p) else 0

def etat():
    p = partie["plateau"]
    ligne = [list(l) for l in LIGNES if p[l[0]] and p[l[0]] == p[l[1]] == p[l[2]]]
    a_l_ordi = 1 if statut() == 0 and partie["tour"] == 2 else 0
    return [list(p), statut(), ligne[0] if ligne else [], a_l_ordi]
`;

type PyFn = (...a: unknown[]) => unknown;
type PyodideT = { runPython: (c: string) => unknown; globals: { get: (n: string) => PyFn } };
declare global { interface Window { loadPyodide?: (o: { indexURL: string }) => Promise<PyodideT>; } }
type St = [number[], number, number[], number];

const CSS = `
.mp-k{color:#22d3ee!important}
.mp-two{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:8px 0 30px}
.mp-card{padding:18px!important;animation:mp-in .5s ease both}
.mp-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.mp-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:5px 12px;font-size:.78rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none;cursor:default}
button.mp-pill{cursor:pointer}.mp-pill.on{background:#22d3ee;color:#031018}.mp-pill.a{border-color:#f59e0b;color:#fbbf24}
.mp-lv{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;justify-content:center}.mp-n{min-width:34px;justify-content:center;padding:5px 0}.mp-tier{text-align:center;color:var(--mut);font-size:.82rem;margin:-2px 0 10px}
.mp-board{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:330px;margin:14px auto}
.mp-c{aspect-ratio:1;border-radius:18px;border:1px solid #22d3ee;background:rgba(4,11,22,.55);font-family:Consolas,Menlo,monospace;font-weight:800;font-size:clamp(2rem,9vw,3.2rem);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;color:#22d3ee}
.mp-c:hover:not(:disabled){box-shadow:0 0 12px rgba(34,211,238,.4)}
.mp-c.o{color:#f472b6;border-color:#f472b6}
.mp-c.w{background:rgba(52,211,153,.16);border-color:#34d399;box-shadow:0 0 14px rgba(52,211,153,.4)}
.mp-c:disabled{cursor:default}
.mp-msg{text-align:center;border-radius:12px;padding:10px 14px;font-size:.92rem;margin-top:6px;border:1px solid var(--line)}
.mp-msg.ok{border-color:#34d399;color:#34d399}.mp-msg.no{border-color:#f87171;color:#f87171}.mp-msg.nul{border-color:#fbbf24;color:#fbbf24}
.mp-btn{border:1px solid #22d3ee;border-radius:999px;padding:10px 22px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.92rem;margin-top:10px}
.mp-btn:hover{box-shadow:0 0 14px rgba(34,211,238,.35)}.mp-btn:disabled{opacity:.6;cursor:wait}
.mp-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.mp-intro{text-align:center;padding:30px 10px}
.mp-intro p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 14px}
.mp-code{margin:0;font-family:Consolas,Menlo,monospace;font-size:.7rem;line-height:1.6;color:var(--fg);white-space:pre;overflow:auto;max-height:560px;background:rgba(4,11,22,.55);border:1px solid var(--line);border-radius:14px;padding:12px}
.mp-code .s{color:#fbbf24}.mp-code .k{color:#7dd3fc}.mp-code .f{color:#a5b4fc}.mp-code .n{color:#34d399}
.mp-code .hl{display:inline-block;width:calc(100% + 24px);margin:0 -12px;padding:0 12px;background:rgba(34,211,238,.16);border-left:3px solid #22d3ee;box-sizing:border-box}
.mp-exp{margin:10px 0 0;padding-left:18px;font-size:.84rem;color:var(--mut);line-height:1.55}
.mp-exp li{margin:5px 0}.mp-exp b{color:var(--fg)}
@keyframes mp-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.mp-two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.mp-card{animation:none}}
`;

const TX = {
  FR: {
    kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Morpion ", h1b: "contre l'IA",
    lead: "Aligne 3 croix avant l'ordinateur ! Un jeu écrit en Python, avec une vraie intelligence artificielle, qui tourne dans ton navigateur.",
    intro: "Tu joues les croix (X), l'ordinateur joue les ronds (O). Choisis son niveau, de 1 (il joue presque au hasard) à 15 (imbattable). Le premier lancement charge Python (environ 10 Mo).",
    levelWord: "Niveau", tiers: ["Débutant", "Confirmé", "Expert", "Imbattable"], first: ["Je commence", "L'ordi commence"], start: "▶ Lancer le jeu", loading: "Chargement de Python…", err: "Impossible de charger Python. Vérifie ta connexion internet et réessaie.",
    w: "Victoires", d: "Nuls", l: "Défaites", win: "🎉 Bravo, tu as battu l'IA !", lose: "L'ordinateur a gagné… retente ta chance !", draw: "Match nul ! Bien joué.", beaten: "Même les meilleurs ne battent pas cette IA : bien joué, le morpion finit toujours par un nul.",
    think: "L'ordinateur réfléchit…", your: "À toi de jouer !", again: "↻ Nouvelle partie", nextLv: "Niveau suivant →", other: "← Autres jeux",
    codeT: "🐍 LE CODE PYTHON", ro: "Lecture seule", explain: "📖 Expliquer ce code", hide: "Masquer l'explication",
    e1: ["random.random() < HASARD[niveau - 1]", "à chaque coup, l'ordinateur peut se tromper en jouant au hasard : de moins en moins souvent quand le niveau monte."], e2: ["coup_gagnant(p, joueur)", "niveaux 1 à 7 : il gagne s'il peut, sinon il bloque ton coup gagnant."], e3: ["minimax(p, 1)", "niveaux 8 à 15 : il essaie tous les coups possibles à l'avance et choisit le meilleur."], e4: ["memoire[cle]", "il retient les positions déjà calculées pour aller plus vite."],
  },
  EN: {
    kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Tic-Tac-Toe ", h1b: "vs the AI",
    lead: "Line up 3 crosses before the computer does! A game written in Python, with real artificial intelligence, that runs in your browser.",
    intro: "You play the crosses (X), the computer plays the noughts (O). Pick its level, from 1 (it plays almost at random) to 15 (unbeatable). The first launch loads Python (about 10 MB).",
    levelWord: "Level", tiers: ["Beginner", "Skilled", "Expert", "Unbeatable"], first: ["I start", "Computer starts"], start: "▶ Start the game", loading: "Loading Python…", err: "Could not load Python. Check your internet connection and try again.",
    w: "Wins", d: "Draws", l: "Losses", win: "🎉 Well done, you beat the AI!", lose: "The computer won… try again!", draw: "It's a draw! Well played.", beaten: "Even the best cannot beat this AI: well played, tic-tac-toe always ends in a draw.",
    think: "The computer is thinking…", your: "Your turn!", again: "↻ New game", nextLv: "Next level →", other: "← Other games",
    codeT: "🐍 THE PYTHON CODE", ro: "Read only", explain: "📖 Explain this code", hide: "Hide the explanation",
    e1: ["random.random() < HASARD[niveau - 1]", "at every move the computer may slip and play at random: less and less often as the level goes up."], e2: ["coup_gagnant(p, joueur)", "levels 1 to 7: it wins if it can, otherwise it blocks your winning move."], e3: ["minimax(p, 1)", "levels 8 to 15: it tries every possible move in advance and picks the best one."], e4: ["memoire[cle]", "it remembers positions it has already computed to go faster."],
  },
} as const;

function colorize(src: string): string {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.split("\n").map((ln) => {
    const hl = ln.includes("scores[i] = minimax(p, 1)");
    let h = ln
      .replace(/("[^"]*")/g, '<span class="s">$1</span>')
      .replace(/\b(def|for|in|if|or|not|return|import|else|is|None)\b/g, '<span class="k">$1</span>')
      .replace(/\b(max|min|len|range|tuple|list|random|choice|update|count)\b/g, '<span class="f">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="n">$1</span>');
    if (hl) h = '<span class="hl">' + h + "</span>";
    return h;
  }).join("\n");
}
const CODE_HTML = colorize(PY);

type Phase = "intro" | "loading" | "play" | "error";

export default function MorpionPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TX[lang as Lang];
  const [phase, setPhase] = useState<Phase>("intro");
  const [level, setLevel] = useState(1);
  const levelRef = useRef(1);
  const [ordiFirst, setOrdiFirst] = useState(false);
  const [st, setSt] = useState<St | null>(null);
  const [score, setScore] = useState<[number, number, number]>([0, 0, 0]);
  const [explain, setExplain] = useState(false);
  const fns = useRef<{ nouvelle: PyFn; jouer: PyFn; ordi: PyFn } | null>(null);
  const stRef = useRef<St | null>(null);
  const counted = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { document.title = lang === "FR" ? "Morpion contre l'IA — jeu Python | HCD" : "Tic-Tac-Toe vs AI — Python game | HCD"; }, [lang]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function read(r: unknown): St {
    const p = r as { toJs: () => St; destroy: () => void };
    const v = p.toJs(); p.destroy(); return v;
  }
  function apply(nx: St) {
    stRef.current = nx; setSt(nx);
    if (nx[1] !== 0 && !counted.current) {
      counted.current = true;
      setScore((s) => [s[0] + (nx[1] === 1 ? 1 : 0), s[1] + (nx[1] === 3 ? 1 : 0), s[2] + (nx[1] === 2 ? 1 : 0)]);
    }
  }
  function newGame(lv: number, oc: boolean) {
    if (!fns.current) return;
    if (timer.current) clearTimeout(timer.current);
    counted.current = false;
    apply(read(fns.current.nouvelle(lv, oc)));
  }
  function play(i: number) {
    const cur = stRef.current;
    if (!fns.current || !cur || cur[1] !== 0 || cur[3] === 1 || cur[0][i] !== 0) return;
    const nx = read(fns.current.jouer(i));
    apply(nx);
    if (nx[1] === 0) {
      timer.current = setTimeout(() => { if (fns.current) apply(read(fns.current.ordi())); }, 450);
    }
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
      fns.current = { nouvelle: p.globals.get("nouvelle_partie"), jouer: p.globals.get("jouer"), ordi: p.globals.get("ordi") };
      setScore([0, 0, 0]);
      setPhase("play");
      newGame(level, ordiFirst);
    } catch {
      setPhase("error");
    }
  }

  function pickLevel(lv: number) { setLevel(lv); levelRef.current = lv; if (phase === "play") newGame(lv, ordiFirst); }
  function pickFirst(v: boolean) { setOrdiFirst(v); if (phase === "play") newGame(level, v); }

  const options = (
    <>
      <div className="mp-lv">
        {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => <button key={n} type="button" className={"mp-pill mp-n" + (level === n ? " on" : "")} aria-label={t.levelWord + " " + n} onClick={() => pickLevel(n)}>{n}</button>)}
      </div>
      <p className="mp-tier">{t.levelWord} {level} / 15 · {level <= 5 ? t.tiers[0] : level <= 10 ? t.tiers[1] : level < 15 ? t.tiers[2] : t.tiers[3]}</p>
      <div className="mp-lv">
        {t.first.map((n, i) => <button key={n} type="button" className={"mp-pill" + ((ordiFirst ? 1 : 0) === i ? " on" : "")} onClick={() => pickFirst(i === 1)}>{n}</button>)}
      </div>
    </>
  );

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick mp-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="mp-two">
          <div className="st-card mp-card">
            {phase !== "play" && (
              <div className="mp-intro">
                <p>{t.intro}</p>
                <div style={{ display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center" }}>{options}</div>
                <button type="button" className="mp-btn go" disabled={phase === "loading"} onClick={start}>{phase === "loading" ? t.loading : t.start}</button>
                {phase === "error" && <p style={{ color: "#f87171", marginTop: 14 }}>{t.err}</p>}
              </div>
            )}
            {phase === "play" && st && (
              <>
                {options}
                <div className="mp-top">
                  <span className="mp-pill a">{t.w} {score[0]}</span>
                  <span className="mp-pill a">{t.d} {score[1]}</span>
                  <span className="mp-pill a">{t.l} {score[2]}</span>
                </div>
                <div className="mp-board">
                  {st[0].map((v, i) => (
                    <button key={i} type="button" className={"mp-c" + (v === 2 ? " o" : "") + (st[2].includes(i) ? " w" : "")}
                      aria-label={v === 1 ? "X" : v === 2 ? "O" : String(i + 1)} disabled={v !== 0 || st[1] !== 0 || st[3] === 1} onClick={() => play(i)}>
                      {v === 1 ? "X" : v === 2 ? "O" : ""}
                    </button>
                  ))}
                </div>
                <div className={"mp-msg" + (st[1] === 1 ? " ok" : st[1] === 2 ? " no" : st[1] === 3 ? " nul" : "")}>
                  {st[1] === 0 ? (st[3] === 1 ? t.think : t.your) : st[1] === 1 ? t.win : st[1] === 2 ? t.lose : t.draw}
                </div>
                {st[1] === 3 && level === 15 && <p style={{ color: "var(--mut)", fontSize: ".82rem", textAlign: "center", margin: "8px 0 0" }}>{t.beaten}</p>}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", justifyContent: "center", marginTop: 6 }}>
                  {st[1] === 1 && level < 15 && <button type="button" className="mp-btn go" onClick={() => pickLevel(level + 1)}>{t.nextLv}</button>}
                  <button type="button" className={"mp-btn" + (st[1] === 1 && level < 15 ? "" : " go")} onClick={() => newGame(level, ordiFirst)}>{t.again}</button>
                  <a className="mp-pill" style={{ marginTop: 10 }} href="/jeu">{t.other}</a>
                </div>
              </>
            )}
          </div>
          <div className="st-card mp-card">
            <div className="mp-top"><span className="mp-pill">{t.codeT}</span><span className="mp-pill">{t.ro}</span></div>
            <pre className="mp-code" aria-label="Python" dangerouslySetInnerHTML={{ __html: CODE_HTML }} />
            <div style={{ marginTop: 12 }}>
              <button type="button" className="mp-btn" style={{ marginTop: 0 }} onClick={() => setExplain(!explain)}>{explain ? t.hide : t.explain}</button>
            </div>
            {explain && <ul className="mp-exp">{[t.e1, t.e2, t.e3, t.e4].map((e) => <li key={e[0]}><b>{e[0]}</b> {e[1]}</li>)}</ul>}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
