"use client";

import { useEffect, useRef, useState } from "react";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"], weight: ["900"], display: "swap" });

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Category = {
  title: string;
  icon: string;
  description: string;
  questions: Question[];
};

const categories: Category[] = [
  {
    title: "Cybersécurité",
    icon: "🔐",
    description: "Apprenez à protéger vos comptes et appareils.",
    questions: [
      {
        question: "Qu'est-ce que la cybersécurité ?",
        options: [
          "La protection des systèmes et données numériques",
          "La réparation des écrans",
          "La création de jeux vidéo",
        ],
        answer: 0,
        explanation:
          "La cybersécurité protège les appareils, les réseaux et les informations contre les menaces numériques.",
      },
      {
        question: "Quel mot de passe est le plus sécurisé ?",
        options: [
          "123456",
          "Une longue phrase de passe unique",
          "Votre prénom",
        ],
        answer: 1,
        explanation:
          "Un mot de passe long et unique est plus difficile à deviner.",
      },
      {
        question: "À quoi sert un antivirus ?",
        options: [
          "À détecter et bloquer certaines menaces",
          "À accélérer Internet",
          "À augmenter la mémoire",
        ],
        answer: 0,
        explanation:
          "Un antivirus aide à détecter et bloquer les logiciels malveillants.",
      },
      {
        question: "Pourquoi mettre à jour son ordinateur ?",
        options: [
          "Pour changer sa couleur",
          "Pour corriger des failles de sécurité",
          "Pour supprimer Internet",
        ],
        answer: 1,
        explanation:
          "Les mises à jour corrigent notamment des vulnérabilités.",
      },
      {
        question: "Qu'est-ce qu'un rançongiciel ?",
        options: [
          "Un logiciel de dessin",
          "Un logiciel malveillant qui bloque des données et réclame une rançon",
          "Un navigateur Internet",
        ],
        answer: 1,
        explanation:
          "Un rançongiciel peut rendre les données inaccessibles et demander un paiement.",
      },
      {
        question: "À quoi sert la double authentification ?",
        options: [
          "À renforcer la sécurité des connexions",
          "À doubler la vitesse du Wi-Fi",
          "À supprimer les fichiers",
        ],
        answer: 0,
        explanation:
          "Elle ajoute une vérification supplémentaire lors de la connexion.",
      },
      {
        question: "Que faire si un site demande votre mot de passe de manière suspecte ?",
        options: [
          "Le communiquer immédiatement",
          "Vérifier l'adresse et passer par le site officiel",
          "Envoyer le mot de passe par e-mail",
        ],
        answer: 1,
        explanation:
          "Il faut vérifier l'authenticité du site avant toute connexion.",
      },
      {
        question: "Pourquoi verrouiller son ordinateur ?",
        options: [
          "Pour empêcher les accès non autorisés",
          "Pour économiser Internet",
          "Pour augmenter le stockage",
        ],
        answer: 0,
        explanation:
          "Le verrouillage protège votre session lorsque vous vous absentez.",
      },
      {
        question: "Que signifie une faille de sécurité ?",
        options: [
          "Une faiblesse pouvant être exploitée",
          "Un problème de luminosité",
          "Une panne de clavier",
        ],
        answer: 0,
        explanation:
          "Une faille est une faiblesse qui peut compromettre la sécurité.",
      },
      {
        question: "Quel est le meilleur réflexe face à une cybermenace ?",
        options: [
          "Ignorer le problème",
          "Agir prudemment et signaler l'incident",
          "Partager ses identifiants",
        ],
        answer: 1,
        explanation:
          "La vigilance et le signalement permettent de mieux réagir.",
      },
    ],
  },

  {
    title: "Cloud",
    icon: "☁️",
    description: "Découvrez le stockage et les services en ligne.",
    questions: [
      {
        question: "Qu'est-ce que le cloud ?",
        options: [
          "Des services informatiques accessibles via Internet",
          "Un câble informatique",
          "Un antivirus",
        ],
        answer: 0,
        explanation:
          "Le cloud permet d'utiliser des ressources et services informatiques à distance.",
      },
      {
        question: "Quel service permet de stocker des fichiers en ligne ?",
        options: ["OneDrive", "Calculatrice", "Bloc-notes"],
        answer: 0,
        explanation:
          "OneDrive est un service de stockage et de partage de fichiers.",
      },
      {
        question: "Quel avantage offre le cloud ?",
        options: [
          "Accéder à ses fichiers depuis plusieurs appareils autorisés",
          "Supprimer tous les virus",
          "Ne jamais avoir besoin d'Internet",
        ],
        answer: 0,
        explanation:
          "Les fichiers peuvent être accessibles depuis différents appareils connectés.",
      },
      {
        question: "Le cloud est-il automatiquement sécurisé ?",
        options: [
          "Oui, toujours",
          "Non, il faut aussi protéger les comptes et les accès",
          "Il n'existe aucun risque",
        ],
        answer: 1,
        explanation:
          "La sécurité dépend notamment des configurations et des utilisateurs.",
      },
      {
        question: "Que faut-il protéger pour accéder au cloud ?",
        options: ["Ses identifiants", "Son fond d'écran", "Sa souris"],
        answer: 0,
        explanation:
          "Les identifiants donnent accès aux ressources et doivent rester confidentiels.",
      },
      {
        question: "Qu'est-ce qu'une synchronisation ?",
        options: [
          "La mise à jour de fichiers entre plusieurs emplacements",
          "La suppression d'Internet",
          "Le nettoyage du clavier",
        ],
        answer: 0,
        explanation:
          "La synchronisation permet de retrouver des versions actualisées de ses fichiers.",
      },
      {
        question: "Peut-on partager un fichier cloud avec une autre personne ?",
        options: [
          "Oui, en définissant les autorisations",
          "Non, jamais",
          "Uniquement avec une clé USB",
        ],
        answer: 0,
        explanation:
          "Les services cloud proposent généralement des options de partage.",
      },
      {
        question: "Que signifie sauvegarder dans le cloud ?",
        options: [
          "Conserver une copie de ses données sur un service distant",
          "Effacer les fichiers",
          "Éteindre son ordinateur",
        ],
        answer: 0,
        explanation:
          "Une sauvegarde cloud peut permettre de restaurer des données après un incident.",
      },
      {
        question: "Quel est un risque du partage public d'un document ?",
        options: [
          "Une divulgation involontaire",
          "Une amélioration automatique du fichier",
          "Une augmentation de la batterie",
        ],
        answer: 0,
        explanation:
          "Un lien public peut permettre à des personnes non prévues d'accéder au document.",
      },
      {
        question: "Quel réflexe adopter avant de partager un document ?",
        options: [
          "Vérifier les destinataires et leurs autorisations",
          "Le publier partout",
          "Désactiver toutes les protections",
        ],
        answer: 0,
        explanation:
          "Le contrôle des accès contribue à protéger les informations.",
      },
    ],
  },

  {
    title: "Data",
    icon: "📊",
    description: "Comprenez les données et leur protection.",
    questions: [
      {
        question: "Qu'est-ce qu'une donnée informatique ?",
        options: [
          "Une information enregistrée ou traitée numériquement",
          "Un câble réseau",
          "Un écran",
        ],
        answer: 0,
        explanation:
          "Une donnée peut être un texte, un nombre, une image ou une autre information.",
      },
      {
        question: "Qu'est-ce qu'une donnée personnelle ?",
        options: [
          "Une information permettant d'identifier une personne",
          "Une couleur",
          "Un logiciel",
        ],
        answer: 0,
        explanation:
          "Un nom ou une adresse e-mail peuvent être des données personnelles.",
      },
      {
        question: "Pourquoi sauvegarder ses données ?",
        options: [
          "Pour pouvoir les récupérer en cas de perte",
          "Pour ralentir son ordinateur",
          "Pour supprimer ses fichiers",
        ],
        answer: 0,
        explanation:
          "Les sauvegardes permettent de restaurer des informations après certains incidents.",
      },
      {
        question: "Que signifie analyser des données ?",
        options: [
          "Examiner des informations pour en tirer des conclusions",
          "Effacer tous les documents",
          "Changer d'écran",
        ],
        answer: 0,
        explanation:
          "L'analyse permet de comprendre des informations et d'identifier des tendances.",
      },
      {
        question: "Quel logiciel peut servir à organiser des données dans un tableau ?",
        options: ["Excel", "Paint", "Calculatrice"],
        answer: 0,
        explanation:
          "Excel permet de classer, calculer et représenter des données.",
      },
      {
        question: "Qu'est-ce qu'une base de données ?",
        options: [
          "Un ensemble organisé d'informations",
          "Un périphérique audio",
          "Un câble USB",
        ],
        answer: 0,
        explanation:
          "Une base de données facilite le stockage et la recherche d'informations.",
      },
      {
        question: "Pourquoi protéger les données clients ?",
        options: [
          "Pour préserver leur confidentialité",
          "Pour les rendre publiques",
          "Pour les envoyer à tous",
        ],
        answer: 0,
        explanation:
          "Les données clients doivent être utilisées et partagées de manière appropriée.",
      },
      {
        question: "À quoi sert un graphique ?",
        options: [
          "À représenter visuellement des informations",
          "À réparer un disque",
          "À créer un mot de passe",
        ],
        answer: 0,
        explanation:
          "Un graphique aide à comprendre des chiffres et des évolutions.",
      },
      {
        question: "Que faire avant de supprimer des données importantes ?",
        options: [
          "Vérifier leur utilité et les règles de conservation",
          "Tout supprimer immédiatement",
          "Les publier sur Internet",
        ],
        answer: 0,
        explanation:
          "Il faut vérifier les besoins de conservation et les éventuelles sauvegardes.",
      },
      {
        question: "Pourquoi limiter l'accès aux données ?",
        options: [
          "Pour éviter les consultations non autorisées",
          "Pour ralentir Internet",
          "Pour changer leur format",
        ],
        answer: 0,
        explanation:
          "Les droits d'accès permettent de réserver les informations aux personnes autorisées.",
      },
    ],
  },

  {
    title: "Sensibilisation",
    icon: "🛡️",
    description: "Adoptez les bons réflexes face aux risques numériques.",
    questions: [
      {
        question: "Qu'est-ce que le phishing ?",
        options: [
          "Une tentative de tromperie pour obtenir des informations",
          "Un logiciel de dessin",
          "Une sauvegarde",
        ],
        answer: 0,
        explanation:
          "Le phishing consiste à tromper une personne, souvent avec un faux message.",
      },
      {
        question: "Vous recevez un SMS suspect avec un lien. Que faire ?",
        options: [
          "Cliquer immédiatement",
          "Vérifier par un canal officiel indépendant",
          "Communiquer ses coordonnées bancaires",
        ],
        answer: 1,
        explanation:
          "Il est préférable de vérifier directement auprès du service concerné.",
      },
      {
        question: "Un inconnu demande votre code de connexion. Que faire ?",
        options: [
          "Le donner",
          "Refuser de le communiquer",
          "Le publier sur Internet",
        ],
        answer: 1,
        explanation:
          "Un code de connexion est confidentiel.",
      },
      {
        question: "Pourquoi faut-il se méfier des messages très urgents ?",
        options: [
          "Ils peuvent chercher à provoquer une réaction précipitée",
          "Ils sont toujours officiels",
          "Ils ne présentent aucun risque",
        ],
        answer: 0,
        explanation:
          "Les fraudeurs utilisent parfois l'urgence pour pousser à agir sans réfléchir.",
      },
      {
        question: "Vous trouvez une clé USB inconnue. Que faire ?",
        options: [
          "La brancher immédiatement",
          "Ne pas la connecter et la signaler",
          "La donner à un collègue pour la tester",
        ],
        answer: 1,
        explanation:
          "Un support inconnu peut présenter un risque informatique.",
      },
      {
        question: "Quel est le bon réflexe sur un Wi-Fi public ?",
        options: [
          "Éviter les connexions sensibles sans protection adaptée",
          "Désactiver tous les mots de passe",
          "Partager ses identifiants",
        ],
        answer: 0,
        explanation:
          "Un réseau public nécessite une vigilance particulière.",
      },
      {
        question: "Un message annonce un cadeau exceptionnel. Que faire ?",
        options: [
          "Vérifier l'authenticité de l'offre",
          "Envoyer immédiatement ses coordonnées bancaires",
          "Cliquer sans réfléchir",
        ],
        answer: 0,
        explanation:
          "Les fausses récompenses sont parfois utilisées pour attirer les victimes.",
      },
      {
        question: "Pourquoi vérifier l'adresse d'un expéditeur ?",
        options: [
          "Pour repérer certains signes de fraude",
          "Pour accélérer les messages",
          "Pour supprimer les publicités",
        ],
        answer: 0,
        explanation:
          "Une adresse inhabituelle peut être un indice de fraude, sans être une preuve suffisante.",
      },
      {
        question: "Que faire si vous avez cliqué sur un lien suspect ?",
        options: [
          "Ignorer systématiquement l'incident",
          "Signaler rapidement la situation et suivre les consignes de sécurité",
          "Communiquer vos mots de passe",
        ],
        answer: 1,
        explanation:
          "Un signalement rapide permet d'évaluer le risque et de prendre les mesures nécessaires.",
      },
      {
        question: "Quel est le meilleur comportement face à un message douteux ?",
        options: [
          "Prendre le temps de vérifier",
          "Agir dans la précipitation",
          "Transmettre ses informations personnelles",
        ],
        answer: 0,
        explanation:
          "Prendre le temps de vérifier réduit le risque de tomber dans un piège.",
      },
    ],
  },
];

