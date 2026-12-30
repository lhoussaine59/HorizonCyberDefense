"use client";

import { useEffect, useId, useRef, useState } from "react";

type Lang = "FR" | "EN";
type Vals = { cpu: number; ram: number; al: number; rows: [number, number][] };

const BASE: [number, number][] = [[32, 48], [78, 86], [96, 92], [35, 41], [18, 37]];
const START: Vals = { cpu: 43, ram: 55, al: 2, rows: BASE };
const HOSTS = ["srv-web-01", "srv-db-01", "srv-backup-01", "fw-edge-01", "sw-core-01"];

const T = {
  FR: {
    kick: "02 / POURQUOI NOUS CHOISIR", h1a: "Votre sécurité, ", h1b: "notre priorité.",
    intro1: "Une approche ", intro2: "humaine et technique", intro3: " pour transformer la complexité cyber en décisions claires. Cybersécurité, Cloud & Data réunis, pour avancer sereinement.",
    demo: "Données de démonstration", title: "SUPERVISION", titleB: "RÉSEAU",
    cpu: "CPU moyen", ram: "RAM moyenne", up: "Disponibilité 24 h", al: "Alertes actives",
    cols: ["Hôte", "Rôle", "CPU", "RAM", "Statut"], roles: ["Serveur web", "Base de données", "Sauvegarde", "Pare-feu", "Commutateur"],
    f: [["VISIBILITÉ", "360°"], ["SURVEILLANCE", "SOC"], ["APPROCHE", "PROACTIVE"]],
    cards: [
      ["☁", "Cloud, Kubernetes & Virtualisation", "Des compétences en cloud hybride, conteneurisation, Kubernetes et virtualisation pour concevoir, administrer et sécuriser des infrastructures modernes.", ["Cloud hybride", "Kubernetes", "Virtualisation"]],
      ["◉", "Détection & Réponse aux Incidents", "Une expertise en SOC, SIEM et analyse réseau pour identifier les anomalies, détecter les intrusions et améliorer la réponse aux incidents.", ["SOC", "SIEM", "Analyse réseau"]],
      ["🗄", "Protection & Récupération des Données", "Des compétences en sauvegarde, récupération de fichiers, restauration de systèmes et sécurisation des supports de stockage.", ["Sauvegarde", "Récupération", "Restauration"]],
      ["✦", "Expertise & Solutions Informatiques", "Un accompagnement personnalisé en systèmes, réseaux, cloud et cybersécurité pour répondre aux défis techniques et sécuritaires des organisations.", ["Systèmes", "Réseaux", "Cloud", "Cybersécurité"]],
    ],
  },
  EN: {
    kick: "02 / WHY CHOOSE US", h1a: "Your security, ", h1b: "our priority.",
    intro1: "A ", intro2: "human and technical", intro3: " approach to turn cyber complexity into clear decisions. Cybersecurity, Cloud & Data together, to move forward with confidence.",
    demo: "Demo data", title: "NETWORK", titleB: "MONITORING",
    cpu: "Average CPU", ram: "Average RAM", up: "24 h availability", al: "Active alerts",
    cols: ["Host", "Role", "CPU", "RAM", "Status"], roles: ["Web server", "Database", "Backup", "Firewall", "Switch"],
    f: [["VISIBILITY", "360°"], ["MONITORING", "SOC"], ["APPROACH", "PROACTIVE"]],
    cards: [
      ["☁", "Cloud, Kubernetes & Virtualisation", "Hybrid cloud, containerisation, Kubernetes and virtualisation skills to design, administer and secure modern infrastructures.", ["Hybrid cloud", "Kubernetes", "Virtualisation"]],
      ["◉", "Detection & Incident Response", "SOC, SIEM and network analysis expertise to spot anomalies, detect intrusions and improve incident response.", ["SOC", "SIEM", "Network analysis"]],
      ["🗄", "Data Protection & Recovery", "Backup, file recovery, system restoration and storage media security skills.", ["Backup", "Recovery", "Restoration"]],
      ["✦", "IT Expertise & Solutions", "Tailored support across systems, networks, cloud and cybersecurity to meet organisations' technical and security challenges.", ["Systems", "Networks", "Cloud", "Cybersecurity"]],
    ],
  },
} as const;

const status = (c: number, m: number): "cr" | "wa" | "ok" => (c >= 90 || m >= 90 ? "cr" : c >= 75 || m >= 80 ? "wa" : "ok");
const LABEL = { cr: "CRITICAL", wa: "WARNING", ok: "OK" } as const;
const BIN = "1010 01100110 10011001 11001100 00110011 01010101 10101010 01100110 10011001 11001100 00110011 01010101 ";

