"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../../_site/chrome";

// Python execute dans le navigateur grace a Pyodide (charge seulement au clic).
const PYO_BASE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";

const PY = `import random

PAIRES = {1: 6, 2: 8, 3: 12}
partie = {}

def nouvelle_partie(niveau):
    ids = random.sample(range(12), PAIRES[niveau])
    cartes = ids * 2
    random.shuffle(cartes)
    partie.update(cartes=cartes, ouvertes=[], trouvees=[], coups=0, derniere=-1)
    return etat()

def retourner(i):
    if i in partie["trouvees"] or i in partie["ouvertes"] or len(partie["ouvertes"]) >= 2:
        return etat()
    partie["ouvertes"].append(i)
    if len(partie["ouvertes"]) == 2:
        partie["coups"] += 1
        a, b = partie["ouvertes"]
        if partie["cartes"][a] == partie["cartes"][b]:
            partie["trouvees"] += [a, b]
            partie["derniere"] = partie["cartes"][a]
            partie["ouvertes"] = []
        else:
            partie["derniere"] = -1
    return etat()

def cacher():
    partie["ouvertes"] = []
    return etat()

def etat():
    visibles = [c if (i in partie["trouvees"] or i in partie["ouvertes"]) else -1
                for i, c in enumerate(partie["cartes"])]
    fini = len(partie["trouvees"]) == len(partie["cartes"])
    return [visibles, partie["trouvees"], partie["coups"], len(partie["ouvertes"]),
            partie["derniere"], 1 if fini else 0]
`;

type PyFn = (...a: unknown[]) => unknown;
type PyodideT = { runPython: (c: string) => unknown; globals: { get: (n: string) => PyFn } };
declare global { interface Window { loadPyodide?: (o: { indexURL: string }) => Promise<PyodideT>; } }
type St = [number[], number[], number, number, number, number];

const ICONS = ["🔒", "🛡️", "🔑", "🐛", "🤖", "📧", "🌐", "💾", "🔥", "🎣", "👁️", "📱"];
const INFO: Record<Lang, [string, string][]> = {
  FR: [
    ["Cadenas", "Le cadenas du navigateur indique que la connexion au site est chiffrée, mais cela ne prouve pas que le site est honnête."],
    ["Antivirus", "Un antivirus à jour détecte les logiciels malveillants avant qu'ils ne fassent des dégâts."],
    ["Mot de passe", "Un bon mot de passe est long, unique pour chaque compte et jamais partagé."],
    ["Virus", "Un virus se cache souvent dans une pièce jointe ou un faux téléchargement : n'ouvre rien d'inconnu."],
    ["Robot", "Un bot est un programme automatique : certains aident, d'autres envoient du spam ou attaquent."],
    ["Mail", "Méfie-toi des mails qui pressent d'agir vite ou demandent tes identifiants : c'est souvent du phishing."],
    ["Internet", "Ce que tu publies sur Internet peut rester très longtemps : réfléchis avant de poster."],
    ["Sauvegarde", "Une sauvegarde sur un autre support te protège d'une panne ou d'un rançongiciel."],
    ["Pare-feu", "Le pare-feu filtre les connexions qui entrent et sortent de ton ordinateur."],
    ["Hameçonnage", "L'hameçonnage est un faux message qui « pêche » tes informations personnelles."],
    ["Espion", "Certaines applis collectent plus de données que nécessaire : vérifie les autorisations."],
    ["Smartphone", "Verrouille ton téléphone avec un code et garde-le à jour."],
  ],
  EN: [
    ["Padlock", "The browser padlock shows the connection to the site is encrypted, but it does not prove the site is honest."],
    ["Antivirus", "An up-to-date antivirus detects malicious software before it does damage."],
    ["Password", "A good password is long, unique for each account and never shared."],
    ["Virus", "A virus often hides in an attachment or a fake download: never open anything unknown."],
    ["Robot", "A bot is an automatic program: some help, others send spam or attack."],
    ["Email", "Be wary of emails that rush you or ask for your login details: it is often phishing."],
    ["Internet", "What you post online can stay there for a very long time: think before you post."],
    ["Backup", "A backup on another device protects you from a breakdown or ransomware."],
    ["Firewall", "The firewall filters the connections going in and out of your computer."],
    ["Phishing", "Phishing is a fake message that \"fishes\" for your personal information."],
    ["Spy", "Some apps collect more data than needed: check the permissions."],
    ["Smartphone", "Lock your phone with a code and keep it up to date."],
  ],
};

