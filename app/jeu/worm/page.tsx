"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../../_site/chrome";

// Python execute dans le navigateur grace a Pyodide (charge seulement au clic).
const PYO_BASE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";
const W = 760;
const H = 420;
const WORLD_W = 1600;
const WORLD_H = 1000;

const PY = `import math, random

LARGEUR, HAUTEUR = 1600, 1000
VUE_L, VUE_H = 760, 420
NOMS = ["Virus-X", "Bot-Rose", "Trojan", "Worm-7", "Ransom", "Spam", "Phish", "Botnet"]
record = 0
jeu = {}

def rayon(ver):
    return 7 + min(9, ver["longueur"] / 14)

def nouveau_ver(x, y, couleur, nom, bot):
    angle = random.uniform(0, 6.28)
    corps = [[x - math.cos(angle) * i * 3, y - math.sin(angle) * i * 3] for i in range(30)]
    return {"x": x, "y": y, "angle": angle, "cible": angle, "longueur": 10.0,
            "couleur": couleur, "nom": nom, "bot": bot, "turbo": False,
            "corps": corps, "but": None}

def nouveau_bit(x=None, y=None):
    if x is None:
        x, y = random.uniform(30, LARGEUR - 30), random.uniform(30, HAUTEUR - 30)
    return [x, y, random.randint(0, 4), 1]

def nouveau_bot(i):
    while True:
        x, y = random.uniform(150, LARGEUR - 150), random.uniform(150, HAUTEUR - 150)
        if abs(x - LARGEUR / 2) > 250 or abs(y - HAUTEUR / 2) > 250:
            return nouveau_ver(x, y, 1 + i % 7, NOMS[i], True)

def nouveau_jeu():
    jeu.clear()
    jeu["joueur"] = nouveau_ver(LARGEUR / 2, HAUTEUR / 2, 0, "Toi", False)
    jeu["bots"] = [nouveau_bot(i) for i in range(8)]
    jeu["bits"] = [nouveau_bit() for _ in range(180)]
    jeu["etat"] = 0
    jeu["protege"] = 150

def tourner(ver):
    ecart = (ver["cible"] - ver["angle"] + math.pi) % (2 * math.pi) - math.pi
    ver["angle"] += max(-0.12, min(0.12, ecart))

def avancer(ver):
    pas = 2 if ver["turbo"] and ver["longueur"] > 10 else 1
    for _ in range(pas):
        ver["x"] += math.cos(ver["angle"]) * 3
        ver["y"] += math.sin(ver["angle"]) * 3
        ver["corps"].insert(0, [ver["x"], ver["y"]])
    del ver["corps"][int(ver["longueur"] * 3):]
    if pas == 2:
        ver["longueur"] -= 0.04

def manger(ver):
    limite = (rayon(ver) + 10) ** 2
    for b in jeu["bits"][:]:
        if (b[0] - ver["x"]) ** 2 + (b[1] - ver["y"]) ** 2 < limite:
            jeu["bits"].remove(b)
            ver["longueur"] += b[3] * 0.5
            if len(jeu["bits"]) < 180:
                jeu["bits"].append(nouveau_bit())

def touche_autre(ver, tous):
    for o in tous:
        if o is ver:
            continue
        limite = (rayon(ver) + rayon(o)) ** 2 * 0.4
        for p in o["corps"][::3]:
            if (ver["x"] - p[0]) ** 2 + (ver["y"] - p[1]) ** 2 < limite:
                return True
    return False

def mort(ver):
    for p in ver["corps"][::6]:
        jeu["bits"].append(nouveau_bit(p[0] + random.uniform(-8, 8), p[1] + random.uniform(-8, 8)))
        jeu["bits"][-1][3] = 2

def penser(bot, tous):
    if bot["but"] is None or random.random() < 0.08:
        proches = [b for b in jeu["bits"]
                   if abs(b[0] - bot["x"]) < 300 and abs(b[1] - bot["y"]) < 300]
        if proches:
            b = min(proches, key=lambda b: (b[0] - bot["x"]) ** 2 + (b[1] - bot["y"]) ** 2)
            bot["but"] = [b[0], b[1]]
        else:
            bot["but"] = [random.uniform(100, LARGEUR - 100), random.uniform(100, HAUTEUR - 100)]
    cible = math.atan2(bot["but"][1] - bot["y"], bot["but"][0] - bot["x"])
    if bot["x"] < 90 or bot["x"] > LARGEUR - 90 or bot["y"] < 90 or bot["y"] > HAUTEUR - 90:
        cible = math.atan2(HAUTEUR / 2 - bot["y"], LARGEUR / 2 - bot["x"])
    devant = {"x": bot["x"] + math.cos(bot["angle"]) * 45,
              "y": bot["y"] + math.sin(bot["angle"]) * 45,
              "longueur": bot["longueur"]}
    if touche_autre(devant, [o for o in tous if o is not bot]):
        cible = bot["angle"] + 1.3
    bot["cible"] = cible

def mettre_a_jour(angle, turbo):
    global record
    if jeu["etat"] == 0:
        joueur = jeu["joueur"]
        joueur["cible"] = angle
        joueur["turbo"] = turbo
        tous = [joueur] + jeu["bots"]
        for bot in jeu["bots"]:
            penser(bot, tous)
        for v in tous:
            tourner(v)
            avancer(v)
            manger(v)
        jeu["protege"] = max(0, jeu["protege"] - 1)
        morts = []
        for v in tous:
            mur = v["x"] < 0 or v["x"] > LARGEUR or v["y"] < 0 or v["y"] > HAUTEUR
            if (mur or touche_autre(v, tous)) and not (v is joueur and jeu["protege"] > 0):
                morts.append(v)
        for v in morts:
            mort(v)
            if v is joueur:
                jeu["etat"] = 1
                record = max(record, int(v["longueur"]))
            else:
                jeu["bots"][jeu["bots"].index(v)] = nouveau_bot(NOMS.index(v["nom"]))
    return dessin()

def dessin():
    joueur = jeu["joueur"]
    tous = [joueur] + jeu["bots"]
    vers = []
    for v in tous:
        if v is joueur and jeu["etat"] == 1:
            continue
        vers.append([v["couleur"], rayon(v), v["corps"][::3], v["angle"], 1 if v is joueur else 0])
    bits = [[b[0], b[1], b[2]] for b in jeu["bits"]
            if abs(b[0] - joueur["x"]) < VUE_L / 2 + 20 and abs(b[1] - joueur["y"]) < VUE_H / 2 + 20]
    classement = sorted([[v["nom"], int(v["longueur"]), 1 if v is joueur else 0] for v in tous],
                        key=lambda e: -e[1])[:4]
    hud = [int(joueur["longueur"]), record, jeu["etat"], 1 if joueur["turbo"] else 0]
    return [hud, [joueur["x"], joueur["y"]], vers, bits, classement]

nouveau_jeu()
`;