function Dash({ v, lang }: { v: Vals; lang: Lang }) {
  const t = T[lang];
  const gid = useId().replace(/:/g, "");
  return (
    <div className="sv sv-in" aria-hidden="true">
      <div className="sv-h"><b>{t.title} <em>{t.titleB}</em></b><span>{t.demo}</span></div>
      <div className="sv-ban">
        <div className="sv-bin a">{BIN.repeat(2)}</div><div className="sv-bin b">{BIN.repeat(2)}</div><div className="sv-bin c">{BIN.repeat(2)}</div>
        <div className="sv-rad o" /><div className="sv-rad" />
        <svg className="sv-sh" viewBox="0 0 64 72">
          <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2fd4ff" /><stop offset="1" stopColor="#0a5fe0" /></linearGradient></defs>
          <path d="M32 3 58 13v22c0 17-11 28-26 34C17 63 6 52 6 35V13z" fill="#06284f" stroke={"url(#" + gid + ")"} strokeWidth="3" />
          <text x="32" y="41" textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize="15" fill="#2fd4ff">HCD</text>
        </svg>
      </div>
      <div className="sv-st">
        <div className="sv-s"><small>{t.cpu}</small><b>{v.cpu} %</b><div className="sv-bar"><i style={{ width: v.cpu + "%", background: "#2fd4ff" }} /></div></div>
        <div className="sv-s"><small>{t.ram}</small><b>{v.ram} %</b><div className="sv-bar"><i style={{ width: v.ram + "%", background: "#2fd4ff" }} /></div></div>
        <div className="sv-s"><small>{t.up}</small><b>{lang === "FR" ? "99,2" : "99.2"} %</b><div className="sv-bar"><i style={{ width: "99%", background: "#34d399" }} /></div></div>
        <div className="sv-s"><small>{t.al}</small><b>{v.al}</b><div className="sv-bar"><i style={{ width: v.al * 20 + "%", background: "linear-gradient(90deg,#fbbf24,#f43f5e)" }} /></div></div>
      </div>
      <div className="sv-tb">
        <div className="sv-r">{t.cols.map((c) => <span key={c}>{c}</span>)}</div>
        {HOSTS.map((h, i) => {
          const [c, m] = v.rows[i];
          const k = status(c, m);
          return (
            <div className="sv-r" key={h}><code>{h}</code><span>{t.roles[i]}</span><span>{c} %</span><span>{m} %</span><span><i className={"sv-p " + k}>{LABEL[k]}</i></span></div>
          );
        })}
      </div>
      <div className="sv-ft">{t.f.map((f) => <div className="sv-f" key={f[0]}><small>{f[0]}</small><b>{f[1]}</b></div>)}</div>
    </div>
  );
}

const rnd = (a: number, b: number) => Math.round(a + Math.random() * (b - a));

