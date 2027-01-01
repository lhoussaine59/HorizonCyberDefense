"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../../_site/chrome";

// Python execute dans le navigateur grace a Pyodide (charge seulement au clic).
const PYO_BASE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";
const W = 640;
const H = 420;

const PY = `import random

LARGEUR, HAUTEUR = 640, 420
jeu = {}

def nouveau_jeu():
    jeu.clear()
    jeu.update(x=LARGEUR / 2, score=0, vies=3, vague=1, hyper=0, serie=0,
               tirs=[], virus=[], bombes=[], sens=1, recharge=0,
               invincible=0, etat=0)
    creer_vague()

def creer_vague():
    jeu["virus"] = [[60 + c * 58, 56 + r * 44, r] for r in range(3) for c in range(8)]
    jeu["sens"] = 1

def tirer():
    if jeu["hyper"] > 0:
        for dx in (-3, -1.5, 0, 1.5, 3):
            jeu["tirs"].append([jeu["x"], 372, dx])
        jeu["recharge"] = 10
    else:
        jeu["tirs"].append([jeu["x"], 372, 0])
        jeu["recharge"] = 14

def mettre_a_jour(gauche, droite, tir):
    if jeu["etat"] == 0:
        if gauche: jeu["x"] = max(20, jeu["x"] - 5)
        if droite: jeu["x"] = min(LARGEUR - 20, jeu["x"] + 5)
        jeu["recharge"] -= 1
        jeu["invincible"] = max(0, jeu["invincible"] - 1)
        if tir and jeu["recharge"] <= 0:
            tirer()
        if jeu["hyper"] > 0:
            jeu["hyper"] -= 1

        for t in jeu["tirs"]:
            t[1] -= 9
            t[0] += t[2]
        avant = len(jeu["tirs"])
        jeu["tirs"] = [t for t in jeu["tirs"] if t[1] > -10 and 0 < t[0] < LARGEUR]
        if len(jeu["tirs"]) < avant and jeu["hyper"] == 0:
            jeu["serie"] = 0

        vitesse = 0.5 + 0.2 * jeu["vague"] + (24 - len(jeu["virus"])) * 0.03
        for v in jeu["virus"]:
            v[0] += jeu["sens"] * vitesse
        if any(v[0] < 16 or v[0] > LARGEUR - 44 for v in jeu["virus"]):
            jeu["sens"] = -jeu["sens"]
            for v in jeu["virus"]:
                v[1] += 12
        if any(v[1] > 330 for v in jeu["virus"]):
            jeu["etat"] = 1

        if jeu["virus"] and random.random() < 0.012 + 0.003 * jeu["vague"]:
            v = random.choice(jeu["virus"])
            jeu["bombes"].append([v[0] + 14, v[1] + 26])
        for b in jeu["bombes"]:
            b[1] += 4
        jeu["bombes"] = [b for b in jeu["bombes"] if b[1] < HAUTEUR]
        for b in jeu["bombes"]:
            if jeu["invincible"] == 0 and abs(b[0] - jeu["x"]) < 20 and b[1] > 372:
                jeu["bombes"].remove(b)
                jeu["vies"] -= 1
                jeu["invincible"] = 90
                if jeu["vies"] <= 0:
                    jeu["etat"] = 1
                break

        for t in jeu["tirs"][:]:
            for v in jeu["virus"]:
                if abs(t[0] - v[0] - 14) < 17 and abs(t[1] - v[1] - 14) < 16:
                    jeu["virus"].remove(v)
                    jeu["tirs"].remove(t)
                    jeu["score"] += 10
                    jeu["serie"] += 1
                    if jeu["serie"] >= 5 and jeu["hyper"] == 0:
                        jeu["hyper"] = 360
                        jeu["serie"] = 0
                    break

        if not jeu["virus"]:
            jeu["vague"] += 1
            jeu["score"] += 50
            jeu["bombes"] = []
            creer_vague()
    return dessin()

def dessin():
    objets = [[0, jeu["x"], 372, jeu["invincible"]]]
    objets += [[1, v[0], v[1], v[2]] for v in jeu["virus"]]
    objets += [[2, t[0], t[1], 0] for t in jeu["tirs"]]
    objets += [[3, b[0], b[1], 0] for b in jeu["bombes"]]
    hud = [jeu["score"], jeu["vies"], jeu["vague"], jeu["hyper"], jeu["serie"], jeu["etat"]]
    return [hud, objets]

nouveau_jeu()
`;

type PyFn = (...a: unknown[]) => unknown;
type PyodideT = { runPython: (c: string) => unknown; globals: { get: (n: string) => PyFn } };
declare global { interface Window { loadPyodide?: (o: { indexURL: string }) => Promise<PyodideT>; } }

