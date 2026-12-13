export default function Home() {
  const projets = [
    "Azure Arc",
    "Hyper‑V",
    "VMware",
    "Wireshark",
    "SOC Lab",
    "Microsoft Sentinel",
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

      {/* SERVICES */}
      <section
        id="expertises"
        className="max-w-7xl mx-auto py-24 px-6"
      >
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

        <div className="grid lg:grid-cols-3 gap-5">
          {[
            {
              num: "01",
              title: "Audit Cybersécurité",
              desc: "Évaluez votre posture de sécurité et identifiez les priorités d'action.",
              icon: "🎯",
            },
            {
              num: "02",
              title: "Gestion des Vulnérabilités",
              desc: "Détectez, hiérarchisez et corrigez les failles avant leur exploitation.",
              icon: "🪲",
            },
            {
              num: "03",
              title: "SOC / SIEM",
              desc: "Centralisez les signaux et améliorez la détection des incidents.",
              icon: "🛰️",
            },
            {
              num: "04",
              title: "Microsoft 365",
              desc: "Protégez la collaboration, les identités et les données de vos équipes.",
              icon: "📦",
            },
            {
              num: "05",
              title: "Azure & Azure Arc",
              desc: "Unifiez la gouvernance et la sécurité de vos environnements hybrides.",
              icon: "☁️",
            },
            {
              num: "06",
              title: "Hyper‑V",
              desc: "Consolidez et sécurisez vos infrastructures virtualisées.",
              icon: "🖥️",
            },
            {
              num: "07",
              title: "VMware",
              desc: "Optimisez la résilience de vos plateformes et charges de travail.",
              icon: "📚",
            },
            {
              num: "08",
              title: "Sécurité Réseau",
              desc: "Maîtrisez les flux et renforcez chaque point d'accès à vos systèmes.",
              icon: "🔗",
            },
            {
              num: "09",
              title: "Sensibilisation Cyber",
              desc: "Faites de vos collaborateurs votre première ligne de défense.",
              icon: "🎓",
            },
          ].map((item) => (
            <article
              key={item.num}
              className="expertise-card glass-card"
            >
              <span className="card-number">
                {item.num}
              </span>

              <div className="expertise-icon">
                {item.icon}
              </div>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* SECURITY - VERSION ÉPURÉE (Image 2) */}
      <section className="bg-[#0b1429] py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Carte de gauche : Metrics */}
          <div className="glass-card p-10 rounded-2xl">
            <h3 className="text-[#5ce7f4] text-lg font-medium mb-10">
              HCD Security Overview
            </h3>

            <div className="grid grid-cols-3 text-center">
              <div className="flex flex-col items-center">
                <div className="metric-glow text-4xl font-bold mb-2">360°</div>
                <p className="text-slate-300 text-sm">Visibilité</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="metric-glow text-4xl font-bold mb-2">24/7</div>
                <p className="text-slate-300 text-sm">Surveillance</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="metric-glow text-4xl font-bold mb-2">PRO</div>
                <p className="text-slate-300 text-sm">Approche</p>
              </div>
            </div>
          </div>

          {/* Colonne de droite : Texte et liste */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-10">
              Votre sécurité, <span className="text-[#5ce7f4]">notre priorité</span>
            </h2>

            {/* Liste à puces avec checkmarks violets/bleus */}
            <ul className="space-y-5">
              {[
                "Expertise Cloud",
                "Surveillance Continue",
                "Protection des Données",
                "Accompagnement PME & Collectivités",
              ].map((item, index) => (
                <li key={index} className="flex items-center text-slate-300 text-lg">
                  <span className="text-[#8b5cf6] mr-4 text-xl font-bold">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* PORTFOLIO */}
      <section
        id="portfolio"
        className="max-w-7xl mx-auto py-24 px-6"
      >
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
      <section
        id="nexa-ai"
        className="bg-[#0b1429] py-24"
      >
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
      <section
        id="contact"
        className="max-w-7xl mx-auto py-24 px-6"
      >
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