const ARENA_W = 1000;
const ARENA_H = 300;

const makeRng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const mirrorPath = (d: string) =>
  (d.match(/[MLH]-?[\d.,-]+/g) ?? [])
    .map((t) => {
      const c = t[0];
      const v = t.slice(1);
      if (c === "H") return `H${ARENA_W - Number(v)}`;
      const [x, y] = v.split(",");
      return `${c}${ARENA_W - Number(x)},${y}`;
    })
    .join("");

const pathPoints = (d: string): [number, number][] => {
  const pts: [number, number][] = [];
  let y = 0;
  for (const t of d.match(/[MLH]-?[\d.,-]+/g) ?? []) {
    const v = t.slice(1);
    if (t[0] === "H") pts.push([Number(v), y]);
    else {
      const [px, py] = v.split(",").map(Number);
      y = py;
      pts.push([px, py]);
    }
  }
  return pts;
};

const RED = ["#ff1f4b", "#ff2d78", "#e11d8f", "#ff5a36"];
const CYAN = ["#22d3ee", "#2dd4bf", "#5eead4", "#38bdf8"];

type Fiber = { d: string; c: string; w: number; o: number; pulse: boolean; delay: number; dur: number };

const ARENA_FIBERS: Fiber[] = (() => {
  const r = makeRng(5);
  const out: Fiber[] = [];
  const strand = (left: boolean): string => {
    const y0 = -10 + r() * (ARENA_H + 20);
    const ey = 150 + (r() * 60 - 30);
    const t = y0 - 150;
    const x1 = 120 + r() * 100;
    const x2 = 230 + r() * 70;
    const x3 = 330 + r() * 50;
    const yc = y0 + (r() * 80 - 40);
    const f = (n: number) => n.toFixed(1);
    return left
      ? `M-10,${f(y0)} C${f(x1)},${f(yc)} ${f(x2)},${f(ey + t * 0.2)} ${f(x3)},${f(ey)}`
      : `M${ARENA_W + 10},${f(y0)} C${f(ARENA_W - x1)},${f(yc)} ${f(ARENA_W - x2)},${f(ey + t * 0.2)} ${f(ARENA_W - x3)},${f(ey)}`;
  };
  for (const left of [true, false]) {
    const pal = left ? RED : CYAN;
    for (let i = 0; i < 34; i++) {
      out.push({
        d: strand(left),
        c: pal[Math.floor(r() * pal.length)],
        w: [0.5, 0.7, 0.9][Math.floor(r() * 3)],
        o: Number((0.18 + r() * 0.24).toFixed(2)),
        pulse: false,
        delay: 0,
        dur: 0,
      });
    }
    for (let i = 0; i < 10; i++) {
      out.push({
        d: strand(left),
        c: pal[Math.floor(r() * pal.length)],
        w: 2,
        o: 1,
        pulse: true,
        delay: -Number((r() * 3.6).toFixed(2)),
        dur: [3.2, 3.6, 4.2][Math.floor(r() * 3)],
      });
    }
  }
  return out;
})();