const CSS = `
.sp-k{color:#22d3ee!important}
.sp-two{display:grid;grid-template-columns:1.25fr .75fr;gap:18px;margin:8px 0 30px}
.sp-card{padding:14px!important;animation:sp-in .5s ease both}
.sp-cv{display:block;width:100%;height:auto;border-radius:12px;background:#040b16;border:1px solid var(--line);touch-action:none}
.sp-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.sp-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:5px 12px;font-size:.78rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none}
.sp-btn{border:1px solid #22d3ee;border-radius:999px;padding:10px 22px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.92rem;text-decoration:none;display:inline-block}
.sp-btn:hover{box-shadow:0 0 14px rgba(34,211,238,.35)}.sp-btn:disabled{opacity:.6;cursor:wait}
.sp-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.sp-ctl{display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap}
.sp-ctl button{min-width:72px;user-select:none;-webkit-user-select:none;touch-action:none}
.sp-intro{text-align:center;padding:40px 12px}
.sp-intro p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 16px}
.sp-code{margin:0;font-family:Consolas,Menlo,monospace;font-size:.7rem;line-height:1.6;color:var(--fg);white-space:pre;overflow:auto;max-height:520px;background:rgba(4,11,22,.55);border:1px solid var(--line);border-radius:14px;padding:12px}
.sp-code .c{color:#64748b}.sp-code .s{color:#fbbf24}.sp-code .k{color:#7dd3fc}.sp-code .f{color:#a5b4fc}.sp-code .n{color:#34d399}
.sp-code .hl{display:inline-block;width:calc(100% + 24px);margin:0 -12px;padding:0 12px;background:rgba(34,211,238,.16);border-left:3px solid #22d3ee;box-sizing:border-box}
.sp-exp{margin:10px 0 0;padding-left:18px;font-size:.84rem;color:var(--mut);line-height:1.55}
.sp-exp li{margin:5px 0}.sp-exp b{color:var(--fg)}
@keyframes sp-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.sp-two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.sp-card{animation:none}}
`;

const TX = {
  FR: {
    kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Space Defender : ", h1b: "Hyper Blaster",
    lead: "Détruis les virus avant qu'ils n'atteignent ton ordinateur ! Un jeu écrit en Python qui tourne dans ton navigateur.",
    intro: "Flèches ← → (ou Q / D) pour bouger, ESPACE pour tirer. Touche 5 virus d'affilée : l'Hyper Blaster tire 5 rayons à la fois ! Le premier lancement charge Python (environ 10 Mo).",
    start: "▶ Lancer le jeu", loading: "Chargement de Python…", err: "Impossible de charger Python. Vérifie ta connexion internet et réessaie.",
    k1: "← → déplacer", k2: "ESPACE tirer", left: "◀", right: "▶", fire: "🔥 Tir", again: "↻ Rejouer", other: "← Mission Cyber",
    score: "SCORE", wave: "VAGUE", over: "GAME OVER", codeT: "🐍 LE CODE PYTHON", ro: "Lecture seule", explain: "📖 Expliquer ce code", hide: "Masquer l'explication",
    e1: ["t[1] -= 9", "chaque image, le tir monte de 9 pixels."], e2: ["random.random() < ...", "les virus lâchent des bombes au hasard."], e3: ["jeu[\"vies\"] -= 1", "une bombe te touche : une vie en moins."], e4: ["jeu[\"hyper\"] = 360", "5 virus touchés d'affilée : l'Hyper Blaster s'active."],
  },
  EN: {
    kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Space Defender: ", h1b: "Hyper Blaster",
    lead: "Destroy the viruses before they reach your computer! A game written in Python that runs in your browser.",
    intro: "Arrow keys ← → (or A / D) to move, SPACE to fire. Hit 5 viruses in a row and the Hyper Blaster fires 5 beams at once! The first launch loads Python (about 10 MB).",
    start: "▶ Start the game", loading: "Loading Python…", err: "Could not load Python. Check your internet connection and try again.",
    k1: "← → move", k2: "SPACE fire", left: "◀", right: "▶", fire: "🔥 Fire", again: "↻ Play again", other: "← Cyber Mission",
    score: "SCORE", wave: "WAVE", over: "GAME OVER", codeT: "🐍 THE PYTHON CODE", ro: "Read only", explain: "📖 Explain this code", hide: "Hide the explanation",
    e1: ["t[1] -= 9", "every frame, the shot moves up 9 pixels."], e2: ["random.random() < ...", "viruses drop bombs at random."], e3: ["jeu[\"vies\"] -= 1", "a bomb hits you: one life less."], e4: ["jeu[\"hyper\"] = 360", "5 viruses hit in a row: the Hyper Blaster switches on."],
  },
} as const;