type PyFn = (...a: unknown[]) => unknown;
type PyodideT = { runPython: (c: string) => unknown; globals: { get: (n: string) => PyFn } };
declare global { interface Window { loadPyodide?: (o: { indexURL: string }) => Promise<PyodideT>; } }

const CSS = `
.wm-k{color:#22d3ee!important}
.wm-two{display:grid;grid-template-columns:1.25fr .75fr;gap:18px;margin:8px 0 30px}
.wm-card{padding:14px!important;animation:wm-in .5s ease both}
.wm-cv{display:block;width:100%;height:auto;border-radius:12px;background:#040b16;border:1px solid var(--line);touch-action:none;cursor:crosshair}
.wm-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.wm-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:5px 12px;font-size:.78rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none}
.wm-btn{border:1px solid #22d3ee;border-radius:999px;padding:10px 22px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.92rem;text-decoration:none;display:inline-block}
.wm-btn:hover{box-shadow:0 0 14px rgba(34,211,238,.35)}.wm-btn:disabled{opacity:.6;cursor:wait}
.wm-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.wm-ctl{display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap;align-items:center}
.wm-ctl button{user-select:none;-webkit-user-select:none;touch-action:none}
.wm-intro{text-align:center;padding:40px 12px}
.wm-intro p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 16px}
.wm-code{margin:0;font-family:Consolas,Menlo,monospace;font-size:.68rem;line-height:1.6;color:var(--fg);white-space:pre;overflow:auto;max-height:560px;background:rgba(4,11,22,.55);border:1px solid var(--line);border-radius:14px;padding:12px}
.wm-code .c{color:#64748b}.wm-code .s{color:#fbbf24}.wm-code .k{color:#7dd3fc}.wm-code .f{color:#a5b4fc}.wm-code .n{color:#34d399}
.wm-code .hl{display:inline-block;width:calc(100% + 24px);margin:0 -12px;padding:0 12px;background:rgba(34,211,238,.16);border-left:3px solid #22d3ee;box-sizing:border-box}
.wm-exp{margin:10px 0 0;padding-left:18px;font-size:.84rem;color:var(--mut);line-height:1.55}
.wm-exp li{margin:5px 0}.wm-exp b{color:var(--fg)}
@keyframes wm-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.wm-two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.wm-card{animation:none}}
`;