const CSS = `
.wh{position:relative;overflow:hidden;background:radial-gradient(ellipse 700px 420px at 50% 100%,rgba(92,60,200,.5),transparent 70%),radial-gradient(ellipse 600px 300px at 50% 0%,rgba(47,60,200,.3),transparent 70%),#030b1c;color:#e6f4ff;padding:56px 20px 64px}
.wh-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(47,212,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(47,212,255,.07) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse at center,#000 40%,transparent 95%);mask-image:radial-gradient(ellipse at center,#000 40%,transparent 95%);pointer-events:none}
.wh-in{position:relative;max-width:1200px;margin:0 auto;text-align:center}
.wh-k{letter-spacing:.3em;font-weight:800;font-size:12px;color:#2fd4ff;font-family:Consolas,monospace}
.wh h2{font-size:clamp(2rem,4.6vw,2.9rem);line-height:1.12;margin:12px 0 10px;font-weight:700}
.wh h2 b{background:linear-gradient(90deg,#2fd4ff,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent}
.wh-s{color:#a9c4dd;font-size:15px;margin:0 auto;max-width:860px;line-height:1.6}.wh-s b{color:#fff}
.wh-stw{position:relative;margin:26px auto 8px;width:100%;max-width:1180px}
.wh-stage{position:absolute;left:0;top:0;transform-origin:0 0}
.wh-d{position:absolute;background:#0a0f1c;overflow:hidden}
.wh-d .sv{position:absolute;left:0;top:0;transform-origin:0 0}
.wh-mon{border:7px solid #11182a;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.6),0 0 40px rgba(47,212,255,.18)}
.wh-lap{border:6px solid #1a2238;border-radius:10px 10px 0 0;box-shadow:0 0 30px rgba(47,212,255,.15)}
.wh-tab{border:6px solid #1a2238;border-radius:14px;box-shadow:0 20px 40px rgba(0,0,0,.6),0 0 30px rgba(47,212,255,.2)}
.wh-ph{border:5px solid #1a2238;border-radius:20px;box-shadow:0 20px 40px rgba(0,0,0,.6),0 0 30px rgba(139,92,246,.3)}
.wh-x{position:absolute;background:linear-gradient(#10172a,#070b16)}
.wh-demo{color:#7d97b3;font-size:11px;font-family:Consolas,monospace;margin:4px 0 22px}
.wh-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;text-align:left}
@media (max-width:1000px){.wh-cards{grid-template-columns:1fr 1fr}}
@media (max-width:600px){.wh-cards{grid-template-columns:1fr}}
.wh-c{border:1px solid #1d4f80;background:rgba(10,29,54,.82);border-radius:16px;padding:14px 16px}
.wh-c:first-child{border-color:#2fd4ff;box-shadow:0 0 16px rgba(47,212,255,.2)}
.wh-c b{display:flex;gap:9px;align-items:center;font-size:14px;line-height:1.25;margin-bottom:8px}
.wh-c b i{font-style:normal;flex:none;width:30px;height:30px;border-radius:999px;border:1px solid #2fd4ff;color:#2fd4ff;display:flex;align-items:center;justify-content:center;font-size:14px}
.wh-c p{margin:0 0 10px;font-size:12px;line-height:1.55;color:#9bb7d3}
.wh-c em{display:inline-block;font-style:normal;font-size:10.5px;border:1px solid #1d4f80;border-radius:999px;padding:3px 10px;margin:0 5px 5px 0}
` + `.sv{width:595px;height:484px;background:linear-gradient(#0b2547,#071a35);border:1px solid #1d4f80;border-radius:6px;padding:16px 20px;font-family:Inter,Segoe UI,Arial,sans-serif;color:#e6f4ff;position:relative;overflow:hidden}
.sv *{box-sizing:border-box}
.sv-h{display:flex;justify-content:space-between;font-family:Consolas,monospace;font-size:11px;letter-spacing:.06em;margin-bottom:10px}
.sv-h b{font-weight:800}.sv-h em{font-style:normal;color:#2fd4ff}.sv-h span{color:#9bb7d3;font-size:10px}
.sv-ban{position:relative;height:130px;border-radius:8px;background:#06142b;overflow:hidden;margin-bottom:10px}
.sv-bin{position:absolute;left:0;white-space:nowrap;font-family:Consolas,monospace;font-size:11px;color:#2d8fb5;opacity:.7;letter-spacing:.14em}
.sv-bin.a{top:10px;animation:svL 22s linear infinite}.sv-bin.b{top:56px;animation:svR 26s linear infinite}.sv-bin.c{top:104px;animation:svL 30s linear infinite}
@keyframes svL{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes svR{from{transform:translateX(-50%)}to{transform:translateX(0)}}
.sv-rad{position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:1px dashed rgba(47,212,255,.55);animation:svRot 14s linear infinite}
.sv-rad:before{content:"";position:absolute;left:50%;top:-4px;width:7px;height:7px;margin-left:-3px;border-radius:50%;background:#2fd4ff;box-shadow:0 0 8px #2fd4ff}
.sv-rad.o{width:178px;height:178px;margin:-89px 0 0 -89px;border-color:rgba(139,92,246,.45);animation-duration:22s;animation-direction:reverse}
.sv-rad.o:before{background:#8b5cf6;box-shadow:0 0 8px #8b5cf6}
@keyframes svRot{to{transform:rotate(360deg)}}
.sv-sh{position:absolute;left:50%;top:50%;width:64px;height:72px;margin:-36px 0 0 -32px;animation:svPulse 3.2s ease-in-out infinite}
@keyframes svPulse{0%,100%{filter:drop-shadow(0 0 8px rgba(47,212,255,.7))}50%{filter:drop-shadow(0 0 20px rgba(47,212,255,1))}}
.sv-st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
.sv-s{border:1px solid #1d4f80;background:#0a1d36;border-radius:7px;padding:7px 9px}
.sv-s small{display:block;color:#9bb7d3;font-size:9px}.sv-s b{display:block;font-family:Consolas,monospace;font-size:14px;margin:2px 0 5px}
.sv-bar{height:4px;border-radius:9px;background:#12304f;overflow:hidden}.sv-bar i{display:block;height:100%;border-radius:9px;transition:width .8s ease}
.sv-tb{background:#06142b;border-radius:7px;padding:4px 10px;margin-bottom:10px}
.sv-r{display:grid;grid-template-columns:1.1fr 1.4fr .5fr .5fr .8fr;align-items:center;font-size:10.5px;height:25px;border-top:1px solid #12304f}
.sv-r:first-child{border-top:0;color:#9bb7d3;font-size:9px;font-weight:700;letter-spacing:.05em;height:22px}
.sv-r code{font-family:Consolas,monospace;font-weight:700}
.sv-r span:nth-child(3),.sv-r span:nth-child(4){text-align:right;padding-right:14px}
.sv-p{display:inline-block;width:fit-content;border-radius:4px;font-size:8.5px;font-weight:800;padding:2px 8px;color:#031018;transition:background .5s}
.sv-p.ok{background:#34d399}.sv-p.wa{background:#fbbf24}.sv-p.cr{background:#f43f5e;color:#fff}
.sv-ft{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sv-f{border:1px solid #1d4f80;border-radius:7px;padding:8px 10px;background:#06142b}.sv-f small{display:block;font-size:8.5px;letter-spacing:.1em;color:#9bb7d3;font-family:Consolas,monospace}.sv-f b{font-size:15px;color:#2fd4ff;font-family:Consolas,monospace}
.sv-in{animation:svIn .7s ease both}
@keyframes svIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.sv-bin,.sv-rad,.sv-sh,.sv-in{animation:none}.sv-bar i{transition:none}}
`;