function colorize(src: string): string {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.split("\n").map((ln) => {
    const hl = ln.includes('jeu["hyper"] = 360');
    let h = ln
      .replace(/(#.*)$/, '<span class="c">$1</span>')
      .replace(/("[^"]*")/g, '<span class="s">$1</span>')
      .replace(/\b(def|for|in|if|not|return|import|any|else)\b/g, '<span class="k">$1</span>')
      .replace(/\b(max|min|len|abs|range|random|choice|append|remove|update|clear)\b/g, '<span class="f">$1</span>')
      .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="n">$1</span>');
    if (hl) h = '<span class="hl">' + h + "</span>";
    return h;
  }).join("\n");
}
const CODE_HTML = colorize(PY);

const ROW_COL = ["#34d399", "#22d3ee", "#a78bfa"];
type Hud = [number, number, number, number, number, number];
type Frame = [Hud, [number, number, number, number][]];

function draw(ctx: CanvasRenderingContext2D, f: Frame, tick: number, tr: { score: string; wave: string; over: string }) {
  const [hud, objs] = f;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#040b16"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(155,215,255,.7)";
  for (let i = 0; i < 60; i++) {
    const x = (i * 97) % W, y = ((i * 53) + tick * (0.2 + (i % 3) * 0.15)) % H;
    ctx.fillRect(x, y, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1);
  }
  for (const [type, x, y, ex] of objs) {
    if (type === 0) {
      if (ex > 0 && Math.floor(ex / 6) % 2 === 0) continue;
      ctx.fillStyle = hud[3] > 0 ? "#fbbf24" : "#22d3ee";
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20, y + 34); ctx.lineTo(x + 10, y + 30); ctx.lineTo(x, y + 38); ctx.lineTo(x - 10, y + 30); ctx.lineTo(x - 20, y + 34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#031018"; ctx.fillRect(x - 3, y + 12, 6, 10);
    } else if (type === 1) {
      const cx = x + 14, cy = y + 14, c = ROW_COL[ex % 3];
      ctx.strokeStyle = c; ctx.lineWidth = 2;
      for (let a = 0; a < 8; a++) {
        const an = (a * Math.PI) / 4 + tick * 0.02;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * 10, cy + Math.sin(an) * 10); ctx.lineTo(cx + Math.cos(an) * 16, cy + Math.sin(an) * 16); ctx.stroke();
      }
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#040b16"; ctx.fillRect(cx - 5, cy - 3, 3, 4); ctx.fillRect(cx + 2, cy - 3, 3, 4);
    } else if (type === 2) {
      ctx.fillStyle = hud[3] > 0 ? "#22d3ee" : "#fbbf24"; ctx.fillRect(x - 1.5, y, 3, 14);
    } else {
      ctx.fillStyle = "#f87171"; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.font = "16px Consolas, Menlo, monospace"; ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#fbbf24"; ctx.textAlign = "left"; ctx.fillText(tr.score + " " + hud[0], 14, 24);
  ctx.fillStyle = "#22d3ee"; ctx.textAlign = "center"; ctx.fillText(tr.wave + " " + hud[2], W / 2, 24);
  ctx.fillStyle = "#f87171"; ctx.textAlign = "right"; ctx.fillText("♥ ".repeat(Math.max(0, hud[1])).trim(), W - 14, 24);
  ctx.fillStyle = "#0d2a4a"; ctx.fillRect(W / 2 - 90, H - 16, 180, 8);
  ctx.fillStyle = hud[3] > 0 ? "#fbbf24" : "#22d3ee";
  ctx.fillRect(W / 2 - 90, H - 16, hud[3] > 0 ? (hud[3] / 360) * 180 : (hud[4] / 5) * 180, 8);
  ctx.fillStyle = "#22d3ee"; ctx.font = "11px Consolas, Menlo, monospace"; ctx.textAlign = "right"; ctx.fillText("HYPER", W / 2 - 98, H - 8);
  if (hud[5] === 1) {
    ctx.fillStyle = "rgba(4,11,22,.72)"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#f87171"; ctx.font = "bold 42px Consolas, Menlo, monospace"; ctx.textAlign = "center"; ctx.fillText(tr.over, W / 2, H / 2 - 6);
    ctx.fillStyle = "#fbbf24"; ctx.font = "20px Consolas, Menlo, monospace"; ctx.fillText(tr.score + " " + hud[0], W / 2, H / 2 + 28);
  }
}

type Phase = "intro" | "loading" | "play" | "error";

export default function SpacePage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TX[lang as Lang];
  const [phase, setPhase] = useState<Phase>("intro");
  const [over, setOver] = useState(false);
  const [explain, setExplain] = useState(false);
  const cv = useRef<HTMLCanvasElement | null>(null);
  const fns = useRef<{ step: PyFn; reset: PyFn } | null>(null);
  const keys = useRef({ l: false, r: false, f: false });
  const raf = useRef(0);
  const trRef = useRef({ score: t.score, wave: t.wave, over: t.over });
  trRef.current = { score: t.score, wave: t.wave, over: t.over };

  useEffect(() => { document.title = lang === "FR" ? "Space Defender — jeu Python | HCD" : "Space Defender — Python game | HCD"; }, [lang]);

  useEffect(() => {
    const kd = (e: KeyboardEvent, v: boolean) => {
      const k = e.key;
      let hit = true;
      if (k === "ArrowLeft" || k === "q" || k === "Q" || k === "a" || k === "A") keys.current.l = v;
      else if (k === "ArrowRight" || k === "d" || k === "D") keys.current.r = v;
      else if (k === " " || k === "Spacebar") keys.current.f = v;
      else hit = false;
      if (hit && phase === "play" && (k === " " || k.startsWith("Arrow"))) e.preventDefault();
    };
    const down = (e: KeyboardEvent) => kd(e, true);
    const up = (e: KeyboardEvent) => kd(e, false);
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [phase]);

  useEffect(() => {
    if (phase !== "play") return;
    const c = cv.current; const f = fns.current;
    if (!c || !f) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let last = performance.now(), acc = 0, tick = 0;
    const loop = (now: number) => {
      acc += Math.min(100, now - last); last = now;
      let frame: Frame | null = null;
      let n = 0;
      while (acc >= 1000 / 60 && n < 4) {
        const r = f.step(keys.current.l, keys.current.r, keys.current.f) as { toJs: () => Frame; destroy: () => void };
        frame = r.toJs(); r.destroy();
        acc -= 1000 / 60; n++; tick++;
      }
      if (frame) {
        draw(ctx, frame, tick, trRef.current);
        setOver((o) => (frame![0][5] === 1) !== o ? frame![0][5] === 1 : o);
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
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
      fns.current = { step: p.globals.get("mettre_a_jour"), reset: p.globals.get("nouveau_jeu") };
      setOver(false);
      setPhase("play");
    } catch {
      setPhase("error");
    }
  }

  function again() { fns.current?.reset(); setOver(false); }
  const hold = (k: "l" | "r" | "f", v: boolean) => () => { keys.current[k] = v; };

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick sp-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="sp-two">
          <div className="st-card sp-card">
            {phase !== "play" && (
              <div className="sp-intro">
                <p>{t.intro}</p>
                <button type="button" className="sp-btn go" disabled={phase === "loading"} onClick={start}>{phase === "loading" ? t.loading : t.start}</button>
                {phase === "error" && <p style={{ color: "#f87171", marginTop: 14 }}>{t.err}</p>}
              </div>
            )}
            {phase === "play" && (
              <>
                <canvas ref={cv} width={W} height={H} className="sp-cv" aria-label="Space Defender" />
                <div className="sp-ctl">
                  <button type="button" className="sp-btn" aria-label="left"
                    onPointerDown={hold("l", true)} onPointerUp={hold("l", false)} onPointerLeave={hold("l", false)} onPointerCancel={hold("l", false)}>{t.left}</button>
                  <button type="button" className="sp-btn go" aria-label="fire"
                    onPointerDown={hold("f", true)} onPointerUp={hold("f", false)} onPointerLeave={hold("f", false)} onPointerCancel={hold("f", false)}>{t.fire}</button>
                  <button type="button" className="sp-btn" aria-label="right"
                    onPointerDown={hold("r", true)} onPointerUp={hold("r", false)} onPointerLeave={hold("r", false)} onPointerCancel={hold("r", false)}>{t.right}</button>
                </div>
                <div className="sp-ctl">
                  <span className="sp-pill">{t.k1}</span><span className="sp-pill">{t.k2}</span>
                  {over && <button type="button" className="sp-btn go" onClick={again}>{t.again}</button>}
                  <a className="sp-pill" href="/jeu">{t.other}</a>
                </div>
              </>
            )}
          </div>
          <div className="st-card sp-card">
            <div className="sp-top"><span className="sp-pill">{t.codeT}</span><span className="sp-pill">{t.ro}</span></div>
            <pre className="sp-code" aria-label="Python" dangerouslySetInnerHTML={{ __html: CODE_HTML }} />
            <div className="sp-ctl" style={{ justifyContent: "flex-start" }}>
              <button type="button" className="sp-btn" onClick={() => setExplain(!explain)}>{explain ? t.hide : t.explain}</button>
            </div>
            {explain && (
              <ul className="sp-exp">{[t.e1, t.e2, t.e3, t.e4].map((e) => <li key={e[0]}><b>{e[0]}</b> {e[1]}</li>)}</ul>
            )}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
