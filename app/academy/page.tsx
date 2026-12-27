"use client";

import { useEffect, useRef, useState } from "react";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"], weight: ["800"], display: "swap" });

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

const AR = { cx: 500, rx: 420, ry: 34, base: 215, th: 42, tiers: 3, n: 41 };
const f1 = (v: number) => v.toFixed(1);

const ARENA = (() => {
  const { cx, rx, ry, base, th, tiers, n } = AR;
  const dth = ((176 * Math.PI) / 180) / (n - 1);
  const ang = (i: number) => (-88 * Math.PI) / 180 + i * dth;
  const yb = (t: number) => base + ry * Math.cos(t);
  const wave = (t: number) => ((t * 180) / Math.PI + 88) / 176;

  const arches: { d: string; delay: number }[] = [];
  const windows: { x: number; y: number; w: number; h: number; delay: number }[] = [];
  const lines: { d: string; delay: number; rim: boolean }[] = [];

  for (let k = 0; k < tiers; k++) {
    const pts: string[] = [];
    for (let i = 0; i < n; i++) {
      const t = ang(i);
      const x = cx + rx * Math.sin(t);
      const y = yb(t) - k * th;
      pts.push(`${f1(x)},${f1(y)}`);
      const w = rx * Math.cos(t) * dth * 0.62;
      const ht = th * 0.66;
      if (w > 3) {
        const r = w / 2;
        arches.push({
          d: `M${f1(x - r)},${f1(y - 2)} L${f1(x - r)},${f1(y - ht + r)} A${f1(r)},${f1(r)} 0 0 1 ${f1(x + r)},${f1(y - ht + r)} L${f1(x + r)},${f1(y - 2)} Z`,
          delay: -wave(t) * 3,
        });
      }
    }
    lines.push({ d: "M" + pts.join(" L"), delay: -k, rim: false });
  }

  const top: string[] = [];
  const mid: string[] = [];
  const outline: string[] = [];
  const topRev: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = ang(i);
    const x = cx + rx * Math.sin(t);
    const y = yb(t) - tiers * th;
    mid.push(`${f1(x)},${f1(y)}`);
    top.push(`${f1(x)},${f1(y - th * 0.9)}`);
    outline.push(`${f1(x)},${f1(yb(t))}`);
    const w = rx * Math.cos(t) * dth * 0.34;
    if (w > 2) windows.push({ x: x - w / 2, y: y - th * 0.78, w, h: th * 0.38, delay: -wave(t) * 3 - 0.4 });
  }
  for (let i = n - 1; i >= 0; i--) topRev.push(top[i]);
  lines.push({ d: "M" + top.join(" L"), delay: -2.2, rim: true });
  lines.push({ d: "M" + mid.join(" L"), delay: 0, rim: false });

  const fill = "M" + outline.join(" L") + " L" + topRev.join(" L") + " Z";
  const rings = [
    { rx: 402, ry: 31, dy: 0, o: 0.3 },
    { rx: 366, ry: 27, dy: 6, o: 0.26 },
    { rx: 330, ry: 23, dy: 12, o: 0.22 },
    { rx: 294, ry: 19, dy: 18, o: 0.18 },
    { rx: 258, ry: 15, dy: 24, o: 0.14 },
  ];
  return { arches, windows, lines, fill, rings };
})();

const ARENA_BEAMS = [
  { x: 380, w: 3, d: 0 },
  { x: 430, w: 5, d: 0.6 },
  { x: 478, w: 7, d: 1.2 },
  { x: 517, w: 5, d: 1.8 },
  { x: 570, w: 4, d: 2.4 },
  { x: 615, w: 3, d: 0.9 },
];

const ARENA_PARTS = [
  [430, 70, 0],
  [470, 60, 0.7],
  [520, 66, 1.4],
  [560, 72, 2.1],
  [500, 54, 2.7],
  [455, 62, 1.1],
  [545, 58, 0.3],
  [410, 76, 1.9],
];