const CSS = `
.mm-k{color:#22d3ee!important}
.mm-two{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:8px 0 30px}
.mm-card{padding:18px!important;animation:mm-in .5s ease both}
.mm-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.mm-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:5px 12px;font-size:.78rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none;cursor:default}
button.mm-pill{cursor:pointer}.mm-pill.on{background:#22d3ee;color:#031018}.mm-pill.a{border-color:#f59e0b;color:#fbbf24}
.mm-lv{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.mm-grid{display:grid;gap:10px;max-width:460px;margin:6px auto}
.mm-cd{aspect-ratio:1;border-radius:16px;border:1px solid #22d3ee;font-size:clamp(1.3rem,5vw,2.1rem);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;color:#22d3ee;font-weight:800;background:linear-gradient(135deg,#0b3a7a,#0a1e37);transition:transform .25s,box-shadow .25s}
.mm-cd:hover:not(:disabled){box-shadow:0 0 12px rgba(34,211,238,.4)}
.mm-cd.up{background:#0d2a4a;box-shadow:0 0 14px rgba(34,211,238,.5);transform:rotateY(0deg)}
.mm-cd.ok{background:rgba(52,211,153,.14);border-color:#34d399;cursor:default}
.mm-cd:disabled{cursor:default}
.mm-tip{margin-top:14px;border:1px solid #34d399;border-radius:12px;padding:10px 14px;font-size:.86rem;line-height:1.55;background:rgba(52,211,153,.07);color:var(--fg)}
.mm-tip b{color:#34d399}
.mm-win{margin-top:14px;border:1px solid #fbbf24;border-radius:12px;padding:10px 14px;font-size:.9rem;color:#fbbf24;text-align:center}
.mm-btn{border:1px solid #22d3ee;border-radius:999px;padding:10px 22px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.92rem;margin-top:10px}
.mm-btn:hover{box-shadow:0 0 14px rgba(34,211,238,.35)}.mm-btn:disabled{opacity:.6;cursor:wait}
.mm-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.mm-intro{text-align:center;padding:30px 10px}
.mm-intro p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 14px}
.mm-code{margin:0;font-family:Consolas,Menlo,monospace;font-size:.72rem;line-height:1.6;color:var(--fg);white-space:pre;overflow:auto;max-height:540px;background:rgba(4,11,22,.55);border:1px solid var(--line);border-radius:14px;padding:12px}
.mm-code .c{color:#64748b}.mm-code .s{color:#fbbf24}.mm-code .k{color:#7dd3fc}.mm-code .f{color:#a5b4fc}.mm-code .n{color:#34d399}
.mm-code .hl{display:inline-block;width:calc(100% + 24px);margin:0 -12px;padding:0 12px;background:rgba(34,211,238,.16);border-left:3px solid #22d3ee;box-sizing:border-box}
.mm-exp{margin:10px 0 0;padding-left:18px;font-size:.84rem;color:var(--mut);line-height:1.55}
.mm-exp li{margin:5px 0}.mm-exp b{color:var(--fg)}
@keyframes mm-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.mm-two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.mm-card{animation:none}.mm-cd{transition:none}}
`;

