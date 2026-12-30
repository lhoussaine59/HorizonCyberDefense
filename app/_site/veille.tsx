"use client";

import { useEffect, useState } from "react";

type Lang = "FR" | "EN";
type Tone = "warn" | "ok";
type Item = { fr: [string, string, string]; en: [string, string, string]; tone: Tone; src: string; url: string };

// Chiffres officiels, a mettre a jour quand un nouveau rapport sort. Tous les chiffres renvoient vers leur source.
const CYBER = "https://www.cybermalveillance.gouv.fr/medias/2026/03/CP-RA2026.pdf";
const CYBER_INFO = "https://www.cybermalveillance.gouv.fr/medias/2026/03/260218_TireAPart_A4_SCREEN.pdf";
const CYBER_RA = "https://www.vie-publique.fr/files/rapport/pdf/302708.pdf";
const ANSSI = "https://cyber.gouv.fr/actualites/panorama-de-la-cybermenace-2025/";
const ANSSI24 = "https://cyber.gouv.fr/sites/default/files/document/ANSSI_20250311_CP_Panorama_cybermenace_2024.pdf";

const ITEMS: Item[] = [
  { fr: ["Hameçonnage : ", "+70 %", " en 2025, 1re menace tous publics"], en: ["Phishing: ", "+70%", " in 2025, top threat for all audiences"], tone: "warn", src: "Cybermalveillance.gouv.fr", url: CYBER },
  { fr: ["Assistance en ligne 2025 : ", "504 000+", " demandes (+20 %)"], en: ["Online assistance 2025: ", "504,000+", " requests (+20%)"], tone: "warn", src: "Cybermalveillance.gouv.fr", url: CYBER },
  { fr: ["Fraude au virement : ", "+173 %", " en 2025 (tous publics)"], en: ["Wire-transfer fraud: ", "+173%", " in 2025 (all audiences)"], tone: "warn", src: "Cybermalveillance.gouv.fr", url: CYBER_INFO },
  { fr: ["Violations de données : ", "+107 %", " en 2025 (tous publics)"], en: ["Data breaches: ", "+107%", " in 2025 (all audiences)"], tone: "warn", src: "Cybermalveillance.gouv.fr", url: CYBER_INFO },
  { fr: ["Entreprises et associations : ", "+73 %", " de demandes d'assistance en 2025"], en: ["Businesses and associations: ", "+73%", " assistance requests in 2025"], tone: "warn", src: "Cybermalveillance.gouv.fr", url: CYBER_RA },
  { fr: ["Piratage de compte : ", "1re menace", " des entreprises (21 % des demandes)"], en: ["Account takeover: ", "top threat", " for businesses (21% of requests)"], tone: "warn", src: "Cybermalveillance.gouv.fr", url: CYBER_RA },
  { fr: ["ANSSI 2025 : ", "1 366 incidents", " traités (1 361 en 2024)"], en: ["ANSSI 2025: ", "1,366 incidents", " handled (1,361 in 2024)"], tone: "warn", src: "ANSSI", url: ANSSI },
  { fr: ["ANSSI 2025 : ", "3 586", " événements de sécurité traités (-18 %)"], en: ["ANSSI 2025: ", "3,586", " security events handled (-18%)"], tone: "ok", src: "ANSSI", url: ANSSI },
  { fr: ["Rançongiciels 2024 : ", "37 %", " des victimes connues de l'ANSSI sont des PME, TPE ou ETI"], en: ["Ransomware 2024: ", "37%", " of victims known to ANSSI are SMEs or mid-caps"], tone: "warn", src: "ANSSI", url: ANSSI24 },
  { fr: ["Cybermalveillance.gouv.fr : ", "5 millions+", " de visiteurs en 2025"], en: ["Cybermalveillance.gouv.fr: ", "5 million+", " visitors in 2025"], tone: "ok", src: "Cybermalveillance.gouv.fr", url: CYBER },
];

const SHOWN = 6;
const PERIOD_DAYS = 14;

const TXT = {
  FR: { label: "Veille cyber, chiffres officiels", srcs: "Sources : Cybermalveillance.gouv.fr, ANSSI. Sélection renouvelée tous les 15 jours.", open: "Ouvrir la source" },
  EN: { label: "Cyber watch, official figures", srcs: "Sources: Cybermalveillance.gouv.fr, ANSSI. Selection renewed every 15 days.", open: "Open the source" },
} as const;

const CSS = `
.vl{position:relative;z-index:10;padding:14px 0 6px}
.vl-lab{display:flex;justify-content:center;align-items:center;gap:8px;font-family:Consolas,monospace;font-size:11px;letter-spacing:.2em;color:#2fd4ff;margin-bottom:10px;text-transform:uppercase}
.vl-lab i{width:7px;height:7px;border-radius:999px;background:#34d399;box-shadow:0 0 8px #34d399}
.vl-box{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.vl-trk{display:flex;gap:16px;width:max-content;animation:vlMove 70s linear infinite;padding:2px 0}
.vl-box:hover .vl-trk,.vl-box:focus-within .vl-trk{animation-play-state:paused}
@keyframes vlMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.vl-p{display:flex;align-items:center;gap:10px;white-space:nowrap;border:1px solid rgba(47,120,170,.45);background:rgba(16,44,66,.62);border-radius:999px;padding:13px 22px;font-family:Consolas,"Courier New",monospace;font-size:14px;color:#c7dcec;text-decoration:none}
.vl-p:hover,.vl-p:focus-visible{border-color:#2fd4ff;background:rgba(20,60,88,.8);outline:0}
.vl-p:before{content:"";width:8px;height:8px;border-radius:999px;background:#00b8e6;flex:none}
.vl-p b{font-weight:700}.vl-p b.warn{color:#ff7a6b}.vl-p b.ok{color:#2fd4ff}
.vl-p small{color:#6f8fb0;font-size:11px;margin-left:4px}
.vl-src{text-align:center;color:#6f8fb0;font-size:11px;margin:10px 16px 0}
@media (prefers-reduced-motion:reduce){.vl-trk{animation:none}.vl-box{overflow-x:auto}}
`;

export default function HcdVeille({ lang }: { lang: Lang }) {
  const t = TXT[lang];
  const [start, setStart] = useState(0);
  useEffect(() => {
    const period = Math.floor(Date.now() / 86400000 / PERIOD_DAYS);
    setStart((period * SHOWN) % ITEMS.length);
  }, []);
  const list = Array.from({ length: SHOWN }, (_, k) => ITEMS[(start + k) % ITEMS.length]);
  const loop = [...list, ...list];
  return (
    <section className="vl" aria-label={t.label}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="vl-lab"><i aria-hidden="true" />{t.label}</div>
      <div className="vl-box">
        <div className="vl-trk">
          {loop.map((it, i) => {
            const [a, b, c] = lang === "FR" ? it.fr : it.en;
            return (
              <a key={i} className="vl-p" href={it.url} target="_blank" rel="noopener noreferrer" aria-hidden={i >= list.length ? true : undefined} tabIndex={i >= list.length ? -1 : undefined} title={t.open + " : " + it.src}>
                <span>{a}<b className={it.tone}>{b}</b>{c}</span><small>↗ {it.src}</small>
              </a>
            );
          })}
        </div>
      </div>
      <p className="vl-src">{t.srcs}</p>
    </section>
  );
}
