"use client";

import { useState } from "react";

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

const HERO_W = 900;
const mirror = (d: string) =>
  d.replace(/(-?\d+),(-?\d+)/g, (_m, x, y) => `${HERO_W - Number(x)},${y}`);

const HERO_FIBERS: { d: string; core: string; pulse: string; delay: number }[] = (() => {
  const left = [
    { d: "M-10,14 C150,14 250,40 352,72", core: "#2f8cff", pulse: "#9cc8ff", delay: 0 },
    { d: "M-10,70 C130,70 240,78 352,78", core: "#22d3ee", pulse: "#b8f7ff", delay: -1.1 },
    { d: "M-10,128 C150,128 250,108 352,83", core: "#2f8cff", pulse: "#9cc8ff", delay: -2.1 },
  ];
  const out: { d: string; core: string; pulse: string; delay: number }[] = [];
  for (const f of left) {
    out.push(f);
    out.push({ ...f, d: mirror(f.d), delay: f.delay - 0.55 });
  }
  out.push({ d: "M450,-10 L450,54", core: "#22d3ee", pulse: "#b8f7ff", delay: -0.6 });
  return out;
})();

export default function AcademyPage() {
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
          <div className="academy-hero" aria-hidden="false">
            <svg
              className="academy-fibers"
              width={HERO_W}
              height={150}
              viewBox={`0 0 ${HERO_W} 150`}
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <radialGradient id="hcdHalo">
                  <stop offset="0" stopColor="#22d3ee" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse className="fb-halo" cx="450" cy="76" rx="220" ry="60" fill="url(#hcdHalo)" />
              {HERO_FIBERS.map((f, i) => (
                <g key={i}>
                  <path className="fb-jk" d={f.d} />
                  <path
                    className="fb-co"
                    d={f.d}
                    style={{ stroke: f.core, filter: `drop-shadow(0 0 4px ${f.core})` }}
                  />
                  <path
                    className="fb-pu"
                    d={f.d}
                    pathLength={100}
                    style={{
                      stroke: f.pulse,
                      animationDelay: `${f.delay}s`,
                      filter: `drop-shadow(0 0 6px ${f.pulse})`,
                    }}
                  />
                </g>
              ))}
              <ellipse className="fb-ring" cx="450" cy="76" rx="150" ry="34" />
              <ellipse className="fb-ring2" cx="450" cy="76" rx="176" ry="43" />
            </svg>
            <div className="academy-badge">
              <i aria-hidden="true" />
              HCD ACADEMY
            </div>
          </div>

          <h1>Apprenez la cybersécurité autrement</h1>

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

        .academy-hero {
          position: relative;
          height: 150px;
          margin: 0 auto 10px;
          max-width: 900px;
          overflow: hidden;
        }

        .academy-fibers {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          pointer-events: none;
        }

        .fb-jk {
          fill: none;
          stroke: #0a2f6b;
          stroke-width: 7;
          stroke-linecap: round;
        }

        .fb-co {
          fill: none;
          stroke-width: 2.4;
          stroke-linecap: round;
        }

        .fb-pu {
          fill: none;
          stroke-width: 3.6;
          stroke-linecap: round;
          stroke-dasharray: 8 140;
          animation: hcdRun 3.2s linear infinite;
        }

        .fb-halo {
          transform-box: fill-box;
          transform-origin: center;
          animation: hcdBreathe 3.2s ease-in-out infinite;
        }

        .fb-ring {
          fill: none;
          stroke: #22d3ee;
          stroke-width: 1;
          opacity: 0.55;
          transform-box: fill-box;
          transform-origin: center;
          animation: hcdBreathe 3.2s ease-in-out infinite;
        }

        .fb-ring2 {
          fill: none;
          stroke: #5eead4;
          stroke-width: 1.2;
          stroke-dasharray: 3 11;
          opacity: 0.6;
          animation: hcdDash 3.2s linear infinite;
        }

        .academy-badge {
          position: absolute;
          left: 50%;
          top: 76px;
          transform: translate(-50%, -50%);
          display: inline-flex;
          align-items: center;
          gap: 11px;
          padding: 11px 26px;
          border: 1px solid #22d3ee;
          border-radius: 34px;
          color: #7fefff;
          background: rgba(5, 18, 40, 0.92);
          font-size: 14px;
          letter-spacing: 3px;
          white-space: nowrap;
          text-shadow: 0 0 10px rgba(34, 211, 238, 0.8);
          animation: hcdGlow 3.2s ease-in-out infinite;
        }

        .academy-badge i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #22d3ee;
          box-shadow: 0 0 9px #22d3ee;
        }

        @keyframes hcdRun {
          0% {
            stroke-dashoffset: 8;
          }
          85%,
          100% {
            stroke-dashoffset: -100;
          }
        }

        @keyframes hcdBreathe {
          0%,
          100% {
            opacity: 0.35;
            transform: scale(0.96);
          }
          55% {
            opacity: 1;
            transform: scale(1.04);
          }
        }

        @keyframes hcdDash {
          to {
            stroke-dashoffset: -56;
          }
        }

        @keyframes hcdGlow {
          0%,
          100% {
            box-shadow: 0 0 10px rgba(34, 211, 238, 0.25),
              inset 0 0 8px rgba(34, 211, 238, 0.1);
          }
          55% {
            box-shadow: 0 0 34px rgba(34, 211, 238, 0.8),
              inset 0 0 16px rgba(34, 211, 238, 0.28);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .fb-pu {
            display: none;
          }
          .fb-halo,
          .fb-ring,
          .fb-ring2,
          .academy-badge {
            animation: none;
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

          .fb-jk {
            stroke: #8fb4e0;
          }

          .academy-badge {
            background: #eaf6ff;
            color: #006f9c;
            text-shadow: none;
          }

          .academy-header p,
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