const TX = {
  FR: {
    kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Data Worm : ", h1b: "mange les données",
    lead: "Guide ton ver, mange les bits de données et deviens le plus long ! Un jeu écrit en Python qui tourne dans ton navigateur.",
    intro: "La souris (ou ton doigt) guide le ver. Clic maintenu ou ESPACE : turbo. Évite le pare-feu rouge et les autres vers : si ta tête les touche, c'est perdu ! Le premier lancement charge Python (environ 10 Mo).",
    start: "▶ Lancer le jeu", loading: "Chargement de Python…", err: "Impossible de charger Python. Vérifie ta connexion internet et réessaie.",
    k1: "🖱️ souris ou doigt : diriger", k2: "ESPACE : turbo", turbo: "⚡ Turbo", again: "↻ Rejouer", other: "← Autres jeux",
    len: "Longueur", rec: "Record", rank: "CLASSEMENT", over: "PERDU !", codeT: "🐍 LE CODE PYTHON", ro: "Lecture seule", explain: "📖 Expliquer ce code", hide: "Masquer l'explication",
    e1: ["ver[\"angle\"] += max(-0.12, min(0.12, ecart))", "le ver tourne doucement vers la souris, sans demi-tour brutal."], e2: ["ver[\"corps\"].insert(0, [x, y])", "à chaque pas, un point s'ajoute à la tête : la queue suit le même chemin."], e3: ["ver[\"longueur\"] += b[3] * 0.5", "manger un bit fait grandir le ver."], e4: ["mort(ver)", "un ver qui meurt laisse des bits à manger."],
  },
  EN: {
    kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Data Worm: ", h1b: "eat the data",
    lead: "Steer your worm, eat data bits and become the longest! A game written in Python that runs in your browser.",
    intro: "The mouse (or your finger) steers the worm. Hold click or SPACE: turbo. Avoid the red firewall and the other worms: if your head touches them, you lose! The first launch loads Python (about 10 MB).",
    start: "▶ Start the game", loading: "Loading Python…", err: "Could not load Python. Check your internet connection and try again.",
    k1: "🖱️ mouse or finger: steer", k2: "SPACE: turbo", turbo: "⚡ Turbo", again: "↻ Play again", other: "← Other games",
    len: "Length", rec: "Best", rank: "RANKING", over: "GAME OVER!", codeT: "🐍 THE PYTHON CODE", ro: "Read only", explain: "📖 Explain this code", hide: "Hide the explanation",
    e1: ["ver[\"angle\"] += max(-0.12, min(0.12, ecart))", "the worm turns smoothly towards the mouse, no sudden U-turn."], e2: ["ver[\"corps\"].insert(0, [x, y])", "at each step a point is added at the head: the tail follows the same path."], e3: ["ver[\"longueur\"] += b[3] * 0.5", "eating a bit makes the worm grow."], e4: ["mort(ver)", "a worm that dies leaves bits to eat."],
  },
} as const;