const TX = {
  FR: {
    kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Memory ", h1b: "Cyber",
    lead: "Retrouve toutes les paires le plus vite possible, avec le moins de coups ! Un jeu écrit en Python qui tourne dans ton navigateur.",
    intro: "Retourne deux cartes à la fois et retrouve les paires. À chaque paire trouvée, tu apprends une astuce de cybersécurité. Le premier lancement charge Python (environ 10 Mo).",
    lv: ["Facile 3×4", "Moyen 4×4", "Difficile 6×4"], start: "▶ Lancer le jeu", loading: "Chargement de Python…", err: "Impossible de charger Python. Vérifie ta connexion internet et réessaie.",
    moves: "coups", move1: "coup", time: "Temps", best: "Record", pair: "✓ Paire trouvée :", win: "🎉 Bravo ! Toutes les paires en", winM: "et", again: "↻ Nouvelle partie", other: "← Autres jeux", sec: "s",
    codeT: "🐍 LE CODE PYTHON", ro: "Lecture seule", explain: "📖 Expliquer ce code", hide: "Masquer l'explication",
    e1: ["random.shuffle(cartes)", "mélange les cartes au hasard à chaque partie."], e2: ["partie[\"coups\"] += 1", "chaque essai de deux cartes compte pour un coup."], e3: ["partie[\"cartes\"][a] == partie[\"cartes\"][b]", "compare les deux cartes : si elles sont identiques, c'est une paire !"], e4: ["cacher()", "si ce n'est pas une paire, les deux cartes se retournent."],
  },
  EN: {
    kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Cyber ", h1b: "Memory",
    lead: "Find all the pairs as fast as you can, in as few moves as possible! A game written in Python that runs in your browser.",
    intro: "Flip two cards at a time and find the pairs. Every pair you find teaches you a cybersecurity tip. The first launch loads Python (about 10 MB).",
    lv: ["Easy 3×4", "Medium 4×4", "Hard 6×4"], start: "▶ Start the game", loading: "Loading Python…", err: "Could not load Python. Check your internet connection and try again.",
    moves: "moves", move1: "move", time: "Time", best: "Best", pair: "✓ Pair found:", win: "🎉 Well done! All pairs in", winM: "and", again: "↻ New game", other: "← Other games", sec: "s",
    codeT: "🐍 THE PYTHON CODE", ro: "Read only", explain: "📖 Explain this code", hide: "Hide the explanation",
    e1: ["random.shuffle(cartes)", "shuffles the cards at random every game."], e2: ["partie[\"coups\"] += 1", "each attempt with two cards counts as one move."], e3: ["partie[\"cartes\"][a] == partie[\"cartes\"][b]", "compares the two cards: if they are identical, it is a pair!"], e4: ["cacher()", "if it is not a pair, both cards flip back."],
  },
} as const;

