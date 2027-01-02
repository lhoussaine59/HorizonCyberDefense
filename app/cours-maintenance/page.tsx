"use client";

// hcd-maintenance : cours de maintenance informatique (dessins animes dans la page)
import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Bi = [string, string];
type Les = { t: Bi; fr: string[]; en: string[]; kfr: string[]; ken: string[]; q: Bi; o: [Bi, Bi, Bi]; ok: number };
const SEG_MS = 7000;

const LES: Les[] = [
  {
    t: ["La carte mère", "The motherboard"],
    fr: ["Voici la carte mère : la grande carte verte au fond de l'ordinateur.", "C'est comme une ville : tous les composants y sont posés et reliés par de minuscules routes.", "Ici, on installe le processeur, le cerveau de l'ordinateur.", "Ici, on glisse les barrettes de mémoire, la RAM.", "Et dans les longues fentes, la carte graphique et les autres cartes.", "Sans carte mère, les pièces ne pourraient pas se parler. Elle relie tout !"],
    en: ["This is the motherboard: the big green board inside the computer.", "It works like a city: every part sits on it and is linked by tiny roads.", "This is where the processor goes, the brain of the computer.", "Here we slide in the memory sticks, the RAM.", "And in the long slots, the graphics card and other cards.", "Without a motherboard the parts could not talk to each other. It connects everything!"],
    kfr: ["La carte mère relie tous les composants entre eux.", "Elle a des emplacements pour le processeur, la RAM et les cartes.", "Chaque pièce doit être compatible avec elle."],
    ken: ["The motherboard connects all the components together.", "It has places for the processor, the RAM and the cards.", "Every part must be compatible with it."],
    q: ["À quoi sert la carte mère ?", "What is the motherboard for?"],
    o: [["Elle relie tous les composants entre eux", "It connects all the components together"], ["Elle garde tes photos", "It stores your photos"], ["Elle refroidit le processeur", "It cools the processor"]], ok: 0,
  },
  {
    t: ["Le processeur", "The processor"],
    fr: ["Le processeur, ou CPU, est le cerveau de l'ordinateur.", "Il fait des calculs, des milliards de fois par seconde.", "Sa vitesse se mesure en gigahertz : plus le nombre est grand, plus il va vite.", "Il a plusieurs cœurs, comme plusieurs petits cerveaux qui travaillent ensemble.", "Quand il travaille dur, il chauffe : il lui faut un refroidissement.", "Attention : on ne touche jamais les broches du processeur, elles sont très fragiles."],
    en: ["The processor, or CPU, is the brain of the computer.", "It does calculations, billions of times per second.", "Its speed is measured in gigahertz: the bigger the number, the faster it is.", "It has several cores, like several little brains working together.", "When it works hard it gets hot, so it needs cooling.", "Careful: never touch the pins of a processor, they are very fragile."],
    kfr: ["Le processeur (CPU) fait les calculs.", "Il est plus rapide avec plus de gigahertz et plus de cœurs.", "Il chauffe : il a toujours besoin de refroidissement."],
    ken: ["The processor (CPU) does the calculations.", "It is faster with more gigahertz and more cores.", "It gets hot: it always needs cooling."],
    q: ["Comment s'appelle le « cerveau » de l'ordinateur ?", "What is the computer's “brain” called?"],
    o: [["Le ventilateur", "The fan"], ["Le processeur", "The processor"], ["La RAM", "The RAM"]], ok: 1,
  },
  {
    t: ["La mémoire (RAM)", "The memory (RAM)"],
    fr: ["Voici la mémoire vive, la RAM.", "C'est la table de travail de l'ordinateur : les programmes ouverts sont posés dessus.", "Elle est très rapide : le processeur y trouve tout de suite ce dont il a besoin.", "Plus la table est grande, plus on peut ouvrir de programmes en même temps.", "Mais attention : quand on éteint l'ordinateur, la RAM oublie tout !", "Pour garder ses fichiers, il faut les enregistrer sur le disque."],
    en: ["This is the working memory, the RAM.", "It is the computer's work table: the open programs are placed on it.", "It is very fast: the processor instantly finds what it needs.", "The bigger the table, the more programs you can open at once.", "But careful: when the computer is switched off, the RAM forgets everything!", "To keep your files, you must save them on the disk."],
    kfr: ["La RAM est la mémoire de travail rapide.", "Elle se vide quand on éteint l'ordinateur.", "Plus de RAM = plus de programmes en même temps."],
    ken: ["The RAM is the fast working memory.", "It empties when the computer is switched off.", "More RAM = more programs at the same time."],
    q: ["Que se passe-t-il quand on éteint l'ordinateur ?", "What happens when the computer is switched off?"],
    o: [["La RAM garde tout", "The RAM keeps everything"], ["La RAM se vide", "The RAM empties"], ["Le disque s'efface", "The disk is erased"]], ok: 1,
  },
  {
    t: ["La carte graphique", "The graphics card"],
    fr: ["La carte graphique, ou GPU, s'occupe des images.", "Elle dessine tout ce que tu vois à l'écran : fenêtres, vidéos et jeux.", "Elle contient des milliers de petits calculateurs pour dessiner très vite.", "Dans un jeu vidéo, elle dessine des dizaines d'images chaque seconde.", "Comme elle chauffe beaucoup, elle a ses propres ventilateurs.", "Certains ordinateurs n'en ont pas : c'est alors le processeur qui dessine."],
    en: ["The graphics card, or GPU, takes care of images.", "It draws everything you see on screen: windows, videos and games.", "It contains thousands of tiny calculators to draw very fast.", "In a video game it draws dozens of pictures every second.", "Since it gets very hot, it has its own fans.", "Some computers do not have one: the processor then does the drawing."],
    kfr: ["La carte graphique dessine les images à l'écran.", "Elle est indispensable pour les jeux et la vidéo.", "Elle a ses propres ventilateurs."],
    ken: ["The graphics card draws the images on the screen.", "It is essential for games and video.", "It has its own fans."],
    q: ["Que fait la carte graphique ?", "What does the graphics card do?"],
    o: [["Elle fournit le courant", "It supplies power"], ["Elle garde les fichiers", "It stores files"], ["Elle dessine les images à l'écran", "It draws the images on screen"]], ok: 2,
  },
  {
    t: ["Les périphériques", "Peripherals"],
    fr: ["Un périphérique est un appareil qu'on branche à l'ordinateur.", "Certains envoient des informations : clavier, souris, micro. Ce sont les périphériques d'entrée.", "D'autres sortent des informations : écran, imprimante, enceintes. Ce sont les périphériques de sortie.", "Certains font les deux, comme la clé USB ou le disque externe.", "On les branche avec des câbles USB, HDMI, ou sans fil avec le Bluetooth.", "Avant de débrancher une clé USB, on l'éjecte proprement."],
    en: ["A peripheral is a device you plug into the computer.", "Some send information in: keyboard, mouse, microphone. These are input devices.", "Others send information out: screen, printer, speakers. These are output devices.", "Some do both, like a USB stick or an external drive.", "They connect with USB or HDMI cables, or wirelessly with Bluetooth.", "Before unplugging a USB stick, eject it properly."],
    kfr: ["Entrée : clavier, souris, micro.", "Sortie : écran, imprimante, enceintes.", "On éjecte une clé USB avant de la retirer."],
    ken: ["Input: keyboard, mouse, microphone.", "Output: screen, printer, speakers.", "Eject a USB stick before removing it."],
    q: ["Une souris est un périphérique…", "A mouse is a…"],
    o: [["de sortie", "output device"], ["d'entrée", "input device"], ["de refroidissement", "cooling device"]], ok: 1,
  },
  {
    t: ["Dans la carte mère", "On the motherboard"],
    fr: ["Regardons de près ce qu'il y a sur la carte mère.", "Le socket est la place du processeur.", "Les slots DIMM accueillent la mémoire, et les slots PCIe la carte graphique.", "Le chipset est un petit chef d'orchestre qui fait circuler les données.", "La pile ronde garde l'heure de l'ordinateur quand il est éteint.", "Sur le côté, les ports USB et le connecteur d'alimentation donnent le courant et les branchements."],
    en: ["Let's look closely at what is on the motherboard.", "The socket is the place for the processor.", "The DIMM slots hold the memory, and the PCIe slots the graphics card.", "The chipset is a little conductor that makes the data flow.", "The round battery keeps the computer's clock running when it is off.", "On the side, the USB ports and the power connector bring connections and electricity."],
    kfr: ["Socket = la place du processeur.", "DIMM = la RAM, PCIe = la carte graphique.", "La pile garde l'heure quand l'ordinateur est éteint."],
    ken: ["Socket = the place of the processor.", "DIMM = the RAM, PCIe = the graphics card.", "The battery keeps the time when the computer is off."],
    q: ["Quel élément garde l'heure quand l'ordinateur est éteint ?", "Which part keeps the time when the computer is off?"],
    o: [["Le chipset", "The chipset"], ["Le socket", "The socket"], ["La pile", "The battery"]], ok: 2,
  },
  {
    t: ["Le condensateur", "The capacitor"],
    fr: ["Le condensateur est un petit composant en forme de cylindre.", "Il stocke un peu d'électricité, comme un petit réservoir d'eau.", "Quand le courant est irrégulier, il le lisse pour que les pièces reçoivent un courant stable.", "Il y en a des dizaines sur la carte mère, surtout autour du processeur.", "Avec le temps, un condensateur peut gonfler ou fuir : c'est une panne courante.", "Attention : ceux de l'alimentation gardent du courant. On ne les touche jamais."],
    en: ["The capacitor is a small cylinder-shaped component.", "It stores a little electricity, like a small water tank.", "When the current is uneven, it smooths it so the parts receive a steady current.", "There are dozens on the motherboard, mostly around the processor.", "With time a capacitor can swell or leak: this is a common failure.", "Careful: the ones in the power supply keep electricity. Never touch them."],
    kfr: ["Le condensateur stocke un peu d'électricité.", "Il rend le courant stable.", "Un condensateur gonflé est en panne."],
    ken: ["The capacitor stores a little electricity.", "It makes the current steady.", "A swollen capacitor is broken."],
    q: ["À quoi sert un condensateur ?", "What is a capacitor for?"],
    o: [["À dessiner les images", "To draw images"], ["À stocker un peu d'électricité et lisser le courant", "To store a little electricity and smooth the current"], ["À garder les fichiers", "To keep files"]], ok: 1,
  },
  {
    t: ["Le radiateur", "The heatsink"],
    fr: ["Quand le processeur travaille, il chauffe beaucoup.", "Le radiateur est un bloc de métal à ailettes posé dessus : il absorbe la chaleur.", "La pâte thermique, une fine couche grise, aide la chaleur à passer du processeur au radiateur.", "Le ventilateur souffle l'air sur les ailettes pour évacuer la chaleur.", "Si la poussière bouche les ailettes, l'ordinateur chauffe et ralentit.", "Bon réflexe : dépoussiérer de temps en temps, ordinateur éteint et débranché."],
    en: ["When the processor works, it gets very hot.", "The heatsink is a finned metal block placed on top: it absorbs the heat.", "Thermal paste, a thin grey layer, helps heat pass from the processor to the heatsink.", "The fan blows air over the fins to carry the heat away.", "If dust clogs the fins, the computer gets hot and slows down.", "Good habit: remove dust now and then, with the computer off and unplugged."],
    kfr: ["Le radiateur et le ventilateur évacuent la chaleur.", "La pâte thermique aide la chaleur à passer.", "La poussière fait chauffer : on dépoussière, ordinateur débranché."],
    ken: ["The heatsink and the fan carry the heat away.", "Thermal paste helps the heat pass.", "Dust makes it hot: clean it with the computer unplugged."],
    q: ["L'ordinateur chauffe à cause de la poussière. Que faire ?", "The computer is hot because of dust. What should you do?"],
    o: [["Le couvrir avec un tissu", "Cover it with a cloth"], ["Le nettoyer, éteint et débranché", "Clean it, switched off and unplugged"], ["Ouvrir plus de programmes", "Open more programs"]], ok: 1,
  },
  {
    t: ["L'alimentation", "The power supply"],
    fr: ["L'alimentation donne de l'électricité à tout l'ordinateur.", "Elle prend le courant de la prise du mur : 230 volts.", "Et elle le transforme en petites tensions sûres : 12, 5 et 3,3 volts.", "Des câbles la relient à la carte mère, à la carte graphique et au disque.", "Une bonne alimentation protège les pièces ; une mauvaise peut les abîmer.", "Sécurité : on n'ouvre jamais une alimentation, et on débranche le câble avant de toucher l'ordinateur."],
    en: ["The power supply gives electricity to the whole computer.", "It takes current from the wall socket: 230 volts.", "And turns it into small, safe voltages: 12, 5 and 3.3 volts.", "Cables link it to the motherboard, the graphics card and the disk.", "A good power supply protects the parts; a bad one can damage them.", "Safety: never open a power supply, and unplug the cable before touching the computer."],
    kfr: ["L'alimentation transforme le courant du mur en petites tensions sûres.", "Elle alimente toutes les pièces par des câbles.", "On ne l'ouvre jamais et on débranche avant d'intervenir."],
    ken: ["The power supply turns wall current into small, safe voltages.", "It powers every part through cables.", "Never open it, and unplug before working."],
    q: ["Avant d'ouvrir le boîtier de l'ordinateur, que fait-on ?", "Before opening the computer case, what do you do?"],
    o: [["On ouvre aussi l'alimentation", "We also open the power supply"], ["Rien de spécial", "Nothing special"], ["On éteint et on débranche le câble", "We switch off and unplug the cable"]], ok: 2,
  },
];