export default function HcdSupervision({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [v, setV] = useState<Vals>(START);
  const [w, setW] = useState(1180);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth || 1180));
    ro.observe(el);
    setW(el.clientWidth || 1180);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = setInterval(() => {
      if (document.hidden) return;
      n++;
      setV({ cpu: rnd(38, 52), ram: rnd(52, 60), al: 2 + (n % 7 === 0 ? 1 : 0), rows: BASE.map(([c, m]) => [Math.max(5, Math.min(99, c + rnd(-4, 4))), Math.max(5, Math.min(99, m + rnd(-3, 3)))] as [number, number]) });
    }, 1100);
    return () => clearInterval(id);
  }, []);

  const narrow = w < 760;
  const SW = narrow ? 440 : 1180;
  const SH = narrow ? 400 : 430;
  const sc = Math.min(1, w / SW);
  const dev = (cls: string, x: number, y: number, ww: number, hh: number, k: number, extra?: number) => (
    <div className={"wh-d " + cls} style={{ left: x, top: y, width: ww, height: hh }}>
      <div className="sv-wrap" style={{ transform: "scale(" + k + ")", transformOrigin: "0 0", position: "absolute", left: 0, top: extra || 0 }}><Dash v={v} lang={lang} /></div>
    </div>
  );

  return (
    <div className="wh">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="wh-grid" />
      <div className="wh-in">
        <div className="wh-k">{t.kick}</div>
        <h2>{t.h1a}<b>{t.h1b}</b></h2>
        <p className="wh-s">{t.intro1}<b>{t.intro2}</b>{t.intro3}</p>
        <div className="wh-stw" ref={box} style={{ height: SH * sc }}>
          <div className="wh-stage" style={{ width: SW, height: SH, transform: "scale(" + sc + ")" }} role="img" aria-label={t.title + " " + t.titleB + " (" + t.demo + ")"}>
            {narrow ? (
              <>
                {dev("wh-mon", 0, 10, 440, 366, 0.71)}
                <div className="wh-x" style={{ left: 192, top: 376, width: 56, height: 14 }} />
              </>
            ) : (
              <>
                <div className="wh-x" style={{ left: 562, top: 381, width: 56, height: 30 }} />
                <div className="wh-x" style={{ left: 500, top: 408, width: 180, height: 12, borderRadius: "50% 50% 8px 8px" }} />
                {dev("wh-lap", 40, 140, 310, 252, 0.5)}
                <div className="wh-x" style={{ left: 10, top: 392, width: 370, height: 14, borderRadius: "0 0 18px 18px", background: "linear-gradient(#222b44,#0e1527)" }} />
                {dev("wh-mon", 370, 15, 440, 366, 0.71)}
                {dev("wh-tab", 835, 75, 190, 290, 0.5)}
                {dev("wh-ph", 1040, 190, 118, 230, 0.3)}
              </>
            )}
          </div>
        </div>
        <div className="wh-demo">{t.demo}</div>
        <div className="wh-cards">
          {t.cards.map((c) => (
            <div className="wh-c" key={c[1] as string}><b><i>{c[0]}</i>{c[1]}</b><p>{c[2]}</p>{(c[3] as readonly string[]).map((x) => <em key={x}>{x}</em>)}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