const ARENA_LEFT = [
  "M-10,28 H190 L240,66 H430",
  "M-10,70 H90 L130,40 H330",
  "M-10,270 H190 L240,232 H430",
  "M-10,230 H90 L130,260 H330",
];

const ARENA_CIRCUITS = ARENA_LEFT.flatMap((d, i) => [
  { d, core: i % 2 === 0 ? "#ff3d6e" : "#e11d8f", delay: -i * 0.7 },
  { d: mirrorPath(d), core: i % 2 === 0 ? "#22d3ee" : "#5eead4", delay: -i * 0.7 - 0.35 },
]);

const ARENA_NODES = ARENA_CIRCUITS.flatMap((c) =>
  pathPoints(c.d)
    .filter(([x]) => x > 0 && x < ARENA_W)
    .map(([x, y], i) => ({ x, y, c: c.core, delay: -((i * 7 + Math.round(x)) % 30) / 10 })),
);

const ARENA_PARTICLES = (() => {
  const r = makeRng(9);
  return Array.from({ length: 44 }, () => {
    const left = 10 + Math.floor(r() * 980);
    return {
      left,
      top: 30 + Math.floor(r() * 240),
      size: r() > 0.66 ? 3 : 2,
      color: left < 420 ? "#ff5d7d" : left > 580 ? "#5eead4" : "#d9a8ff",
      delay: -Number((r() * 4).toFixed(2)),
      dur: [3, 4, 5][Math.floor(r() * 3)],
    };
  });
})();

