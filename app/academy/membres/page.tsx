"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "./quiz.module.css";
import type { CategoryId, Level, Question } from "../../_lib/quizData";

type Screen = "home" | "levels" | "questions" | "result";
type Auth = "loading" | "yes" | "no";

const categories: {
  id: CategoryId;
  icon: string;
  title: string;
  description: string;
}[] = [
  {
    id: "cyber",
    icon: "🔐",
    title: "Cybersécurité",
    description: "Renforcez vos compétences en sécurité informatique.",
  },
  {
    id: "cloud",
    icon: "☁️",
    title: "Cloud",
    description: "Explorez les infrastructures et la sécurité cloud.",
  },
  {
    id: "data",
    icon: "📊",
    title: "Data",
    description: "Maîtrisez la protection et la gestion des données.",
  },
  {
    id: "awareness",
    icon: "🛡️",
    title: "Sensibilisation",
    description: "Développez les bons réflexes face aux cybermenaces.",
  },
];

export default function MembersQuizPage() {
  const [auth, setAuth] = useState<Auth>("loading");
  const [screen, setScreen] = useState<Screen>("home");
  const [category, setCategory] = useState<CategoryId>("cyber");
  const [level, setLevel] = useState<Level>("intermediaire");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [validated, setValidated] = useState(false);
  const [score, setScore] = useState(0);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [request, setRequest] = useState<"idle" | "sending" | "ok" | "error">("idle");

  // Le serveur dit si le visiteur est un membre (cookie envoyé après acceptation).
  useEffect(() => {
    fetch("/api/membres/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setAuth(d && d.member ? "yes" : "no"))
      .catch(() => setAuth("no"));
  }, []);

  const current = questions[index];
  const categoryInfo = categories.find((c) => c.id === category)!;

  function chooseCategory(id: CategoryId) {
    setCategory(id);
    setLoadError("");
    setScreen("levels");
  }

  // Les questions sont demandées au serveur : sans accès membre, elles ne sont jamais envoyées.
  async function startQuiz(selectedLevel: Level) {
    if (busy) return;
    setBusy(true);
    setLoadError("");
    try {
      const res = await fetch(`/api/membres/quiz?cat=${category}&level=${selectedLevel}`, { cache: "no-store" });
      if (res.status === 401) {
        setAuth("no");
        return;
      }
      const data = await res.json();
      if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) throw new Error("load");
      setQuestions(data.questions as Question[]);
      setLevel(selectedLevel);
      setIndex(0);
      setScore(0);
      setSelected(null);
      setValidated(false);
      setScreen("questions");
    } catch {
      setLoadError("Impossible de charger les questions. Réessayez dans un instant.");
    } finally {
      setBusy(false);
    }
  }

  function validateAnswer() {
    if (selected === null || validated || !current) return;

    if (selected === current.answer) {
      setScore((previous) => previous + 1);
    }

    setValidated(true);
  }

  function nextQuestion() {
    if (index + 1 >= questions.length) {
      setScreen("result");
      return;
    }

    setIndex((previous) => previous + 1);
    setSelected(null);
    setValidated(false);
  }

  async function requestAccess(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setRequest("sending");
    try {
      const res = await fetch("/api/membres/demande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), website: fd.get("website") }),
      });
      if (!res.ok) throw new Error("send");
      setRequest("ok");
      form.reset();
    } catch {
      setRequest("error");
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <a href="/" className={styles.brand}>
            HCD <span>HORIZON CYBER DEFENSE</span>
          </a>

          {auth === "yes" ? (
            <button className={styles.back} onClick={() => setScreen("home")}>
              ← Accueil des quiz
            </button>
          ) : (
            <a className={styles.back} href="/academy">
              ← Quiz gratuits
            </a>
          )}
        </header>

        {auth === "loading" && (
          <section className={styles.panel} aria-live="polite">
            <p>Chargement…</p>
          </section>
        )}

        {auth === "no" && (
          <section className={styles.panel}>
            <div className={styles.lockIcon} aria-hidden="true">
              🔒
            </div>

            <h1>Espace membres</h1>

            <p>Ce quiz est réservé aux abonnés du site Horizon Cyber Defense.</p>

            <ul className={styles.lockList}>
              <li>✔ 4 domaines : Cybersécurité, Cloud, Data, Sensibilisation</li>
              <li>✔ 2 niveaux : Intermédiaire et Difficile</li>
              <li>✔ 80 questions corrigées et expliquées</li>
            </ul>

            {request === "ok" ? (
              <p className={styles.msgOk} role="status">
                Merci ! Votre demande est envoyée. Vous recevrez un e-mail de confirmation dès qu’elle sera acceptée.
              </p>
            ) : (
              <form className={styles.form} onSubmit={requestAccess}>
                <label htmlFor="m-name">Votre nom</label>
                <input id="m-name" name="name" type="text" required maxLength={100} autoComplete="name" />

                <label htmlFor="m-email">Votre e-mail</label>
                <input id="m-email" name="email" type="email" required maxLength={200} autoComplete="email" />

                <input className={styles.hp} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                <button className={styles.primary} type="submit" disabled={request === "sending"}>
                  {request === "sending" ? "Envoi en cours…" : "Demander l’accès 🔒"}
                </button>

                {request === "error" && (
                  <p className={styles.msgErr} role="status">
                    L’envoi a échoué. Réessayez dans un instant.
                  </p>
                )}
              </form>
            )}

            <p className={styles.note}>
              Déjà accepté ? Ouvrez le lien personnel reçu dans votre e-mail de confirmation.
            </p>

            <a className={styles.linkBack} href="/academy">
              ← Retour aux quiz gratuits
            </a>
          </section>
        )}

        {auth === "yes" && screen === "home" && (
          <>
            <div className={styles.intro}>
              <span className={styles.badge}>HCD CYBER ACADEMY · MEMBRES 🔓</span>
              <h1>Testez vos connaissances</h1>
              <p>
                Cybersécurité, Cloud, Data et Sensibilisation.
                Choisissez votre domaine et relevez le défi.
              </p>
            </div>

            <div className={styles.grid}>
              {categories.map((item) => (
                <article className={styles.card} key={item.id}>
                  <div className={styles.icon}>{item.icon}</div>

                  <h2>{item.title}</h2>

                  <p>{item.description}</p>

                  <div className={styles.meta}>
                    <span>10 questions</span>
                    <span>2 niveaux</span>
                  </div>

                  <button
                    className={styles.primary}
                    onClick={() => chooseCategory(item.id)}
                  >
                    Commencer le quiz →
                  </button>
                </article>
              ))}
            </div>
          </>
        )}

        {auth === "yes" && screen === "levels" && (
          <section className={styles.panel}>
            <div className={styles.bigIcon}>{categoryInfo.icon}</div>

            <h1>{categoryInfo.title}</h1>

            <p>Choisissez votre niveau de difficulté.</p>

            <div className={styles.levelGrid}>
              <button
                className={styles.levelCard}
                disabled={busy}
                onClick={() => startQuiz("intermediaire")}
              >
                <span>🟠</span>
                <strong>Intermédiaire</strong>
                <small>10 questions</small>
                <small>Connaissances et situations pratiques</small>
              </button>

              <button
                className={styles.levelCard}
                disabled={busy}
                onClick={() => startQuiz("difficile")}
              >
                <span>🔴</span>
                <strong>Difficile</strong>
                <small>10 questions</small>
                <small>Analyse technique et cas professionnels</small>
              </button>
            </div>

            {loadError && (
              <p className={styles.msgErr} role="status">
                {loadError}
              </p>
            )}
          </section>
        )}

        {auth === "yes" && screen === "questions" && current && (
          <section className={styles.panel}>
            <div className={styles.questionHeader}>
              <span>
                {categoryInfo.title} ·{" "}
                {level === "intermediaire" ? "Intermédiaire" : "Difficile"}
              </span>

              <span>
                Question {index + 1}/{questions.length}
              </span>
            </div>

            <div className={styles.progress}>
              <div
                style={{
                  width: `${((index + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className={styles.question}>{current.question}</h2>

            <div className={styles.answers}>
              {current.options.map((option, optionIndex) => {
                let className = styles.answer;

                if (validated && optionIndex === current.answer) {
                  className += ` ${styles.correct}`;
                } else if (validated && optionIndex === selected) {
                  className += ` ${styles.incorrect}`;
                } else if (selected === optionIndex) {
                  className += ` ${styles.selected}`;
                }

                return (
                  <button
                    key={optionIndex}
                    className={className}
                    disabled={validated}
                    onClick={() => setSelected(optionIndex)}
                  >
                    <span>{String.fromCharCode(65 + optionIndex)}.</span>
                    {option}
                  </button>
                );
              })}
            </div>

            {validated && (
              <div className={styles.explanation} role="status">
                <strong>
                  {selected === current.answer
                    ? "✅ Bonne réponse !"
                    : "❌ Réponse incorrecte"}
                </strong>

                <p>{current.explanation}</p>
              </div>
            )}

            <button
              className={styles.primary}
              disabled={!validated && selected === null}
              onClick={validated ? nextQuestion : validateAnswer}
            >
              {validated
                ? index + 1 === questions.length
                  ? "Voir mon résultat →"
                  : "Question suivante →"
                : "Valider ma réponse"}
            </button>
          </section>
        )}

        {auth === "yes" && screen === "result" && (
          <section className={styles.panel}>
            <div className={styles.bigIcon}>🏆</div>

            <h1>Quiz terminé !</h1>

            <div className={styles.score}>
              {score}/{questions.length}
            </div>

            <p>
              {score >= 9
                ? "Excellente maîtrise !"
                : score >= 7
                ? "Très bon résultat !"
                : score >= 5
                ? "Bon début, continuez à progresser."
                : "Poursuivez votre entraînement."}
            </p>

            <div className={styles.actions}>
              <button
                className={styles.primary}
                disabled={busy}
                onClick={() => startQuiz(level)}
              >
                Recommencer
              </button>

              <button
                className={styles.secondary}
                onClick={() => setScreen("levels")}
              >
                Changer de niveau
              </button>
            </div>

            {loadError && (
              <p className={styles.msgErr} role="status">
                {loadError}
              </p>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
