      {/* PORTFOLIO - VERSION IMAGE 2 */}
      <section id="portfolio" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50">
        
        {/* En-tête de section */}
        <div className="mb-14">
          <div className="text-[#5ce7f4] uppercase tracking-[4px] text-sm font-bold mb-4">
            03 / PORTFOLIO
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Nos domaines d'
            <span className="bg-gradient-to-r from-[#5ce7f4] via-[#588aff] to-[#8b5cf6] bg-clip-text text-transparent">
              intervention.
            </span>
          </h2>
          
          <p className="text-slate-400 text-lg max-w-2xl">
            Un aperçu des technologies et environnements au cœur de nos missions.
          </p>
        </div>

        {/* Grille de projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              id: "01",
              title: "Azure Arc",
              desc: "Gouvernance et visibilité des ressources hybrides.",
              icon: (
                <svg className="w-6 h-6 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              )
            },
            {
              id: "02",
              title: "Hyper-V",
              desc: "Architecture et sécurisation de la virtualisation.",
              icon: (
                <svg className="w-6 h-6 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              )
            },
            {
              id: "03",
              title: "VMware",
              desc: "Résilience des infrastructures virtualisées.",
              icon: (
                <svg className="w-6 h-6 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              )
            },
            {
              id: "04",
              title: "Wireshark",
              desc: "Analyse des flux réseau et investigation technique.",
              icon: (
                <svg className="w-6 h-6 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )
            },
            {
              id: "05",
              title: "SOC Lab",
              desc: "Expérimentation et amélioration de la détection.",
              icon: (
                <svg className="w-6 h-6 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12h4l3-9 5 18 3-9h4" />
                </svg>
              )
            },
            {
              id: "06",
              title: "Microsoft Sentinel",
              desc: "Corrélation des événements et réponse aux menaces.",
              icon: (
                <svg className="w-6 h-6 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              )
            },
          ].map((projet) => (
            <div
              key={projet.id}
              className="group glass-card p-8 rounded-2xl flex flex-col justify-between cursor-pointer border border-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden"
            >
              {/* Effet de lueur en arrière-plan (au survol) */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/10 blur-[50px] group-hover:bg-cyan-400/20 transition-all rounded-full pointer-events-none"></div>

              {/* Numéro du projet */}
              <div className="text-slate-500 font-mono text-sm tracking-wider mb-10">
                PROJET / {projet.id}
              </div>

              {/* Icône */}
              <div className="w-12 h-12 rounded-lg bg-[#14233c] border border-slate-700/50 flex items-center justify-center mb-6">
                {projet.icon}
              </div>

              {/* Titre et description */}
              <div className="mb-4 relative z-10">
                <h3 className="text-2xl font-bold mb-2 text-white">{projet.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{projet.desc}</p>
              </div>

              {/* Flèche en bas à droite */}
              <div className="absolute bottom-8 right-8 text-[#5ce7f4] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>