function colorize(src: string): string {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.split("\n").map((ln) => {
    const hl = ln.includes('ver["longueur"] += b[3]');
    let h = ln
      .replace(/(#.*)$/, '<span class="c">$1</span>')
      .replace(/("[^"]*")/g, '<span class="s">$1</span>')
      .replace(/\b(def|for|in|if|not|return|import|while|continue|global|is|or|and|else)\b/g, '<span class="k">$1</span>')
      .replace(/\b(max|min|len|abs|range|sorted|math|random|cos|sin|atan2|insert|remove|append|clear|index|uniform|randint)\b/g, '<span class="f">$1</span>')
      .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="n">$1</span>');
    if (hl) h = '<span class="hl">' + h + "</span>";
    return h;
  }).join("\n");
}
const CODE_HTML = colorize(PY);

const PAL = ["#22d3ee", "#f472b6", "#a78bfa", "#34d399", "#fbbf24", "#f87171", "#60a5fa", "#fb923c"];
type Hud = [number, number, number, number];
type Frame = [Hud, [number, number], [number, number, [number, number][], number, number][], [number, number, number][], [string, number, number][]];

type Tr = { len: string; rec: string; rank: string; over: string };

function draw(ctx: CanvasRenderingContext2D, f: Frame, tr: Tr) {
  const [hud, cam, vers, bits, rank] = f;
  const ox = W / 2 - cam[0], oy = H / 2 - cam[1];
  ctx.fillStyle = "#040b16"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#0d2a4a"; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = Math.floor((cam[0] - W / 2) / 80) * 80; x < cam[0] + W / 2; x += 80) { ctx.moveTo(x + ox, 0); ctx.lineTo(x + ox, H); }
  for (let y = Math.floor((cam[1] - H / 2) / 80) * 80; y < cam[1] + H / 2; y += 80) { ctx.moveTo(0, y + oy); ctx.lineTo(W, y + oy); }
  ctx.stroke();
  ctx.strokeStyle = "#f87171"; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.strokeRect(ox, oy, WORLD_W, WORLD_H); ctx.setLineDash([]);
  for (const [x, y, c] of bits) {
    ctx.fillStyle = PAL[(c + 2) % 8]; ctx.beginPath(); ctx.arc(x + ox, y + oy, 4, 0, Math.PI * 2); ctx.fill();
  }
  for (const [col, r, pts, ang] of vers) {
    const color = PAL[col % 8];
    for (let i = pts.length - 1; i >= 0; i--) {
      const rr = r * (1 - 0.3 * (i / Math.max(1, pts.length)));
      ctx.globalAlpha = 1 - 0.35 * (i / Math.max(1, pts.length));
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(pts[i][0] + ox, pts[i][1] + oy, rr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    const hx = pts[0][0] + ox, hy = pts[0][1] + oy;
    for (const s of [-1, 1]) {
      const ex = hx + Math.cos(ang) * r * 0.45 - Math.sin(ang) * r * 0.5 * s;
      const ey = hy + Math.sin(ang) * r * 0.45 + Math.cos(ang) * r * 0.5 * s;
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ex, ey, r * 0.32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#040b16"; ctx.beginPath(); ctx.arc(ex + Math.cos(ang) * 1.6, ey + Math.sin(ang) * 1.6, r * 0.15, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.font = "16px Consolas, Menlo, monospace"; ctx.textAlign = "left";
  ctx.fillStyle = "#fbbf24"; ctx.fillText(tr.len + " " + hud[0], 14, 26);
  ctx.fillStyle = "#7fa8c9"; ctx.font = "12px Consolas, Menlo, monospace"; ctx.fillText(tr.rec + " " + hud[1], 14, 44);
  ctx.fillStyle = "rgba(10,30,55,.8)"; ctx.fillRect(W - 168, 10, 158, 24 + rank.length * 18);
  ctx.fillStyle = "#22d3ee"; ctx.fillText(tr.rank, W - 158, 28);
  rank.forEach((e, i) => { ctx.fillStyle = e[2] ? "#22d3ee" : "#cbd5e1"; ctx.fillText(`${i + 1}. ${e[0]}`.padEnd(13) + e[1], W - 158, 46 + i * 18); });
  if (hud[3]) { ctx.fillStyle = "#fbbf24"; ctx.textAlign = "center"; ctx.fillText("⚡ TURBO", W / 2, H - 14); }
  if (hud[2] === 1) {
    ctx.fillStyle = "rgba(4,11,22,.72)"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#f87171"; ctx.font = "bold 42px Consolas, Menlo, monospace"; ctx.textAlign = "center"; ctx.fillText(tr.over, W / 2, H / 2 - 6);
    ctx.fillStyle = "#fbbf24"; ctx.font = "20px Consolas, Menlo, monospace"; ctx.fillText(tr.len + " " + hud[0] + " · " + tr.rec + " " + hud[1], W / 2, H / 2 + 30);
  }
}

type Phase = "intro" | "loading" | "play" | "error";

export default function WormPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TX[lang as Lang];
  const [phase, setPhase] = useState<Phase>("intro");
  const [over, setOver] = useState(false);
  const [explain, setExplain] = useState(false);
  const cv = useRef<HTMLCanvasElement | null>(null);
  const fns = useRef<{ step: PyFn; reset: PyFn } | null>(null);
  const ctl = useRef({ ang: 0, turbo: false, l: false, r: false });
  const raf = useRef(0);
  const trRef = useRef<Tr>({ len: t.len, rec: t.rec, rank: t.rank, over: t.over });
  trRef.current = { len: t.len, rec: t.rec, rank: t.rank, over: t.over };

  useEffect(() => { document.title = lang === "FR" ? "Data Worm — jeu Python | HCD" : "Data Worm — Python game | HCD"; }, [lang]);

  useEffect(() => {
    const on = (e: KeyboardEvent, v: boolean) => {
      const k = e.key; let hit = true;
      if (k === "ArrowLeft" || k === "q" || k === "Q" || k === "a" || k === "A") ctl.current.l = v;
      else if (k === "ArrowRight" || k === "d" || k === "D") ctl.current.r = v;
      else if (k === " " || k === "Spacebar") ctl.current.turbo = v;
      else hit = false;
      if (hit && phase === "play" && (k === " " || k.startsWith("Arrow"))) e.preventDefault();
    };
    const down = (e: KeyboardEvent) => on(e, true);
    const up = (e: KeyboardEvent) => on(e, false);
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [phase]);

  useEffect(() => {
    if (phase !== "play") return;
    const c = cv.current; const f = fns.current;
    if (!c || !f) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let last = performance.now(), acc = 0;
    const loop = (now: number) => {
      acc += Math.min(100, now - last); last = now;
      let frame: Frame | null = null; let n = 0;
      while (acc >= 1000 / 60 && n < 3) {
        if (ctl.current.l) ctl.current.ang -= 0.1;
        if (ctl.current.r) ctl.current.ang += 0.1;
        const r = f.step(ctl.current.ang, ctl.current.turbo) as { toJs: () => Frame; destroy: () => void };
        frame = r.toJs(); r.destroy();
        acc -= 1000 / 60; n++;
      }
      if (frame) {
        draw(ctx, frame, trRef.current);
        const lost = frame[0][2] === 1;
        setOver((o) => (o !== lost ? lost : o));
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

  function aim(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = cv.current; if (!c) return;
    const b = c.getBoundingClientRect();
    const x = ((e.clientX - b.left) / b.width) * W - W / 2;
    const y = ((e.clientY - b.top) / b.height) * H - H / 2;
    if (Math.abs(x) + Math.abs(y) > 6) ctl.current.ang = Math.atan2(y, x);
  }

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick wm-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="wm-two">
          <div className="st-card wm-card">
            {phase !== "play" && (
              <div className="wm-intro">
                <p>{t.intro}</p>
                <button type="button" className="wm-btn go" disabled={phase === "loading"} onClick={start}>{phase === "loading" ? t.loading : t.start}</button>
                {phase === "error" && <p style={{ color: "#f87171", marginTop: 14 }}>{t.err}</p>}
              </div>
            )}
            {phase === "play" && (
              <>
                <canvas ref={cv} width={W} height={H} className="wm-cv" aria-label="Data Worm"
                  onPointerMove={aim} onPointerDown={(e) => { aim(e); ctl.current.turbo = true; }}
                  onPointerUp={() => { ctl.current.turbo = false; }} onPointerLeave={() => { ctl.current.turbo = false; }} onPointerCancel={() => { ctl.current.turbo = false; }} />
                <div className="wm-ctl">
                  <button type="button" className="wm-btn go" aria-label="turbo"
                    onPointerDown={() => { ctl.current.turbo = true; }} onPointerUp={() => { ctl.current.turbo = false; }} onPointerLeave={() => { ctl.current.turbo = false; }} onPointerCancel={() => { ctl.current.turbo = false; }}>{t.turbo}</button>
                  {over && <button type="button" className="wm-btn go" onClick={again}>{t.again}</button>}
                  <a className="wm-pill" href="/jeu">{t.other}</a>
                </div>
                <div className="wm-ctl"><span className="wm-pill">{t.k1}</span><span className="wm-pill">{t.k2}</span></div>
              </>
            )}
          </div>
          <div className="st-card wm-card">
            <div className="wm-top"><span className="wm-pill">{t.codeT}</span><span className="wm-pill">{t.ro}</span></div>
            <pre className="wm-code" aria-label="Python" dangerouslySetInnerHTML={{ __html: CODE_HTML }} />
            <div className="wm-ctl" style={{ justifyContent: "flex-start" }}>
              <button type="button" className="wm-btn" onClick={() => setExplain(!explain)}>{explain ? t.hide : t.explain}</button>
            </div>
            {explain && (
              <ul className="wm-exp">{[t.e1, t.e2, t.e3, t.e4].map((e) => <li key={e[0]}><b>{e[0]}</b> {e[1]}</li>)}</ul>
            )}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
