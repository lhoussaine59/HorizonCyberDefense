export default function Home() {
  const projets = [
    "Azure Arc",
    "Hyper‑V",
    "VMware",
    "Wireshark",
    "SOC Lab",
    "Microsoft Sentinel",
  ];

  // Données spécifiques pour la section Expertises (Version Image 2)
  const expertisesData = [
    { num: "01", title: "Audit Cybersécurité", highlight: [] },
    { num: "02", title: "Gestion des Vulnérabilités", highlight: [] },
    { num: "03", title: "SOC / SIEM", highlight: [] },
    { num: "04", title: "Microsoft 365", highlight: [] },
    { num: "05", title: "Azure & Azure Arc", highlight: ["Azure", "&", "Azure", "Arc"] },
    { num: "06", title: "Hyper-V", highlight: ["Hyper-V"] },
    { num: "07", title: "VMware", highlight: ["VMware"] },
    { num: "08", title: "Sécurité Réseau", highlight: ["Sécurité", "Réseau"] },
    { num: "09", title: "Sensibilisation Cyber", highlight: ["Sensibilisation", "Cyber"] },
  ];

  return (
    <main className="bg-[#070c1b] text-white">
      {/* HERO */}
      <section className="cyber-grid min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="text-cyan-400 uppercase tracking-[4px] text-sm">
              Votre partenaire en cybersécurité
            </div>

            <h1
              id="hero-title"
              className="text-6xl md:text-8xl font-bold mt-6"
            >
              Horizon
              <br />
              Cyber Defense
            </h1>

            <p className="text-xl mt-6 text-slate-300">
              Sécurisez votre activité.
              <br />
              Anticipez les cybermenaces.
            </p>

            <p className="text-slate-400 mt-6 max-w-xl">
              De l’audit à la surveillance continue,
              nous protégeons vos infrastructures
              et accompagnons votre transformation numérique.
            </p>

            <div className="flex gap-4 mt-10 flex-wrap">
              <a
                href="#contact"
                className="cyber-button bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold"
              >
                Audit Gratuit
              </a>
              <a
                href="#expertises"
                className="cyber-button border border-cyan-500 px-6 py-3 rounded-lg"
              >
                Nos Services
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative float-animation">
              <div className="w-[380px] h-[380px] relative">
                <div className="radar-ring"></div>
                <div className="radar-sweep"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="logo-core hcd-logo-container">
                    <svg
                      className="hcd-logo-svg"
                      viewBox="0 0 64 64"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M32 3 55 12v18c0 15-9 25-23 31C18 55 9 45 9 30V12Z"
                        fill="#0c2038"
                        stroke="#73e8f2"
                        strokeWidth="2"
                      />
                      <path
                        d="M32 8 50 15v15c0 11-7 20-18 25-11-5-18-14-18-25V15Z"
                        fill="none"
                        stroke="#618fff"
                        strokeWidth="1"
                        opacity="0.75"
                      />
                      <path
                        d="M15 23h-7m7 18h-6m40-18h7m-7 18h6"
                        stroke="#5ce7f4"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <circle cx="8" cy="23" r="2" fill="#5ce7f4" />
                      <circle cx="56" cy="41" r="2" fill="#5ce7f4" />
                      <text
                        x="32"
                        y="37"
                        textAnchor="middle"
                        fill="#e5fbff"
                        fontSize="17"
                        fontWeight="700"
                      >
                        HCD
                      </text>
                      <path
                        d="M23 42h18"
                        stroke="#5ce7f4"
                        strokeWidth="1.6"
                      />
                    </svg>
                    <span className="logo-caption">
                      HORIZON CYBER DEFENSE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES - VERSION IMAGE 2 */}
      <section id="expertises" className="max-w-7xl mx-auto py-24 px-6">
        <div className="mb-14">
          <div className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
            01 / NOS EXPERTISES
          </div>

          <h2 className="text-[64px] leading-none font-bold mb-8">
            Une défense à{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              360°
            </span>
            .
          </h2>

          <p className="text-slate-400 text-lg max-w-3xl">
            Des compétences complémentaires pour identifier
            les risques, renforcer votre environnement et
            garder une longueur d'avance.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {expertisesData.map((item) => (
            <div
              key={item.num}
              // Design de la carte simplifiée (Image 2) : fond uni, bordure fine
              className="bg-[#0f172a] border border-slate-700/60 rounded-lg p-6 flex items-center hover:border-cyan-500/50 transition-colors duration-300"
            >
              <h3 className="text-lg font-semibold text-white">
                {/* Logique pour appliquer le surlignage bleu sur certains mots */}
                {item.title.split(' ').map((word, index) => {
                  const isHighlighted = item.highlight.includes(word);
                  return (
                    <span
                      key={index}
                      className={
                        isHighlighted
                          ? "bg-blue-700 text-white px-1.5 py-0.5 mr-1 inline-block"
                          : "mr-1"
                      }
                    >
                      {word}
                    </span>
                  );
                })}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* SECURITY */}
      <section className="bg-[#0b1429] py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div className="glass-card p-8 rounded-3xl">
            <h3 className="text-cyan-400 text-2xl mb-8">
              HCD Security Overview
            </h3>

            <div className="grid grid-cols-3 text-center">
              <div>
                <div className="metric-glow text-4xl font-bold">
                  360°
                </div>
                <p>Visibilité</p>
              </div>
              <div>
                <div className="metric-glow text-4xl font-bold">
                  24/7
                </div>
                <p>Surveillance</p>
              </div>
              <div>
                <div className="metric-glow text-4xl font-bold">
                  PRO
                </div>
                <p>Approche</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-5xl font-bold">
              Votre sécurité,
              <span className="text-cyan-400">
                {" "}notre priorité
              </span>
            </h2>

            <div className="space-y-5 mt-10 text-slate-300">
              <p>✔ Expertise Cloud</p>
              <p>✔ Surveillance Continue</p>
              <p>✔ Protection des Données</p>
              <p>✔ Accompagnement PME & Collectivités</p>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="max-w-7xl mx-auto py-24 px-6">
        <h2 className="text-5xl font-bold mb-12">
          Nos domaines d’intervention
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projets.map((projet) => (
            <div
              key={projet}
              className="glass-card p-8 rounded-2xl"
            >
              <h3>{projet}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* HCD AI */}
      <section id="nexa-ai" className="bg-[#0b1429] py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-cyan-400 uppercase tracking-[4px]">
              HCD AI
            </div>

            <h2 className="text-6xl font-bold mt-6">
              Rencontrez
              <span className="text-cyan-400">
                {" "}HCD AI
              </span>
            </h2>

            <p className="mt-8 text-slate-300">
              Votre assistant intelligent dédié à la cybersécurité.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="float-animation hcd-glow rounded-full border border-cyan-500 p-10">
              <div className="text-8xl">
                🤖
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-7xl mx-auto py-24 px-6">
        <h2 className="text-5xl font-bold mb-12">
          Parlons de votre sécurité
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-300">
              Décrivez-nous vos besoins
              et nous reviendrons vers vous.
            </p>
          </div>

          <form className="glass-card rounded-3xl p-8">
            <input
              type="text"
              placeholder="Nom"
              className="w-full p-4 rounded-xl bg-slate-900 mb-4"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 rounded-xl bg-slate-900 mb-4"
            />
            <textarea
              rows={5}
              placeholder="Message"
              className="w-full p-4 rounded-xl bg-slate-900 mb-4"
            />
            <button
              className="cyber-button w-full bg-cyan-500 text-black py-4 rounded-xl font-bold"
            >
              Demander un audit
            </button>
          </form>
        </div>
      </section>

      <footer className="py-10 border-t border-slate-800 text-center text-slate-400">
        © 2026 Horizon Cyber Defense
      </footer>
    </main>
  );
}