const ARENA_TITLE = "HCD SKILL ARENA";

const TITLE_STRANDS: string[] = (() => {
  const r = makeRng(7);
  return Array.from({ length: 46 }, () => {
    const y = 6 + r() * 60;
    const a = r() * 7 + 1;
    const ph = r() * 6;
    let d = `M0,${y.toFixed(1)}`;
    for (let x = 0; x <= 760; x += 20) d += ` L${x},${(y + Math.sin(x / 70 + ph) * a).toFixed(1)}`;
    return d;
  });
})();

type TitleLink = { x1: number; x2: number; y: number; delay: number };

export default function AcademyPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [links, setLinks] = useState<TitleLink[]>([]);

  useEffect(() => {
    const h = titleRef.current;
    if (!h) return;
    let off = false;
    const measure = () => {
      if (off) return;
      const sp = Array.from(h.children) as HTMLElement[];
      const r = sp.map((e) => ({
        l: e.offsetLeft,
        r: e.offsetLeft + e.offsetWidth,
        c: e.textContent ?? "",
      }));
      const out: TitleLink[] = [];
      let n = 0;
      for (let i = 0; i < r.length - 1; i++) {
        const A = r[i];
        if (A.c.trim() === "") continue;
        const B = r[i + 1];
        const gap = B.c.trim() === "" && r[i + 2] ? r[i + 2] : B;
        const x1 = A.r + 1;
        const x2 = gap.l - 1;
        if (x2 - x1 < 2) continue;
        const ys = gap !== B ? [36] : [22, 36, 50];
        for (const y of ys) out.push({ x1, x2, y, delay: -((n++ % 9) * 0.2) });
      }
      setLinks(out);
    };
    document.fonts.ready.then(measure);
    return () => {
      off = true;
    };
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const mq = window.matchMedia(
      "(prefers-reduced-motion: reduce), (pointer: coarse)",
    );
    if (mq.matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", Math.max(-1, Math.min(1, x)).toFixed(3));
        el.style.setProperty("--my", Math.max(-1, Math.min(1, y)).toFixed(3));
      });
    };
    const leave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const [categoryIndex, setCategoryIndex] = useState<number | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const category =
    categoryIndex === null ? null : categories[categoryIndex];

  const question = category?.questions[questionIndex];

  function startQuiz(index: number) {
    setCategoryIndex(index);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  }

  function selectAnswer(index: number) {
    if (!question || selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === question.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (!category || selectedAnswer === null) return;

    if (questionIndex + 1 < category.questions.length) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  }

  const percentage = category
    ? Math.round((score / category.questions.length) * 100)
    : 0;

  return (
    <main className="academy">
      <div className="academy-container">
        <header className="academy-header">
          <div className="arena-hero" ref={heroRef}>
            <div className="arena-scene">
              <div className="arena-grid" aria-hidden="true" />
              <div className="arena-parts" aria-hidden="true">
                {ARENA_PARTICLES.map((p, i) => (
                  <i
                    key={i}
                    style={{
                      left: p.left,
                      top: p.top,
                      width: p.size,
                      height: p.size,
                      background: p.color,
                      boxShadow: `0 0 6px ${p.color}`,
                      animationDelay: `${p.delay}s`,
                      animationDuration: `${p.dur}s`,
                    }}
                  />
                ))}
              </div>
              <svg
                className="arena-circuits"
                width={ARENA_W}
                height={ARENA_H}
                viewBox={`0 0 ${ARENA_W} ${ARENA_H}`}
                aria-hidden="true"
                focusable="false"
              >
                {ARENA_FIBERS.map((f, i) =>
                  f.pulse ? (
                    <path
                      key={i}
                      className="fp"
                      d={f.d}
                      pathLength={100}
                      style={{ stroke: f.c, color: f.c, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }}
                    />
                  ) : (
                    <path key={i} d={f.d} stroke={f.c} strokeWidth={f.w} opacity={f.o} fill="none" />
                  ),
                )}
                {ARENA_CIRCUITS.map((c, i) => (
                  <g key={`c${i}`}>
                    <path className="ac-jk" d={c.d} />
                    <path
                      className="ac-co"
                      d={c.d}
                      style={{ stroke: c.core, filter: `drop-shadow(0 0 2px ${c.core})` }}
                    />
                    <path
                      className="cp"
                      d={c.d}
                      pathLength={100}
                      style={{ animationDelay: `${c.delay}s` }}
                    />
                  </g>
                ))}
                {ARENA_NODES.map((n, i) => (
                  <circle
                    key={`n${i}`}
                    className="ac-nd"
                    cx={n.x}
                    cy={n.y}
                    r={2.6}
                    fill={n.c}
                    style={{ animationDelay: `${n.delay}s` }}
                  />
                ))}
              </svg>
              <div className="arena-core" aria-hidden="true" />
              <div className="arena-portal" aria-hidden="true">
                <span className="ar r1b" />
                <span className="ar r1" />
                <span className="ar r2" />
                <span className="ar r3" />
              </div>
              <div className="arena-glass" aria-hidden="true" />
              <div className="arena-tw">
                <svg className="arena-strands" width={760} height={72} viewBox="0 0 760 72" aria-hidden="true" focusable="false">
                  {TITLE_STRANDS.map((d, i) => (
                    <path key={i} className="sf" d={d} />
                  ))}
                </svg>
                <svg className="arena-links" width={1} height={72} aria-hidden="true" focusable="false">
                  {links.map((l, i) => {
                    const m = (l.x1 + l.x2) / 2;
                    const d = `M${l.x1},${l.y} C${m},${l.y - 5} ${m},${l.y + 5} ${l.x2},${l.y}`;
                    return (
                      <g key={i}>
                        <path className="lk" d={d} />
                        <path className="lp" d={d} pathLength={44} style={{ animationDelay: `${l.delay}s` }} />
                        <circle className="ln" cx={l.x1} cy={l.y} r={1.8} style={{ animationDelay: `${l.delay}s` }} />
                        <circle className="ln" cx={l.x2} cy={l.y} r={1.8} style={{ animationDelay: `${l.delay}s` }} />
                      </g>
                    );
                  })}
                </svg>
                <div className={`arena-tl arena-tg ${orbitron.className}`} aria-hidden="true">
                  {ARENA_TITLE}
                </div>
                <h1 className={`arena-tl arena-title ${orbitron.className}`} ref={titleRef} aria-label={ARENA_TITLE}>
                  {ARENA_TITLE.split("").map((c, i) => (
                    <span key={i} aria-hidden="true">
                      {c === " " ? "\u00a0" : c}
                    </span>
                  ))}
                </h1>
                <div className={`arena-tl arena-t2 ${orbitron.className}`} aria-hidden="true">
                  {ARENA_TITLE}
                </div>
              </div>
              <svg className="arena-gauge gl" viewBox="0 0 70 70" aria-hidden="true" focusable="false">
                <circle className="c" cx="35" cy="35" r="30" />
                <circle className="a" cx="35" cy="35" r="30" />
                <circle className="b" cx="35" cy="35" r="23" />
                <text x="35" y="39" textAnchor="middle">CYB</text>
              </svg>
              <svg className="arena-gauge gr" viewBox="0 0 70 70" aria-hidden="true" focusable="false">
                <circle className="c" cx="35" cy="35" r="30" />
                <circle className="a" cx="35" cy="35" r="30" />
                <circle className="b" cx="35" cy="35" r="23" />
                <text x="35" y="39" textAnchor="middle">QUIZ</text>
              </svg>
              <p className="arena-hud" aria-hidden="true">
                CYBERSECURITY · CLOUD · DATA · AI
              </p>
            </div>
          </div>

          <p className="arena-tag">
            Testez vos connaissances. <b>Relevez les défis.</b> Développez vos
            compétences.
          </p>

          <p>
            Découvrez nos quiz interactifs pour développer vos
            connaissances en cybersécurité, cloud, data et
            sensibilisation numérique.
          </p>

          <p className="academy-subtitle">
            Des questions simples, des explications accessibles
            et une progression à votre rythme.
          </p>
        </header>

        {category === null && (
          <section className="academy-grid">
            {categories.map((item, index) => (
              <article className="academy-card" key={item.title}>
                <div className="academy-icon">{item.icon}</div>

                <h2>{item.title}</h2>

                <p>{item.description}</p>

                <div className="academy-card-info">
                  <span>{item.questions.length} questions</span>
                  <span>Débutant</span>
                </div>

                <button
                  type="button"
                  onClick={() => startQuiz(index)}
                >
                  Commencer le quiz →
                </button>
              </article>
            ))}

            <article className="academy-card academy-locked">
              <div className="academy-icon">🔒</div>

              <h2>Quiz Membres</h2>

              <p>
                Niveaux Intermédiaire et Difficile dans les 4 domaines.
                Réservé aux abonnés du site.
              </p>

              <div className="academy-card-info">
                <span>80 questions</span>
                <span>2 niveaux</span>
              </div>

              <a className="academy-lock-btn" href="/academy/membres">
                Accéder à l'espace membres 🔒
              </a>
            </article>
          </section>
        )}

        {category && !finished && question && (
          <section className="quiz-panel">
            <div className="quiz-top">
              <span>
                {category.icon} {category.title}
              </span>

              <span>
                Question {questionIndex + 1} /{" "}
                {category.questions.length}
              </span>
            </div>

            <div className="quiz-progress">
              <div
                style={{
                  width: `${
                    ((questionIndex + 1) /
                      category.questions.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <h2>{question.question}</h2>

            <div className="quiz-options">
              {question.options.map((option, index) => {
                const answered = selectedAnswer !== null;
                const isCorrect = index === question.answer;
                const isSelected = index === selectedAnswer;

                let className = "quiz-option";

                if (answered && isCorrect) {
                  className += " correct";
                } else if (answered && isSelected) {
                  className += " incorrect";
                }

                return (
                  <button
                    key={index}
                    type="button"
                    className={className}
                    disabled={answered}
                    onClick={() => selectAnswer(index)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="quiz-feedback" aria-live="polite">
                <strong>
                  {selectedAnswer === question.answer
                    ? "✅ Bonne réponse !"
                    : "❌ Ce n'est pas la bonne réponse."}
                </strong>

                <p>{question.explanation}</p>

                <button type="button" onClick={nextQuestion}>
                  {questionIndex + 1 === category.questions.length
                    ? "Voir mon résultat"
                    : "Question suivante →"}
                </button>
              </div>
            )}

            <button
              type="button"
              className="academy-back"
              onClick={() => setCategoryIndex(null)}
            >
              ← Retour aux catégories
            </button>
          </section>
        )}

        {category && finished && (
          <section className="quiz-result" aria-live="polite">
            <div className="result-icon">
              {percentage >= 70 ? "🏆" : "📚"}
            </div>

            <h2>Quiz terminé !</h2>

            <p>
              Vous avez obtenu {score} bonnes réponses sur{" "}
              {category.questions.length}.
            </p>

            <div className="result-score">{percentage} %</div>

            <p>
              {percentage >= 80
                ? "Excellent travail ! Vous maîtrisez les bases."
                : percentage >= 50
                ? "Bravo ! Continuez à développer vos connaissances."
                : "Chaque erreur est une occasion d'apprendre. Continuez !"}
            </p>

            <div className="result-actions">
              <button
                type="button"
                onClick={() => startQuiz(categoryIndex!)}
              >
                🔄 Recommencer
              </button>

              <button
                type="button"
                onClick={() => setCategoryIndex(null)}
              >
                Choisir un autre quiz
              </button>
            </div>
          </section>
        )}

        <footer className="academy-footer">
          <p>
            Horizon Cyber Defense • HCD Academy
          </p>

          <p>
            Apprendre, comprendre et adopter les bons réflexes numériques.
          </p>

          <a href="/">← Retour à l'accueil HCD</a>
        </footer>
      </div>

      <style jsx>{`
        .academy {
          min-height: 100vh;
          background: linear-gradient(135deg, #050b1c, #091a35);
          color: #ffffff;
          padding: 65px 20px;
          font-family: Arial, sans-serif;
        }

        .academy-container {
          max-width: 1150px;
          margin: auto;
        }

        .academy-header {
          text-align: center;
          margin-bottom: 55px;
        }

        .arena-hero {
          --mx: 0;
          --my: 0;
          --k: 1;
          position: relative;
          max-width: 1000px;
          height: calc(300px * var(--k));
          margin: 0 auto 18px;
          overflow: hidden;
          -webkit-mask-image: radial-gradient(ellipse 54% 54% at 50% 50%, #000 50%, transparent 100%);
          mask-image: radial-gradient(ellipse 54% 54% at 50% 50%, #000 50%, transparent 100%);
        }

        .arena-scene {
          position: absolute;
          left: 50%;
          top: 0;
          width: 1000px;
          height: 300px;
          overflow: hidden;
          transform: translateX(-50%) scale(var(--k));
          transform-origin: top center;
          background: linear-gradient(90deg, rgba(255, 40, 90, 0.1), rgba(150, 60, 200, 0.05) 50%, rgba(34, 211, 238, 0.1));
        }

        .arena-grid {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 110px;
          background: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0 1px, transparent 1px 50px),
            repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.04) 0 1px, transparent 1px 24px);
          -webkit-mask-image: linear-gradient(to top, #000, transparent);
          mask-image: linear-gradient(to top, #000, transparent);
          transform: perspective(220px) rotateX(40deg);
          transform-origin: bottom;
        }

        .arena-parts {
          position: absolute;
          inset: 0;
          transform: translate(calc(var(--mx) * -14px), calc(var(--my) * -9px));
          transition: transform 0.25s ease-out;
        }

        .arena-parts i {
          position: absolute;
          border-radius: 50%;
          opacity: 0;
          animation: arRise 4s linear infinite;
        }

        .arena-circuits {
          position: absolute;
          left: 0;
          top: 0;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }

        .ac-jk {
          fill: none;
          stroke: #0b1a33;
          stroke-width: 4;
          stroke-linejoin: round;
        }

        .ac-co {
          fill: none;
          stroke-width: 1.2;
          stroke-linejoin: round;
        }

        .cp {
          fill: none;
          stroke: #fff;
          stroke-width: 2.4;
          stroke-linecap: round;
          stroke-dasharray: 5 120;
          filter: drop-shadow(0 0 5px #fff);
          animation: arRun 3.6s linear infinite;
        }

        .fp {
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-dasharray: 4 130;
          filter: drop-shadow(0 0 4px currentColor);
          animation: arRun 3.6s linear infinite;
        }

        .ac-nd {
          animation: arBlink 2.4s ease-in-out infinite;
        }

        .arena-core {
          position: absolute;
          left: 290px;
          top: 55px;
          width: 420px;
          height: 190px;
          background: radial-gradient(ellipse at 40% 50%, rgba(255, 40, 110, 0.22), transparent 55%),
            radial-gradient(ellipse at 62% 50%, rgba(34, 211, 238, 0.32), transparent 58%);
          animation: arBreathe 3.6s ease-in-out infinite;
        }

        .arena-portal {
          position: absolute;
          left: 290px;
          top: -85px;
          width: 420px;
          height: 420px;
          perspective: 700px;
          transform: translate(calc(var(--mx) * 12px), calc(var(--my) * 7px));
          transition: transform 0.25s ease-out;
        }

        .ar {
          position: absolute;
          left: 50%;
          top: 50%;
          border-radius: 50%;
          transform-style: preserve-3d;
        }

        .r1 {
          width: 400px;
          height: 400px;
          margin: -200px;
          background: conic-gradient(#22d3ee, #5eead4, #22d3ee, #2f8cff, #c026d3 8%, #22d3ee 16%, #22d3ee);
          -webkit-mask: radial-gradient(circle, transparent 68.2%, #000 69.4%);
          mask: radial-gradient(circle, transparent 68.2%, #000 69.4%);
          animation: arS1 9s linear infinite;
          filter: drop-shadow(0 0 9px rgba(34, 211, 238, 0.8));
        }

        .r1b {
          width: 400px;
          height: 400px;
          margin: -200px;
          box-shadow: inset 0 0 40px rgba(34, 211, 238, 0.25);
          animation: arS1 9s linear infinite;
        }

        .r2 {
          width: 350px;
          height: 350px;
          margin: -175px;
          border: 1px dashed rgba(94, 234, 212, 0.7);
          animation: arS2 7s linear infinite;
        }

        .r3 {
          width: 300px;
          height: 300px;
          margin: -150px;
          background: conic-gradient(transparent 0 60%, #ff3d9a 70%, #c026d3 80%, transparent 90%);
          -webkit-mask: radial-gradient(circle, transparent 62%, #000 63%, #000 66%, transparent 67%);
          mask: radial-gradient(circle, transparent 62%, #000 63%, #000 66%, transparent 67%);
          animation: arS3 5s linear infinite;
          filter: drop-shadow(0 0 8px rgba(224, 40, 160, 0.8));
        }

        .arena-glass {
          position: absolute;
          left: 190px;
          top: 84px;
          width: 620px;
          height: 94px;
          border-radius: 20px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0.015));
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 8px 30px rgba(0, 0, 0, 0.55);
        }

        .arena-tw {
          position: absolute;
          left: 50%;
          top: 93px;
          height: 72px;
          transform: translateX(-50%);
        }

        .arena-strands {
          position: absolute;
          left: -60px;
          top: 0;
          overflow: visible;
          pointer-events: none;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
        }

        .arena-links {
          position: absolute;
          left: 0;
          top: 0;
          overflow: visible;
          pointer-events: none;
          z-index: 2;
        }

        .academy-header .arena-tl {
          margin: 0;
          font-size: 41px;
          font-weight: 900;
          line-height: 72px;
          letter-spacing: 9px;
          white-space: nowrap;
          text-transform: uppercase;
        }

        .academy-header .arena-title {
          position: relative;
          background: repeating-linear-gradient(100deg, rgba(30, 35, 45, 0.28) 0 1px, transparent 1px 3px),
            linear-gradient(180deg, #ffffff 0%, #ffffff 22%, #c4cad3 52%, #7d8591 78%, #f2f4f7 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 1px 0 #5f6672) drop-shadow(0 2px 0 #42484f) drop-shadow(0 3px 0 #262a2f);
        }

        .academy-header .arena-tg {
          position: absolute;
          left: 0;
          top: 0;
          color: transparent;
          -webkit-text-stroke: 1.4px #c4cad3;
          filter: drop-shadow(0 0 7px #c4cad3) drop-shadow(0 0 18px rgba(196, 202, 211, 0.7));
          animation: arBreathe 3.6s ease-in-out infinite;
        }

        .academy-header .arena-t2 {
          position: absolute;
          left: 0;
          top: 0;
          color: transparent;
          background: linear-gradient(100deg, transparent 38%, rgba(255, 255, 255, 0.95) 50%, transparent 62%);
          background-size: 300% 100%;
          background-position: 130% 0;
          -webkit-background-clip: text;
          background-clip: text;
          mix-blend-mode: screen;
          pointer-events: none;
          animation: arTitleSweep 3.6s ease-in-out infinite;
        }

        .sf {
          fill: none;
          stroke: #c4cad3;
          stroke-width: 0.5;
          opacity: 0.3;
        }

        .lk {
          fill: none;
          stroke: #c4cad3;
          stroke-width: 1.2;
          filter: drop-shadow(0 0 3px #c4cad3);
        }

        .lp {
          fill: none;
          stroke: #fff;
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-dasharray: 4 40;
          filter: drop-shadow(0 0 4px #c4cad3);
          animation: arLinkRun 1.8s linear infinite;
        }

        .ln {
          fill: #ffffff;
          filter: drop-shadow(0 0 4px #c4cad3);
          animation: arBlink 1.8s ease-in-out infinite;
        }

        @keyframes arTitleSweep {
          0%,
          12% {
            background-position: 130% 0;
          }
          58%,
          100% {
            background-position: -30% 0;
          }
        }

        @keyframes arLinkRun {
          to {
            stroke-dashoffset: -88;
          }
        }

        .arena-gauge {
          position: absolute;
          top: 150px;
          width: 70px;
          height: 70px;
          transform: translateY(-50%);
        }

        .arena-gauge.gl {
          left: 105px;
          color: #ff3d6e;
        }

        .arena-gauge.gr {
          right: 105px;
          color: #22d3ee;
        }

        .arena-gauge circle {
          fill: none;
          stroke: currentColor;
          transform-box: fill-box;
          transform-origin: center;
        }

        .arena-gauge .a {
          stroke-width: 3;
          stroke-dasharray: 60 160;
          animation: arSpin 4s linear infinite;
        }

        .arena-gauge .b {
          stroke-width: 1.5;
          stroke-dasharray: 3 6;
          animation: arSpin 6s linear infinite reverse;
        }

        .arena-gauge .c {
          stroke-width: 1;
          opacity: 0.28;
        }

        .arena-gauge text {
          font: bold 11px Consolas, monospace;
          stroke: none;
        }

        .arena-gauge.gl text {
          fill: #ffb3c4;
        }

        .arena-gauge.gr text {
          fill: #9ff3ff;
        }

        .academy-header p.arena-hud {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 34px;
          max-width: none;
          margin: 0;
          text-align: center;
          font: 10px/1.5 Consolas, monospace;
          letter-spacing: 3px;
          color: #a9b6c0;
          opacity: 0.85;
        }

        .academy-header p.arena-tag {
          max-width: 760px;
          margin: 4px auto 22px;
          color: #c9d6de;
          font-size: clamp(15px, 2.4vw, 18px);
          letter-spacing: 0.5px;
        }

        .arena-tag b {
          background: linear-gradient(90deg, #ff5d7d, #5eead4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-weight: 700;
        }

        @media (max-width: 1040px) {
          .arena-hero {
            --k: 0.85;
          }
        }

        @media (max-width: 860px) {
          .arena-hero {
            --k: 0.7;
          }
        }

        @media (max-width: 660px) {
          .arena-hero {
            --k: 0.52;
          }
        }

        @media (max-width: 480px) {
          .arena-hero {
            --k: 0.38;
          }
        }

        @keyframes arRun {
          0% {
            stroke-dashoffset: 5;
          }
          85%,
          100% {
            stroke-dashoffset: -100;
          }
        }

        @keyframes arBlink {
          0%,
          100% {
            opacity: 0.35;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes arBreathe {
          0%,
          100% {
            opacity: 0.55;
          }
          55% {
            opacity: 1;
          }
        }

        @keyframes arSweep {
          0%,
          15% {
            left: -120px;
          }
          55%,
          100% {
            left: 700px;
          }
        }

        @keyframes arRise {
          from {
            transform: translateY(0);
            opacity: 0;
          }
          20% {
            opacity: 0.8;
          }
          to {
            transform: translateY(-70px);
            opacity: 0;
          }
        }

        @keyframes arSpin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes arS1 {
          from {
            transform: rotateX(68deg) rotateZ(0);
          }
          to {
            transform: rotateX(68deg) rotateZ(360deg);
          }
        }

        @keyframes arS2 {
          from {
            transform: rotateX(68deg) rotateZ(360deg);
          }
          to {
            transform: rotateX(68deg) rotateZ(0);
          }
        }

        @keyframes arS3 {
          from {
            transform: rotateX(76deg) rotateZ(0);
          }
          to {
            transform: rotateX(76deg) rotateZ(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cp,
          .fp,
          .lp,
          .arena-t2 {
            display: none;
          }
          .ar,
          .ac-nd,
          .ln,
          .academy-header .arena-tg,
          .arena-core,
          .arena-gauge circle,
          .arena-parts i {
            animation: none;
          }
          .arena-parts i {
            opacity: 0.5;
          }
          .arena-portal,
          .arena-parts {
            transition: none;
            transform: none;
          }
        }

        .academy-header h1 {
          font-size: clamp(30px, 5vw, 48px);
          margin-bottom: 20px;
        }

        .academy-header p {
          max-width: 760px;
          margin: 12px auto;
          color: #b8c9e6;
          line-height: 1.8;
        }

        .academy-subtitle {
          color: #7ddfff !important;
        }

        .academy-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 22px;
        }

        .academy-card {
          background: #0b1b37;
          border: 1px solid #214574;
          border-radius: 18px;
          padding: 28px;
          transition: 0.3s;
          display: flex;
          flex-direction: column;
        }

        .academy-card:hover {
          transform: translateY(-6px);
          border-color: #00d9ff;
          box-shadow: 0 10px 35px #00d9ff15;
        }

        .academy-icon {
          font-size: 36px;
          margin-bottom: 20px;
        }

        .academy-card h2 {
          font-size: 22px;
          margin-bottom: 14px;
        }

        .academy-card p {
          color: #b8c9e6;
          line-height: 1.7;
          flex: 1;
        }

        .academy-locked {
          border-style: dashed;
          border-color: #f5b942;
        }

        .academy-lock-btn {
          display: block;
          text-align: center;
          text-decoration: none;
          background: linear-gradient(135deg, #f5b942, #e48a12);
          padding: 13px 18px;
          border-radius: 10px;
          color: #1b1204;
          font-weight: bold;
          transition: 0.2s;
        }

        .academy-lock-btn:hover {
          filter: brightness(1.12);
        }

        .academy-card-info {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin: 25px 0;
          color: #70dfff;
          font-size: 13px;
        }

        button {
          cursor: pointer;
          font: inherit;
        }

        .academy-card button,
        .quiz-feedback button,
        .result-actions button {
          background: linear-gradient(135deg, #00cfff, #0077ff);
          border: none;
          padding: 13px 18px;
          border-radius: 10px;
          color: #ffffff;
          font-weight: bold;
          transition: 0.2s;
        }

        .academy-card button:hover,
        .quiz-feedback button:hover,
        .result-actions button:hover {
          filter: brightness(1.15);
        }

        .quiz-panel,
        .quiz-result {
          max-width: 800px;
          margin: auto;
          background: #0b1b37;
          border: 1px solid #214574;
          border-radius: 20px;
          padding: 35px;
        }

        .quiz-top {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          color: #7ddfff;
          margin-bottom: 20px;
        }

        .quiz-progress {
          height: 8px;
          background: #193456;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 35px;
        }

        .quiz-progress div {
          height: 100%;
          background: #00d9ff;
          transition: width 0.3s;
        }

        .quiz-panel h2 {
          font-size: 25px;
          line-height: 1.5;
          margin-bottom: 30px;
        }

        .quiz-options {
          display: grid;
          gap: 14px;
        }

        .quiz-option {
          width: 100%;
          padding: 17px;
          text-align: left;
          border-radius: 12px;
          border: 1px solid #31517b;
          background: #102747;
          color: white;
          transition: 0.2s;
        }

        .quiz-option:not(:disabled):hover {
          border-color: #00d9ff;
          background: #15375e;
        }

        .quiz-option:disabled {
          cursor: default;
          opacity: 1;
        }

        .quiz-option.correct {
          border-color: #20d58b;
          background: #0c4638;
        }

        .quiz-option.incorrect {
          border-color: #ff6579;
          background: #4c2034;
        }

        .quiz-feedback {
          margin-top: 25px;
          padding: 20px;
          border-radius: 12px;
          background: #102b4b;
        }

        .quiz-feedback p {
          line-height: 1.7;
          color: #c7d8ec;
          margin: 12px 0 20px;
        }

        .academy-back {
          margin-top: 25px;
          background: transparent;
          border: none;
          color: #7ddfff;
        }

        .quiz-result {
          text-align: center;
        }

        .result-icon {
          font-size: 60px;
          margin-bottom: 20px;
        }

        .result-score {
          font-size: 64px;
          color: #00d9ff;
          font-weight: bold;
          margin: 30px 0;
        }

        .quiz-result p {
          color: #c7d8ec;
          line-height: 1.7;
        }

        .result-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 15px;
          margin-top: 30px;
        }

        .academy-footer {
          text-align: center;
          margin-top: 70px;
          color: #8da8c9;
          font-size: 14px;
          line-height: 1.8;
        }

        .academy-footer a {
          display: inline-block;
          margin-top: 15px;
          color: #00d9ff;
          text-decoration: none;
        }

        button:focus-visible,
        a:focus-visible {
          outline: 3px solid #ffffff;
          outline-offset: 3px;
        }

        @media (max-width: 600px) {
          .academy {
            padding: 40px 15px;
          }

          .quiz-panel,
          .quiz-result {
            padding: 22px;
          }

          .quiz-panel h2 {
            font-size: 21px;
          }
        }

        @media (prefers-color-scheme: light) {
          .academy {
            background: linear-gradient(135deg, #eaf5ff, #f7fbff);
            color: #10243f;
          }

          .academy-card,
          .quiz-panel,
          .quiz-result {
            background: #ffffff;
            border-color: #b9d1ea;
          }

          .arena-hero {
            background: #071326;
            border-radius: 18px;
            -webkit-mask-image: none;
            mask-image: none;
          }

          .academy-header p.arena-tag {
            color: #1f5f86;
          }

          .arena-tag b {
            color: #006f9c;
          }

          .academy-header p:not(.arena-tag),
          .academy-card p,
          .quiz-result p {
            color: #3f5672;
          }

          .academy-card-info,
          .quiz-top,
          .academy-back {
            color: #006f9c;
          }

          .quiz-option {
            background: #edf5ff;
            border-color: #b9d1ea;
            color: #10243f;
          }

          .quiz-option:not(:disabled):hover {
            background: #dceeff;
          }

          .quiz-option.correct {
            background: #d5f5e6;
          }

          .quiz-option.incorrect {
            background: #ffe1e5;
          }

          .quiz-feedback {
            background: #edf5ff;
          }

          .quiz-feedback p {
            color: #3f5672;
          }

          .academy-footer {
            color: #526985;
          }
        }
      `}</style>
    </main>
  );
}