export default function Home() {
  const projets = [
    "Azure Arc",
    "Hyper‑V",
    "VMware",
    "Wireshark",
    "SOC Lab",
    "Microsoft Sentinel",
  ];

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
    <main className="bg-[#050b14] text-white font-sans">
      
      {/* HERO - VERSION ÉPURÉE (Image 2) */}
      <section className="cyber-grid min-h-screen flex items-center relative overflow-hidden">
        
        {/* Grille de fond subtile */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          
          {/* Colonne de gauche : Texte */}
          <div className="flex flex-col items-start">
            
            <div className="text-[#5ce7f4] uppercase tracking-[0.2em] text-xs font-semibold mb-8">
              Votre partenaire en cybersécurité
            </div>

            <h1
              id="hero-title"
              className="text-7xl md:text-[5.5rem] font-bold leading-[1.05] tracking-tight mb-8"
            >
              Horizon
              <br />
              Cyber
              <br />
              Defense
            </h1>

            <p className="text-xl text-slate-300 mb-2">
              Sécurisez votre activité.
            </p>
            <p className="text-xl text-slate-300 mb-8">
              Anticipez les cybermenaces.
            </p>

            <p className="text-slate-400 max-w-lg mb-10 leading-relaxed">
              De l’audit à la surveillance continue, nous protégeons vos infrastructures
              et accompagnons votre transformation numérique.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="#contact"
                className="cyber-button bg-[#22d3ee] text-[#050b14] px-8 py-3.5 rounded font-bold text-sm tracking-wide"
              >
                Audit Gratuit
              </a>
              <a
                href="#expertises"
                className="cyber-button border border-[#22d3ee] text-white px-8 py-3.5 rounded font-semibold text-sm tracking-wide hover:bg-[#22d3ee]/10 transition"
              >
                Nos Services
              </a>
            </div>
          </div>

          {/* Colonne de droite : Le Logo / Hologramme (Simplifié) */}
          <div className="flex items-center justify-center relative">
            
            {/* Cercles concentriques de fond (Remplace le radar complexe) */}
            <div className="absolute w-[500px] h-[500px] rounded-full border border-cyan-500/10"></div>
            <div className="absolute w-[380px] h-[380px] rounded-full border border-cyan-500/20"></div>
            
            {/* Halo lumineux derrière le logo */}
            <div className="absolute w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full"></div>

            {/* Logo Central */}
            <div className="relative z-10 hcd-logo-container float-animation">
              <svg
                className="hcd-logo-svg"
                viewBox="0 0 64 64"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Forme du bouclier */}
                <path
                  d="M32 3 55 12v18c0 15-9 25-23 31C18 55 9 45 9 30V12Z"
                  fill="#0c1a2e"
                  stroke="#5ce7f4"
                  strokeWidth="1.5"
                />
                <path
                  d="M32 8 50 15v15c0 11-7 20-18 25-11-5-18-14-18-25V15Z"
                  fill="none"
                  stroke="#5ce7f4"
                  strokeWidth="0.5"
                  opacity="0.5"
                />
                
                {/* Texte HCD */}
                <text
                  x="32"
                  y="37"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="18"
                  fontWeight="800"
                  letterSpacing="1"
                >
                  HCD
                </text>
              </svg>
              <span className="logo-caption mt-2">
                HORIZON CYBER DEFENSE
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES - (Reste inchangé, Version Image 2 précédente) */}
      <section id="expertises" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50">
        <div className="mb-14">
          <div className="text-cyan-400 uppercase tracking-[4px] text-sm mb-4">
            01 / NOS EXPERTISES
          </div>
          <h2 className="text-[64px] leading-none font-bold mb-8">
            Une défense à{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              360°
            </span>.
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl">
            Des compétences complémentaires pour identifier les risques, renforcer votre environnement et garder une longueur d'avance.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {expertisesData.map((item) => (
            <div
              key={item.num}
              className="expertise-card-simple"
            >
              <h3>
                {item.title.split(' ').map((word, index) => {
                  const isHighlighted = item.highlight.includes(word);
                  return (
                    <span
                      key={index}
                      className={isHighlighted ? "highlight-blue" : "mr-1"}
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
      <section className="bg-[#0b1429] py-24 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div className="glass-card p-8 rounded-3xl">
            <h3 className="text-cyan-400 text-2xl mb-8">HCD Security Overview</h3>
            <div className="grid grid-cols-3 text-center">
              <div>
                <div className="metric-glow text-4xl font-bold">360°</div>
                <p>Visibilité</p>
              </div>
              <div>
                <div className="metric-glow text-4xl font-bold">24/7</div>
                <p>Surveillance</p>
              </div>
              <div>
                <div className="metric-glow text-4xl font-bold">PRO</div>
                <p>Approche</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-5xl font-bold">
              Votre sécurité,<span className="text-cyan-400"> notre priorité</span>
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
      <section id="portfolio" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50">
        <h2 className="text-5xl font-bold mb-12">Nos domaines d’intervention</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projets.map((projet) => (
            <div key={projet} className="glass-card p-8 rounded-2xl">
              <h3>{projet}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* HCD AI */}
      <section id="nexa-ai" className="bg-[#0b1429] py-24 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-cyan-400 uppercase tracking-[4px]">HCD AI</div>
            <h2 className="text-6xl font-bold mt-6">
              Rencontrez<span className="text-cyan-400"> HCD AI</span>
            </h2>
            <p className="mt-8 text-slate-300">Votre assistant intelligent dédié à la cybersécurité.</p>
          </div>
          <div className="flex justify-center">
            <div className="float-animation hcd-glow rounded-full border border-cyan-500 p-10">
              <div className="text-8xl">🤖</div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50">
        <h2 className="text-5xl font-bold mb-12">Parlons de votre sécurité</h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-300">Décrivez-nous vos besoins et nous reviendrons vers vous.</p>
          </div>
          <form className="glass-card rounded-3xl p-8">
            <input type="text" placeholder="Nom" className="w-full p-4 rounded-xl bg-slate-900 mb-4 border border-slate-800 focus:border-cyan-500 outline-none transition" />
            <input type="email" placeholder="Email" className="w-full p-4 rounded-xl bg-slate-900 mb-4 border border-slate-800 focus:border-cyan-500 outline-none transition" />
            <textarea rows={5} placeholder="Message" className="w-full p-4 rounded-xl bg-slate-900 mb-4 border border-slate-800 focus:border-cyan-500 outline-none transition" />
            <button className="cyber-button w-full bg-cyan-500 text-black py-4 rounded-xl font-bold hover:bg-cyan-400 transition">Demander un audit</button>
          </form>
        </div>
      </section>

      <footer className="py-10 border-t border-slate-800 text-center text-slate-500 text-sm">
        © 2026 Horizon Cyber Defense
      </footer>
    </main>
  );
}