function colorize(src: string): string {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.split("\n").map((ln) => {
    const hl = ln.includes('if partie["cartes"][a] == partie["cartes"][b]');
    let h = ln
      .replace(/("[^"]*")/g, '<span class="s">$1</span>')
      .replace(/\b(def|for|in|if|or|not|return|import|else)\b/g, '<span class="k">$1</span>')
      .replace(/\b(len|range|enumerate|random|sample|shuffle|update)\b/g, '<span class="f">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="n">$1</span>');
    if (hl) h = '<span class="hl">' + h + "</span>";
    return h;
  }).join("\n");
}
const CODE_HTML = colorize(PY);
const COLS = [4, 4, 6];

type Phase = "intro" | "loading" | "play" | "error";

export default function MemoryPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TX[lang as Lang];
  const info = INFO[lang as Lang];
  const [phase, setPhase] = useState<Phase>("intro");
  const [level, setLevel] = useState(1);
  const [st, setSt] = useState<St | null>(null);
  const [secs, setSecs] = useState(0);
  const [best, setBest] = useState<Record<number, number>>({});
  const [explain, setExplain] = useState(false);
  const fns = useRef<{ nouvelle: PyFn; retourner: PyFn; cacher: PyFn } | null>(null);
  const stRef = useRef<St | null>(null);
  const started = useRef(false);
  const lvRef = useRef(1);

  useEffect(() => { document.title = lang === "FR" ? "Memory Cyber — jeu Python | HCD" : "Cyber Memory — Python game | HCD"; }, [lang]);

  function read(r: unknown): St {
    const p = r as { toJs: () => St; destroy: () => void };
    const v = p.toJs(); p.destroy(); return v;
  }
  function apply(nx: St) {
    stRef.current = nx; setSt(nx);
    if (nx[5] === 1) setBest((b) => (b[lvRef.current] === undefined || nx[2] < b[lvRef.current] ? { ...b, [lvRef.current]: nx[2] } : b));
  }
  function newGame(lv: number) {
    if (!fns.current) return;
    lvRef.current = lv; started.current = false; setSecs(0);
    apply(read(fns.current.nouvelle(lv)));
  }
  function flip(i: number) {
    const cur = stRef.current;
    if (!fns.current || !cur || cur[5] === 1 || cur[3] >= 2) return;
    started.current = true;
    apply(read(fns.current.retourner(i)));
  }

  useEffect(() => {
    if (phase !== "play" || !st || st[3] !== 2) return;
    const id = setTimeout(() => { if (fns.current) apply(read(fns.current.cacher())); }, 800);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st, phase]);

  useEffect(() => {
    if (phase !== "play") return;
    const id = setInterval(() => { if (started.current && stRef.current && stRef.current[5] === 0) setSecs((s) => s + 1); }, 1000);
    return () => clearInterval(id);
  }, [phase]);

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
      fns.current = { nouvelle: p.globals.get("nouvelle_partie"), retourner: p.globals.get("retourner"), cacher: p.globals.get("cacher") };
      setPhase("play");
      newGame(level);
    } catch {
      setPhase("error");
    }
  }

  function pick(lv: number) { setLevel(lv); if (phase === "play") newGame(lv); }
  const mmss = (s: number) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

  const levels = (
    <div className="mm-lv">
      {t.lv.map((n, i) => <button key={n} type="button" className={"mm-pill" + (level === i + 1 ? " on" : "")} onClick={() => pick(i + 1)}>{n}</button>)}
    </div>
  );

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick mm-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="mm-two">
          <div className="st-card mm-card">
            {phase !== "play" && (
              <div className="mm-intro">
                <p>{t.intro}</p>
                <div style={{ display: "flex", justifyContent: "center" }}>{levels}</div>
                <button type="button" className="mm-btn go" disabled={phase === "loading"} onClick={start}>{phase === "loading" ? t.loading : t.start}</button>
                {phase === "error" && <p style={{ color: "#f87171", marginTop: 14 }}>{t.err}</p>}
              </div>
            )}
            {phase === "play" && st && (
              <>
                {levels}
                <div className="mm-top">
                  <span className="mm-pill a">⏱ {mmss(secs)}</span>
                  <span className="mm-pill a">🎯 {st[2]} {st[2] > 1 ? t.moves : t.move1}</span>
                  {best[level] !== undefined && <span className="mm-pill">★ {t.best} : {best[level]} {t.moves}</span>}
                </div>
                <div className="mm-grid" style={{ gridTemplateColumns: `repeat(${COLS[level - 1]}, 1fr)` }}>
                  {st[0].map((c, i) => {
                    const found = st[1].includes(i);
                    const open = c >= 0;
                    return (
                      <button key={i} type="button" className={"mm-cd" + (found ? " ok" : open ? " up" : "")}
                        aria-label={open ? info[c][0] : "?"} disabled={open || st[3] >= 2 || st[5] === 1} onClick={() => flip(i)}>
                        {open ? ICONS[c] : "?"}
                      </button>
                    );
                  })}
                </div>
                {st[4] >= 0 && st[5] === 0 && (
                  <div className="mm-tip"><b>{t.pair} {ICONS[st[4]]} {info[st[4]][0]}</b><br />{info[st[4]][1]}</div>
                )}
                {st[5] === 1 && (
                  <>
                    {st[4] >= 0 && <div className="mm-tip"><b>{t.pair} {ICONS[st[4]]} {info[st[4]][0]}</b><br />{info[st[4]][1]}</div>}
                    <div className="mm-win">{t.win} {st[2]} {st[2] > 1 ? t.moves : t.move1} {t.winM} {mmss(secs)} !</div>
                  </>
                )}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", justifyContent: "center", marginTop: 6 }}>
                  <button type="button" className="mm-btn go" onClick={() => newGame(level)}>{t.again}</button>
                  <a className="mm-pill" style={{ marginTop: 10 }} href="/jeu">{t.other}</a>
                </div>
              </>
            )}
          </div>
          <div className="st-card mm-card">
            <div className="mm-top"><span className="mm-pill">{t.codeT}</span><span className="mm-pill">{t.ro}</span></div>
            <pre className="mm-code" aria-label="Python" dangerouslySetInnerHTML={{ __html: CODE_HTML }} />
            <div style={{ marginTop: 12 }}>
              <button type="button" className="mm-btn" style={{ marginTop: 0 }} onClick={() => setExplain(!explain)}>{explain ? t.hide : t.explain}</button>
            </div>
            {explain && <ul className="mm-exp">{[t.e1, t.e2, t.e3, t.e4].map((e) => <li key={e[0]}><b>{e[0]}</b> {e[1]}</li>)}</ul>}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