export default function AcademyPage() {
  const heroRef = useRef<HTMLDivElement>(null);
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
              <svg
                className="arena-svg"
                width={1000}
                height={300}
                viewBox="0 0 1000 300"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient id="hcdWall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#0a2a55" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#050b1c" stopOpacity="0.9" />
                  </linearGradient>
                  <linearGradient id="hcdBeam" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#7dd3fc" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="hcdOpen">
                    <stop offset="0" stopColor="#bdf3ff" stopOpacity="0.9" />
                    <stop offset="0.4" stopColor="#22d3ee" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="hcdHalo">
                    <stop offset="0" stopColor="#050b1c" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#050b1c" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse className="ar-glow" cx="500" cy="63" rx="330" ry="60" fill="url(#hcdOpen)" />
                <g className="ar-par">
                  {ARENA_BEAMS.map((b, i) => (
                    <rect
                      key={i}
                      className="ar-bm"
                      x={b.x}
                      y={0}
                      width={b.w}
                      height={70}
                      fill="url(#hcdBeam)"
                      style={{ animationDelay: `${-b.d}s` }}
                    />
                  ))}
                </g>
                {ARENA.rings.map((r, i) => (
                  <ellipse
                    key={i}
                    cx="500"
                    cy={63 + r.dy}
                    rx={r.rx}
                    ry={r.ry}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth={1}
                    opacity={r.o}
                  />
                ))}
                <ellipse cx="500" cy="63" rx={AR.rx} ry={AR.ry} fill="none" stroke="#7dd3fc" strokeWidth={1.3} opacity={0.7} />
                <path d={ARENA.fill} fill="url(#hcdWall)" />
                {ARENA.lines.map((l, i) => (
                  <g key={i}>
                    <path className={l.rim ? "ar-tl ar-rim" : "ar-tl"} d={l.d} />
                    <path className="ar-tp" d={l.d} pathLength={100} style={{ animationDelay: `${l.delay}s` }} />
                  </g>
                ))}
                {ARENA.arches.map((a, i) => (
                  <path key={i} className="ar-a" d={a.d} style={{ animationDelay: `${a.delay.toFixed(2)}s` }} />
                ))}
                {ARENA.windows.map((w, i) => (
                  <rect
                    key={i}
                    className="ar-a"
                    x={w.x}
                    y={w.y}
                    width={w.w}
                    height={w.h}
                    style={{ animationDelay: `${w.delay.toFixed(2)}s` }}
                  />
                ))}
                <ellipse cx="500" cy="138" rx="300" ry="46" fill="url(#hcdHalo)" />
              </svg>
              <div className="ar-parts" aria-hidden="true">
                {ARENA_PARTS.map(([x, y, d], i) => (
                  <i key={i} style={{ left: x, top: y, animationDelay: `${-d}s` }} />
                ))}
              </div>
              <h1 className={`arena-title ${orbitron.className}`}>HCD SKILL ARENA</h1>
              <p className="arena-hud">CYBERSECURITY · CLOUD · DATA · AI</p>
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
          -webkit-mask-image: radial-gradient(ellipse 58% 62% at 50% 50%, #000 60%, transparent 100%);
          mask-image: radial-gradient(ellipse 58% 62% at 50% 50%, #000 60%, transparent 100%);
        }

        .arena-scene {
          position: absolute;
          left: 50%;
          top: 0;
          width: 1000px;
          height: 300px;
          transform: translateX(-50%) scale(var(--k));
          transform-origin: top center;
        }

        .arena-svg {
          position: absolute;
          left: 0;
          top: 0;
          transform: translate(calc(var(--mx) * 6px), calc(var(--my) * 4px));
          transition: transform 0.25s ease-out;
        }

        .ar-par {
          transform: translate(calc(var(--mx) * -10px), calc(var(--my) * -6px));
          transition: transform 0.25s ease-out;
        }

        .ar-glow {
          animation: arGl 3s ease-in-out infinite;
        }

        .ar-bm {
          opacity: 0.5;
          animation: arBr 3s ease-in-out infinite;
        }

        .ar-a {
          fill: rgba(34, 211, 238, 0.1);
          stroke: #5ee7ff;
          stroke-width: 0.9;
          opacity: 0.5;
          animation: arLit 3s ease-in-out infinite;
        }

        .ar-tl {
          fill: none;
          stroke: #38bdf8;
          stroke-width: 1.2;
          opacity: 0.8;
        }

        .ar-rim {
          stroke: #bdf3ff;
          stroke-width: 1.5;
          opacity: 0.95;
        }

        .ar-tp {
          fill: none;
          stroke: #fff;
          stroke-width: 2.4;
          stroke-linecap: round;
          stroke-dasharray: 3 97;
          filter: drop-shadow(0 0 5px #7dd3fc);
          animation: arRun 3s linear infinite;
        }

        .ar-parts {
          position: absolute;
          inset: 0;
          transform: translate(calc(var(--mx) * -14px), calc(var(--my) * -9px));
          transition: transform 0.25s ease-out;
          pointer-events: none;
        }

        .ar-parts i {
          position: absolute;
          width: 2px;
          height: 2px;
          border-radius: 50%;
          background: #bdf3ff;
          box-shadow: 0 0 6px #22d3ee;
          opacity: 0;
          animation: arRise 3s linear infinite;
        }

        .academy-header .arena-title {
          position: absolute;
          left: 0;
          right: 0;
          top: 106px;
          margin: 0;
          text-align: center;
          font-size: 46px;
          font-weight: 800;
          line-height: 60px;
          letter-spacing: 7px;
          white-space: nowrap;
          color: #fff;
          text-shadow: 0 0 14px rgba(5, 11, 28, 0.95), 0 0 4px rgba(5, 11, 28, 0.9),
            0 0 22px rgba(125, 211, 252, 0.7), 0 2px 4px rgba(0, 0, 0, 0.6);
          animation: arTitleGlow 3s ease-in-out infinite;
        }

        .academy-header p.arena-hud {
          position: absolute;
          left: 0;
          right: 0;
          top: 172px;
          max-width: none;
          margin: 0;
          text-align: center;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.5;
          letter-spacing: 6px;
          color: #d4f3ff;
          text-shadow: 0 0 8px #050b1c, 0 0 14px #050b1c;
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

        @keyframes arLit {
          0%,
          100% {
            opacity: 0.42;
            fill: rgba(34, 211, 238, 0.06);
          }
          12% {
            opacity: 1;
            fill: rgba(125, 240, 255, 0.38);
          }
          30% {
            opacity: 0.5;
          }
        }

        @keyframes arRun {
          from {
            stroke-dashoffset: 3;
          }
          to {
            stroke-dashoffset: -100;
          }
        }

        @keyframes arBr {
          0%,
          100% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.75;
          }
        }

        @keyframes arGl {
          0%,
          100% {
            opacity: 0.55;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes arRise {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          20% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(-44px);
            opacity: 0;
          }
        }

        @keyframes arTitleGlow {
          0%,
          100% {
            text-shadow: 0 0 14px rgba(5, 11, 28, 0.95), 0 0 4px rgba(5, 11, 28, 0.9),
              0 0 16px rgba(125, 211, 252, 0.5), 0 2px 4px rgba(0, 0, 0, 0.6);
          }
          50% {
            text-shadow: 0 0 14px rgba(5, 11, 28, 0.95), 0 0 4px rgba(5, 11, 28, 0.9),
              0 0 28px rgba(125, 211, 252, 0.95), 0 2px 4px rgba(0, 0, 0, 0.6);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ar-tp {
            display: none;
          }
          .ar-a,
          .ar-bm,
          .ar-glow,
          .ar-parts i,
          .academy-header .arena-title {
            animation: none;
          }
          .ar-parts i {
            opacity: 0.5;
          }
          .arena-svg,
          .ar-par,
          .ar-parts {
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