function Face({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx="-16" cy="0" r="10" fill="#fff" /><circle cx="16" cy="0" r="10" fill="#fff" />
      <circle className="mt-pup" cx="-14" cy="2" r="5" fill="#0f172a" /><circle className="mt-pup" cx="18" cy="2" r="5" fill="#0f172a" />
      <path d="M-14 22 Q0 36 14 22" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Mascot({ x, y, w = 200, h = 120, color, label }: { x: number; y: number; w?: number; h?: number; color: string; label: string }) {
  return (
    <g className="mt-bob">
      <rect x={x} y={y} width={w} height={h} rx="20" fill={color} stroke="#e6f1ff" strokeWidth="3" />
      <Face x={x + w / 2} y={y + h / 2 - 4} s={1.15} />
      <text x={x + w / 2} y={y - 12} fill="#e6f1ff" fontSize="20" fontWeight="800" textAnchor="middle">{label}</text>
    </g>
  );
}

type Hl = Record<string, boolean>;
function Board({ h, lb }: { h: Hl; lb: Record<string, string> }) {
  const c = (k: string) => "mt-p" + (h[k] ? " on" : "");
  return (
    <g>
      <g className={c("board")}><rect x="90" y="20" width="440" height="240" rx="16" fill="#0f7a57" stroke="#34d399" strokeWidth="3" /></g>
      <g className={c("traces")} stroke="#6ee7b7" strokeWidth="2.5" fill="none"><path d="M230 110 H270" /><path d="M235 80 H255 V195 H330" /><path d="M360 175 H380" /><path d="M180 145 V195" /><path d="M440 150 H480 V100" /><path d="M140 100 H110" /></g>
      <g className={c("cpu")}><rect x="140" y="55" width="90" height="90" rx="8" fill="#1e293b" stroke="#22d3ee" strokeWidth="3" /><text x="185" y="106" fill="#22d3ee" fontSize="15" fontWeight="800" textAnchor="middle">{lb.cpu}</text></g>
      <g className={c("ram")}>{[270, 292, 314, 336].map((x) => <rect key={x} x={x} y="45" width="12" height="120" rx="3" fill="#fbbf24" />)}<text x="313" y="185" fill="#fde68a" fontSize="13" fontWeight="800" textAnchor="middle">{lb.ram}</text></g>
      <g className={c("pcie")}><rect x="140" y="215" width="290" height="14" rx="4" fill="#94a3b8" /><text x="285" y="248" fill="#e6f1ff" fontSize="13" fontWeight="800" textAnchor="middle">{lb.pcie}</text></g>
      <g className={c("chip")}><rect x="385" y="110" width="60" height="60" rx="8" fill="#334155" stroke="#a78bfa" strokeWidth="3" /><text x="415" y="145" fill="#c4b5fd" fontSize="11" fontWeight="800" textAnchor="middle">{lb.chip}</text></g>
      <g className={c("bat")}><circle cx="185" cy="180" r="17" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="2" /><text x="185" y="186" fill="#0f172a" fontSize="16" fontWeight="800" textAnchor="middle">+</text><text x="185" y="206" fill="#e6f1ff" fontSize="11" fontWeight="800" textAnchor="middle">{lb.bat}</text></g>
      <g className={c("ports")}>{[45, 80, 115].map((y) => <rect key={y} x="62" y={y} width="44" height="24" rx="4" fill="#cbd5e1" />)}<text x="84" y="28" fill="#e6f1ff" fontSize="11" fontWeight="800" textAnchor="middle">{lb.ports}</text></g>
      <g className={c("power")}><rect x="490" y="50" width="28" height="80" rx="4" fill="#f59e0b" /><text x="504" y="148" fill="#fde68a" fontSize="11" fontWeight="800" textAnchor="middle">{lb.power}</text></g>
    </g>
  );
}

function Scene({ n, seg, li }: { n: number; seg: number; li: number }) {
  const T = (fr: string, en: string) => (li === 0 ? fr : en);
  const o = (...a: number[]) => "mt-c" + (a.includes(seg) ? " on" : "");
  const all = seg === 0 || seg === 5;
  switch (n) {
    case 0: {
      const h: Hl = { board: true, traces: seg === 1 || all, cpu: seg === 2 || all, ram: seg === 3 || all, pcie: seg === 4 || all };
      return (<g><Board h={h} lb={{ cpu: "CPU", ram: "RAM", pcie: "PCIe", chip: "", bat: "", ports: "", power: "" }} /><Mascot x={600} y={90} color="#0f7a57" label={T("Carte mère", "Motherboard")} /></g>);
    }
    case 5: {
      const h: Hl = { board: true, traces: false, cpu: seg === 1 || seg === 0, ram: seg === 2 || seg === 0, pcie: seg === 2 || seg === 0, chip: seg === 3 || seg === 0, bat: seg === 4 || seg === 0, ports: seg === 5 || seg === 0, power: seg === 5 || seg === 0 };
      const lbl = [T("La carte mère", "The motherboard"), "Socket", "DIMM + PCIe", "Chipset", T("Pile", "Battery"), T("Ports + courant", "Ports + power")][seg];
      return (<g><Board h={h} lb={{ cpu: "Socket", ram: "DIMM", pcie: "PCIe", chip: "Chipset", bat: T("Pile", "Battery"), ports: "USB", power: "12V" }} /><Mascot x={610} y={90} w={190} color="#334155" label={lbl} /></g>);
    }
    case 1:
      return (
        <g>
          <g className="mt-p on">{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x="312" y={88 + i * 26} width="18" height="8" fill="#cbd5e1" /><rect x="500" y={88 + i * 26} width="18" height="8" fill="#cbd5e1" /></g>)}</g>
          <g className={seg === 4 ? "mt-hot" : ""}><Mascot x={330} y={65} w={170} h={150} color="#1e293b" label="CPU" /></g>
          <g className={o(1)}><text className="mt-fly" x="180" y="120" fill="#34d399" fontSize="26" fontWeight="800">2 + 3 = 5</text><text className="mt-fly d2" x="120" y="190" fill="#22d3ee" fontSize="26" fontWeight="800">7 × 6 = 42</text><text className="mt-fly d3" x="580" y="150" fill="#fbbf24" fontSize="26" fontWeight="800">9 − 4 = 5</text></g>
          <g className={o(2)}><rect x="570" y="40" width="170" height="54" rx="27" fill="none" stroke="#22d3ee" strokeWidth="3" /><text x="655" y="76" fill="#22d3ee" fontSize="26" fontWeight="800" textAnchor="middle">3,5 GHz ⚡</text></g>
          <g className={o(3)}>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={560 + (i % 2) * 70} y={130 + Math.floor(i / 2) * 70} width="56" height="56" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="3" /><text x={588 + (i % 2) * 70} y={165 + Math.floor(i / 2) * 70} fill="#34d399" fontSize="14" fontWeight="800" textAnchor="middle">{T("cœur", "core")} {i + 1}</text></g>)}</g>
          <g className={o(4)}><text x="150" y="110" fontSize="54">🔥</text><text x="180" y="200" fontSize="42">🥵</text></g>
          <g className={o(5)}><text x="130" y="140" fontSize="64">⚠️</text><text x="130" y="200" fill="#fbbf24" fontSize="17" fontWeight="800">{T("Broches fragiles !", "Fragile pins!")}</text></g>
        </g>
      );
    case 2:
      return (
        <g>
          <rect x="0" y="215" width="860" height="65" fill="#0b1f3d" />
          <g className={seg >= 4 ? "mt-off" : ""}><Mascot x={330} y={40} w={200} h={90} color="#1d4ed8" label="RAM" /></g>
          <rect x={seg >= 3 ? 150 : 250} y="205" width={seg >= 3 ? 560 : 360} height="14" rx="6" fill="#92400e" className="mt-grow" />
          <g className={seg >= 1 && seg < 4 ? "mt-p on" : seg >= 4 ? "mt-off" : "mt-p"}>{[["#f472b6", 270], ["#34d399", 350], ["#fbbf24", 430]].map(([c, x]) => <rect key={String(x)} x={Number(x)} y="160" width="64" height="44" rx="8" fill={String(c)} />)}</g>
          <g className={seg >= 3 && seg < 4 ? "mt-p on" : seg >= 4 ? "mt-off" : "mt-p"}>{[["#60a5fa", 510], ["#a78bfa", 590]].map(([c, x]) => <rect key={String(x)} x={Number(x)} y="160" width="64" height="44" rx="8" fill={String(c)} />)}</g>
          <g className={o(2)}><text x="120" y="110" fontSize="44">⚡</text><text x="170" y="110" fill="#34d399" fontSize="20" fontWeight="800">{T("très rapide", "very fast")}</text></g>
          <g className={o(4)}><text x="620" y="110" fontSize="54">🔌</text><text x="600" y="150" fill="#f87171" fontSize="18" fontWeight="800">{T("Éteint : tout disparaît", "Off: everything vanishes")}</text></g>
          <g className={o(5)}><rect x="640" y="60" width="140" height="70" rx="14" fill="#0f172a" stroke="#34d399" strokeWidth="3" /><text x="710" y="92" fontSize="26" textAnchor="middle">💾</text><text x="710" y="118" fill="#34d399" fontSize="14" fontWeight="800" textAnchor="middle">{T("Enregistré ✓", "Saved ✓")}</text></g>
        </g>
      );
    case 3:
      return (
        <g>
          <g className="mt-bob"><rect x="70" y="95" width="330" height="90" rx="16" fill="#166534" stroke="#e6f1ff" strokeWidth="3" />
            {[140, 330].map((cx) => <g key={cx}><circle cx={cx} cy="140" r="34" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" /><g className={seg === 4 ? "mt-spin fast" : "mt-spin"} style={{ transformOrigin: `${cx}px 140px` }}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={cx} cy="118" rx="6" ry="16" fill="#94a3b8" transform={`rotate(${a} ${cx} 140)`} />)}</g></g>)}
            <Face x={235} y={135} s={0.8} /></g>
          <g className={o(2)}>{Array.from({ length: 36 }).map((_, i) => <circle key={i} cx={100 + (i % 12) * 26} cy={200 + Math.floor(i / 12) * 14} r="4" fill="#22d3ee" />)}</g>
          <path d="M410 140 H470" stroke="#22d3ee" strokeWidth="4" strokeDasharray="8 6" className="mt-dash" />
          <g><rect x="480" y="40" width="300" height="190" rx="14" fill="#0f172a" stroke="#e6f1ff" strokeWidth="4" /><rect x="494" y="54" width="272" height="162" rx="6" fill="#071428" />
            <g className={o(1, 2, 3, 4, 5)}><rect x="510" y="70" width="110" height="60" rx="6" fill="#1d4ed8" /><rect x="630" y="70" width="120" height="30" rx="6" fill="#f472b6" /></g>
            <g className={o(3, 4, 5)}><rect x="494" y="150" width="272" height="66" fill="#166534" /><polygon points="560,150 620,90 680,150" fill="#a16207" /><circle cx="720" cy="100" r="18" fill="#fbbf24" /></g></g>
          <g className={o(3)}><text x="630" y="256" fill="#fbbf24" fontSize="17" fontWeight="800" textAnchor="middle">60 {T("images / seconde", "pictures / second")}</text></g>
          <g className={o(4)}><text x="90" y="70" fill="#7dd3fc" fontSize="17" fontWeight="800">💨 {T("ventilateurs", "fans")}</text></g>
          <g className={o(5)}><rect x="300" y="236" width="0" height="0" /><text x="430" y="270" fill="#9db2cf" fontSize="14" textAnchor="middle">{T("Sans carte séparée : le processeur dessine", "No separate card: the processor draws")}</text></g>
        </g>
      );
    case 4: {
      const dev = (x: number, y: number, ic: string, lab: string, on: boolean, kind: "in" | "out" | "both") => (
        <g key={lab} className={"mt-p" + (on ? " on" : "")}>
          <circle cx={x} cy={y} r="38" fill="#0f172a" stroke={kind === "in" ? "#34d399" : kind === "out" ? "#fbbf24" : "#22d3ee"} strokeWidth="3" />
          <text x={x} y={y + 12} fontSize="36" textAnchor="middle">{ic}</text>
          <text x={x} y={y + 62} fill="#e6f1ff" fontSize="13" fontWeight="800" textAnchor="middle">{lab}</text>
        </g>
      );
      return (
        <g>
          <Mascot x={345} y={85} w={170} h={110} color="#334155" label={T("Ordinateur", "Computer")} />
          {dev(130, 70, "⌨️", T("Clavier", "Keyboard"), seg <= 1 || seg === 4, "in")}
          {dev(130, 200, "🖱️", T("Souris", "Mouse"), seg <= 1 || seg === 4, "in")}
          {dev(730, 70, "🖥️", T("Écran", "Screen"), seg === 0 || seg === 2 || seg === 4, "out")}
          {dev(730, 200, "🖨️", T("Imprimante", "Printer"), seg === 0 || seg === 2 || seg === 4, "out")}
          {dev(430, 240, "💾", T("Clé USB", "USB stick"), seg === 0 || seg === 3 || seg === 5, "both")}
          <g className={o(1)}><path d="M185 75 L340 120" stroke="#34d399" strokeWidth="4" className="mt-dash" /><path d="M185 195 L340 160" stroke="#34d399" strokeWidth="4" className="mt-dash" /><text x="250" y="40" fill="#34d399" fontSize="18" fontWeight="800" textAnchor="middle">{T("ENTRÉE →", "INPUT →")}</text></g>
          <g className={o(2)}><path d="M520 120 L675 75" stroke="#fbbf24" strokeWidth="4" className="mt-dash" /><path d="M520 160 L675 195" stroke="#fbbf24" strokeWidth="4" className="mt-dash" /><text x="620" y="40" fill="#fbbf24" fontSize="18" fontWeight="800" textAnchor="middle">{T("→ SORTIE", "→ OUTPUT")}</text></g>
          <g className={o(3)}><path d="M430 200 V235" stroke="#22d3ee" strokeWidth="4" className="mt-dash" /><text x="540" y="245" fill="#22d3ee" fontSize="17" fontWeight="800">↕ {T("les deux", "both")}</text></g>
          <g className={o(4)}><text x="250" y="270" fill="#e6f1ff" fontSize="16" fontWeight="800">USB · HDMI · Bluetooth 📶</text></g>
          <g className={o(5)}><text x="600" y="270" fill="#34d399" fontSize="17" fontWeight="800">⏏ {T("Éjecter avant de retirer", "Eject before removing")}</text></g>
        </g>
      );
    }
    case 6:
      return (
        <g>
          <g className="mt-bob"><rect x="370" y="60" width="110" height="160" rx="18" fill="#2563eb" stroke="#e6f1ff" strokeWidth="3" /><rect x="370" y="60" width="110" height="34" rx="16" fill="#1e3a8a" /><rect x="370" y="110" width="110" height="14" fill="#fbbf24" />
            <Face x={425} y={165} s={0.8} /><rect x="395" y="220" width="8" height="32" fill="#cbd5e1" /><rect x="447" y="220" width="8" height="32" fill="#cbd5e1" />
            <text x="425" y="44" fill="#e6f1ff" fontSize="20" fontWeight="800" textAnchor="middle">{T("Condensateur", "Capacitor")}</text></g>
          <g className={o(1, 2)}><rect x="90" y="80" width="90" height="140" rx="10" fill="none" stroke="#7dd3fc" strokeWidth="4" /><rect x="94" y={seg === 1 ? 140 : 100} width="82" height={seg === 1 ? 76 : 116} fill="#38bdf8" className="mt-grow" /><text x="135" y="240" fill="#7dd3fc" fontSize="14" fontWeight="800" textAnchor="middle">{T("réservoir", "tank")}</text></g>
          <g className={o(2)}><path d="M60 270 l20 -18 l16 22 l20 -26 l16 24 l20 -22" stroke="#f87171" strokeWidth="3" fill="none" transform="translate(0,-20)" /><path d="M560 228 q40 -22 80 0 t80 0" stroke="#34d399" strokeWidth="4" fill="none" /><path d="M560 120 l20 -30 l16 40 l20 -38 l16 36 l20 -34 l16 30 l20 -28" stroke="#f87171" strokeWidth="3" fill="none" transform="translate(-20,-20)" /><text x="640" y="258" fill="#34d399" fontSize="15" fontWeight="800" textAnchor="middle">{T("courant stable", "steady current")}</text><text x="630" y="60" fill="#f87171" fontSize="15" fontWeight="800" textAnchor="middle">{T("courant irrégulier", "uneven current")}</text></g>
          <g className={o(3)}>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={560 + (i % 3) * 64} y={90 + Math.floor(i / 3) * 74} width="44" height="58" rx="9" fill="#2563eb" stroke="#93c5fd" strokeWidth="2" /><rect x={560 + (i % 3) * 64} y={100 + Math.floor(i / 3) * 74} width="44" height="8" fill="#fbbf24" /></g>)}</g>
          <g className={o(4)}><ellipse cx="425" cy="56" rx="60" ry="14" fill="#1d4ed8" stroke="#f87171" strokeWidth="4" /><text x="640" y="150" fontSize="54">🤢</text><text x="640" y="190" fill="#f87171" fontSize="16" fontWeight="800">{T("Gonflé = en panne", "Swollen = broken")}</text></g>
          <g className={o(5)}><text x="640" y="140" fontSize="64">⚡</text><text x="640" y="190" fill="#fbbf24" fontSize="16" fontWeight="800">{T("Ne pas toucher !", "Do not touch!")}</text></g>
        </g>
      );
    case 7:
      return (
        <g>
          <rect x="330" y="200" width="200" height="34" rx="6" fill="#1e293b" stroke="#22d3ee" strokeWidth="3" /><text x="430" y="223" fill="#22d3ee" fontSize="14" fontWeight="800" textAnchor="middle">CPU</text>
          <g className={o(2, 3, 4, 5)}><rect x="330" y="190" width="200" height="10" fill="#9ca3af" /></g>
          <g className="mt-p on">{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={340 + i * 22} y="110" width="10" height="80" fill="#7dd3fc" />)}<rect x="330" y="100" width="200" height="12" fill="#94a3b8" /></g>
          <g className={seg >= 3 ? "mt-spin" : ""} style={{ transformOrigin: "430px 60px" }}>{[0, 90, 180, 270].map((a) => <ellipse key={a} cx="430" cy="32" rx="12" ry="26" fill="#94a3b8" transform={`rotate(${a} 430 60)`} />)}<circle cx="430" cy="60" r="10" fill="#334155" /></g>
          <g className={o(0)}><text x="640" y="130" fontSize="60">🥵</text><text x="600" y="60" fontSize="44">🔥</text></g>
          <g className={seg >= 1 ? "mt-p on" : "mt-p"}><rect x="235" y="190" width="0" height="0" /></g>
          <g className={o(2)}><text x="340" y="262" fill="#e6f1ff" fontSize="14" fontWeight="800">{T("Pâte thermique", "Thermal paste")}</text><path d="M425 244 V206" stroke="#e6f1ff" strokeWidth="3" /></g>
          <g className={o(3)}>{[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 0} ${110 + i * 30} h110`} stroke="#7dd3fc" strokeWidth="4" strokeDasharray="10 8" className="mt-dash" />)}{[0, 1, 2].map((i) => <path key={i} d={`M550 ${110 + i * 30} h110`} stroke="#7dd3fc" strokeWidth="4" strokeDasharray="10 8" className="mt-dash" />)}<text x="430" y="278" fill="#7dd3fc" fontSize="14" fontWeight="800" textAnchor="middle">{T("Air frais →", "Fresh air →")}</text></g>
          <g className={o(4)}>{[[345, 150], [390, 160], [440, 145], [490, 158], [515, 135]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill="#78716c" />)}<text x="640" y="150" fontSize="54">🥵</text><text x="600" y="190" fill="#f87171" fontSize="15" fontWeight="800">{T("Poussière = chaleur", "Dust = heat")}</text></g>
          <g className={o(5)}><text x="640" y="140" fontSize="54">🧹</text><text x="640" y="190" fill="#34d399" fontSize="15" fontWeight="800">{T("Éteint et débranché", "Off and unplugged")} ✓</text></g>
        </g>
      );
    default:
      return (
        <g>
          <g><rect x="40" y="115" width="90" height="90" rx="14" fill="#0f172a" stroke="#e6f1ff" strokeWidth="3" /><text x="85" y="175" fontSize="44" textAnchor="middle">🔌</text><text x="85" y="232" fill="#fbbf24" fontSize="14" fontWeight="800" textAnchor="middle">230 V</text></g>
          <path d="M130 160 H230" stroke="#fbbf24" strokeWidth="5" className={seg === 1 ? "mt-dash" : ""} />
          <g className={seg === 5 ? "mt-warn" : ""}><Mascot x={230} y={100} w={200} h={120} color="#475569" label={T("Alimentation", "Power supply")} /></g>
          <g className={o(2)}><text x="330" y="250" fill="#34d399" fontSize="18" fontWeight="800" textAnchor="middle">12 V · 5 V · 3,3 V</text></g>
          {[[T("Carte mère", "Motherboard"), 70], [T("Carte graphique", "Graphics card"), 145], [T("Disque", "Disk"), 220]].map(([lab, y]) => (
            <g key={String(lab)}><path d={`M430 160 H520 V${Number(y) + 25} H560`} stroke={seg === 3 ? "#34d399" : "#64748b"} strokeWidth="5" fill="none" className={seg === 3 ? "mt-dash" : ""} /><rect x="560" y={Number(y)} width="230" height="50" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.5" /><text x="675" y={Number(y) + 31} fill="#e6f1ff" fontSize="16" fontWeight="800" textAnchor="middle">{String(lab)}</text></g>
          ))}
          <g className={o(4)}><text x="470" y="60" fontSize="46">🛡️</text></g>
          <g className={o(5)}><text x="40" y="44" fontSize="40">⚠️</text><text x="92" y="32" fill="#f87171" fontSize="19" fontWeight="800">{T("NE JAMAIS OUVRIR", "NEVER OPEN")}</text><text x="92" y="54" fill="#fbbf24" fontSize="15" fontWeight="800">{T("Débrancher d'abord le câble", "Unplug the cable first")}</text></g>
        </g>
      );
  }
}

const CSS = `
.mt-k{color:#22d3ee!important}
.mt-two{display:grid;grid-template-columns:270px 1fr;gap:18px;margin:8px 0 30px;align-items:start}
.mt-card{padding:16px!important;animation:mt-in .5s ease both}
.mt-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:4px 12px;font-size:.76rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none}
.mt-pill.a{border-color:#f59e0b;color:#fbbf24}
.mt-bar{height:6px;border-radius:9px;background:var(--line);margin:10px 0 12px;overflow:hidden}.mt-bar i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#34d399)}
.mt-ls{display:flex;gap:9px;align-items:center;font-size:.82rem;padding:5px 8px;border-radius:999px;color:var(--mut);background:transparent;border:0;cursor:pointer;width:100%;text-align:left}
.mt-ls:hover{background:rgba(34,211,238,.08)}
.mt-ls .n{width:22px;height:22px;border-radius:50%;border:1px solid #22d3ee;display:flex;align-items:center;justify-content:center;font-size:.66rem;color:#22d3ee;flex:none;font-weight:700}
.mt-ls.done .n{background:#34d399;border-color:#34d399;color:#031018}
.mt-ls.cur{background:rgba(34,211,238,.16);color:var(--fg);font-weight:700}
.mt-h2{margin:10px 0 10px;font-size:1.25rem}
.mt-vid{position:relative;border:1px solid #22d3ee;border-radius:16px;overflow:hidden;background:linear-gradient(180deg,#0e2447,#0a1730)}
.mt-vid svg{display:block;width:100%;height:auto}
.mt-stage{position:relative}
.mt-cap{text-align:center;padding:8px 12px;min-height:3.4em;display:flex;align-items:center;justify-content:center;background:rgba(3,10,22,.6)}
.mt-cap span{font-size:.95rem;color:#e6f1ff;line-height:1.4}
.mt-ctl{height:40px;background:rgba(3,10,22,.92);display:flex;align-items:center;gap:10px;padding:0 12px;font-size:.76rem;color:var(--mut)}
.mt-ctl button{background:transparent;border:0;color:#22d3ee;cursor:pointer;font-size:.9rem;font-weight:800;padding:4px 6px}
.mt-pb{flex:1;height:8px;background:#17294a;border-radius:9px;cursor:pointer;position:relative}.mt-pb i{display:block;height:100%;background:#22d3ee;border-radius:9px}
.mt-big{position:absolute;right:14px;top:14px;width:58px;height:58px;border-radius:50%;border:3px solid #22d3ee;background:rgba(3,10,22,.7);color:#22d3ee;font-size:1.5rem;cursor:pointer}
.mt-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}
.mt-box{border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:.88rem;color:var(--mut);line-height:1.6}.mt-box b{color:var(--fg)}
.mt-box ul{margin:4px 0 0;padding-left:18px}
.mt-q{border:1px dashed rgba(251,191,36,.5)}.mt-q b.t{color:#fbbf24}
.mt-opt{display:block;width:100%;text-align:left;margin:6px 0 0;border:1px solid #22d3ee;color:#22d3ee;background:transparent;border-radius:999px;padding:6px 14px;font-size:.82rem;cursor:pointer}
.mt-opt.ok{background:#34d399;border-color:#34d399;color:#031018;font-weight:800}.mt-opt.ko{border-color:#f87171;color:#f87171}
.mt-btn{border:1px solid #22d3ee;border-radius:999px;padding:8px 18px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.86rem;text-decoration:none}
.mt-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.mt-row2{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.mt-win{border:1px solid #34d399;border-radius:12px;padding:8px 14px;color:#34d399;font-weight:700;margin-top:10px;font-size:.88rem}
.mt-p{opacity:.3;transition:opacity .45s}.mt-p.on{opacity:1}
.mt-c{opacity:0;transition:opacity .45s}.mt-c.on{opacity:1}
.mt-off{opacity:0;transition:opacity .5s}
.mt-pup{animation:mt-look 3.2s ease-in-out infinite}
.mt-bob{animation:mt-bob 2.4s ease-in-out infinite}
.mt-fly{animation:mt-fly 2.6s ease-in-out infinite}.mt-fly.d2{animation-delay:.8s}.mt-fly.d3{animation-delay:1.6s}
.mt-dash{stroke-dasharray:10 8;animation:mt-dash 1s linear infinite}
.mt-spin{animation:mt-spin 1.2s linear infinite}.mt-spin.fast{animation-duration:.4s}
.mt-hot{filter:drop-shadow(0 0 14px #ef4444)}
.mt-warn{animation:mt-warn .7s ease-in-out infinite}
.mt-grow{transition:all .6s}
@keyframes mt-look{0%,100%{transform:translateX(-2px)}50%{transform:translateX(3px)}}
@keyframes mt-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes mt-fly{0%{opacity:0;transform:translateY(10px)}30%,70%{opacity:1}100%{opacity:0;transform:translateY(-18px)}}
@keyframes mt-dash{to{stroke-dashoffset:-36}}
@keyframes mt-spin{to{transform:rotate(360deg)}}
@keyframes mt-warn{0%,100%{filter:none}50%{filter:drop-shadow(0 0 12px #ef4444)}}
.mt-ls.lock{opacity:.55;cursor:default}.mt-ls.lock:hover{background:transparent}.mt-ls.lock .n{border-color:#64748b;color:#94a3b8}
.mt-sep{margin:12px 0 6px;font-size:.68rem;letter-spacing:.1em;color:#fbbf24;font-weight:800}
.mt-paid{margin-top:16px;border:1px dashed #f59e0b;border-radius:16px;padding:14px 18px;display:flex;gap:14px;align-items:center;background:rgba(245,158,11,.06)}
.mt-paid p{margin:2px 0 0;color:var(--mut);font-size:.86rem;line-height:1.5}.mt-paid b{color:#fbbf24}.mt-paid .ic{font-size:1.8rem}
@media(max-width:860px){.mt-paid{flex-direction:column;align-items:flex-start}}
@keyframes mt-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.mt-two{grid-template-columns:1fr}.mt-list{display:flex;flex-wrap:wrap;gap:6px}.mt-ls{width:auto;padding:4px}.mt-ls .tt{display:none}.mt-row{grid-template-columns:1fr}.mt-cap span{font-size:.8rem}}
@media(prefers-reduced-motion:reduce){.mt-pup,.mt-bob,.mt-fly,.mt-dash,.mt-spin,.mt-warn,.mt-card{animation:none}.mt-fly{opacity:1}}
`;

const LOCKED: Bi[] = [
  ["Installer un système d'exploitation", "Installing an operating system"],
  ["Mises à jour et sauvegardes", "Updates and backups"],
  ["Nettoyer et entretenir son ordinateur", "Cleaning and maintaining your computer"],
  ["Diagnostiquer une panne", "Diagnosing a problem"],
  ["Monter un ordinateur pas à pas", "Building a computer step by step"],
];
const TX = {
  FR: { kicker: "ATELIERS JEUNES · 9-15 ANS", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (système, mises à jour, nettoyage, dépannage, montage d'un ordinateur…) sera bientôt disponible en version payante, réservée aux parents. Les 9 leçons du cours express restent gratuites.", soon: "BIENTÔT",
    h1a: "Maintenance ", h1b: "informatique", lead: "Découvre l'intérieur d'un ordinateur avec de courtes vidéos dessin animé, puis teste-toi avec un quiz.", seen: "leçons vues", lesson: "LEÇON", of: "sur", play: "Lire la vidéo", pause: "Pause", replay: "↺ Revoir la vidéo", voice: "Voix", keep: "À retenir", quiz: "Mini-quiz", good: "🎉 Bravo, bonne réponse ! Leçon validée.", bad: "Pas tout à fait, réessaie !", next: "Leçon suivante →", end: "🏆 Bravo, tu connais maintenant les composants d'un ordinateur !", other: "← Ateliers jeunes", safety: "Sécurité : ne démonte jamais un ordinateur sans un adulte, et débranche toujours le câble avant." },
  EN: { kicker: "YOUTH WORKSHOPS · AGES 9-15", locked: "🔒 FULL COURSE · PAID · COMING SOON", moreT: "Want to go further?", more: "The full course (system, updates, cleaning, troubleshooting, building a computer…) will soon be available as a paid version, for parents. The 9 express lessons stay free.", soon: "SOON",
    h1a: "Computer ", h1b: "maintenance", lead: "Discover the inside of a computer with short cartoon videos, then test yourself with a quiz.", seen: "lessons done", lesson: "LESSON", of: "of", play: "Play the video", pause: "Pause", replay: "↺ Watch again", voice: "Voice", keep: "Remember", quiz: "Mini-quiz", good: "🎉 Well done, correct answer! Lesson complete.", bad: "Not quite, try again!", next: "Next lesson →", end: "🏆 Well done, you now know the parts of a computer!", other: "← Youth workshops", safety: "Safety: never take a computer apart without an adult, and always unplug the cable first." },
} as const;

const KEY = "hcd-maintenance";

export default function CoursMaintenancePage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const L = lang as Lang;
  const li = L === "FR" ? 0 : 1;
  const t = TX[L];
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [tm, setTm] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voice, setVoice] = useState(false);
  const [pick, setPick] = useState<number | null>(null);
  const loaded = useRef(false);

  const les = LES[cur];
  const segs = li === 0 ? les.fr : les.en;
  const total = segs.length * SEG_MS;
  const seg = Math.min(segs.length - 1, Math.floor(tm / SEG_MS));

  useEffect(() => { document.title = lang === "FR" ? "Maintenance informatique — cours en dessins animés | HCD" : "Computer maintenance — cartoon course | HCD"; }, [lang]);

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

  useEffect(() => { setTm(0); setPlaying(false); setPick(null); }, [cur]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setTm((x) => Math.min(x + 100, total)), 100);
    return () => window.clearInterval(id);
  }, [playing, total]);
  useEffect(() => { if (playing && tm >= total) setPlaying(false); }, [tm, total, playing]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (!playing || !voice) return;
    const u = new SpeechSynthesisUtterance(segs[seg]);
    u.lang = li === 0 ? "fr-FR" : "en-GB"; u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }, [seg, playing, voice, cur, li]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel(); }, []);

  function toggle() {
    if (tm >= total) setTm(0);
    setPlaying((p) => !p);
  }
  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setTm(Math.max(0, Math.min(total - 1, Math.round(((e.clientX - r.left) / r.width) * total))));
  }
  function answer(i: number) {
    setPick(i);
    if (i === les.ok) setDone((d) => (d.includes(cur) ? d : [...d, cur]));
  }
  const fmt = (ms: number) => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const won = pick === les.ok;

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick mt-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="mt-two">
          <div className="st-card mt-card">
            <span className="mt-pill a">★ {done.length} / {LES.length} {t.seen}</span>
            <div className="mt-bar"><i style={{ width: Math.round((done.length / LES.length) * 100) + "%" }} /></div>
            <div className="mt-list">
              {LES.map((l, i) => (
                <button key={i} type="button" className={"mt-ls" + (done.includes(i) ? " done" : "") + (cur === i ? " cur" : "")} onClick={() => setCur(i)} aria-label={l.t[li]}>
                  <span className="n">{done.includes(i) ? "✓" : i + 1}</span><span className="tt">{l.t[li]}</span>
                </button>
              ))}
            </div>
            <div className="mt-sep">{t.locked}</div>
            <div className="mt-list">
              {LOCKED.map((l, i) => (
                <div key={i} className="mt-ls lock" aria-disabled="true"><span className="n">{LES.length + 1 + i}</span><span className="tt">{l[li]}</span></div>
              ))}
            </div>
          </div>
          <div className="st-card mt-card">
            <span className="mt-pill">{t.lesson} {cur + 1} {t.of} {LES.length}</span>
            <h2 className="mt-h2">{les.t[li]}</h2>
            <div className="mt-vid">
              <div className="mt-stage">
                <svg viewBox="0 0 860 320" role="img" aria-label={les.t[li]}>
                  <Scene n={cur} seg={seg} li={li} />
                </svg>
                {!playing && <button type="button" className="mt-big" onClick={toggle} aria-label={t.play}>▶</button>}
              </div>
              <div className="mt-cap"><span>{segs[seg]}</span></div>
              <div className="mt-ctl">
                <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play}>{playing ? "⏸" : "▶"}</button>
                <div className="mt-pb" onClick={seek}><i style={{ width: (tm / total) * 100 + "%" }} /></div>
                <span>{fmt(tm)} / {fmt(total)}</span>
                <button type="button" onClick={() => setVoice((v) => !v)} aria-pressed={voice} style={{ opacity: voice ? 1 : 0.55 }}>🔊 {t.voice}</button>
              </div>
            </div>
            <div className="mt-row">
              <div className="mt-box"><b>{t.keep}</b><ul>{(li === 0 ? les.kfr : les.ken).map((k, i) => <li key={i}>{k}</li>)}</ul></div>
              <div className="mt-box mt-q"><b className="t">{t.quiz}</b> — {les.q[li]}
                {les.o.map((op, i) => (
                  <button key={i} type="button" className={"mt-opt" + (pick === i ? (i === les.ok ? " ok" : " ko") : "")} onClick={() => answer(i)}>{op[li]}{pick === i && i === les.ok ? " ✓" : ""}</button>
                ))}
                {pick !== null && !won && <div style={{ color: "#f87171", marginTop: 8 }}>{t.bad}</div>}
              </div>
            </div>
            {won && <div className="mt-win">{done.length === LES.length ? t.end : t.good}</div>}
            <p className="st-lead" style={{ fontSize: ".8rem", marginTop: 12 }}>🛡️ {t.safety}</p>
            <div className="mt-row2">
              <button type="button" className="mt-btn" onClick={() => { setTm(0); setPlaying(true); }}>{t.replay}</button>
              {cur < LES.length - 1 && <button type="button" className={"mt-btn" + (won ? " go" : "")} onClick={() => setCur(cur + 1)}>{t.next}</button>}
              <a className="mt-btn" href="/ateliers-jeunes">{t.other}</a>
            </div>
            <div className="mt-paid"><span className="ic">🔒</span><div><b>{t.moreT}</b><p>{t.more}</p></div><span className="mt-pill a">{t.soon}</span></div>
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
