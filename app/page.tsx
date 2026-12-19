"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const mascotRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Effet pour faire suivre la boule avec la souris
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!mascotRef.current || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const mascotRect = mascotRef.current.getBoundingClientRect();

      // Calcul du centre du conteneur
      const centerX = containerRect.left + containerRect.width / 2;
      const centerY = containerRect.top + containerRect.height / 2;

      // Distance entre la souris et le centre (limité pour ne pas sortir de l'écran)
      const deltaX = (e.clientX - centerX) * 0.1; // 0.1 pour réduire l'amplitude
      const deltaY = (e.clientY - centerY) * 0.1;

      // Application de la transformation
      mascotRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className="bg-[#070c1b] text-white">
      {/* ... (HERO, SERVICES, SECURITY, PORTFOLIO restent inchangés, je garde le code court pour la lisibilité) ... */}
      
      {/* HCD AI - VERSION BOULE DE FEU SUIVI DU CURSEUR */}
      <section id="nexa-ai" className="bg-[#0b1429] py-24 border-t border-slate-800/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Colonne de gauche (Texte) */}
          <div className="relative z-10">
            <div className="text-[#5ce7f4] uppercase tracking-[4px] text-sm font-bold mb-6 flex items-center gap-2">
              <span>✦</span> VOTRE ALLIÉE CYBER INTELLIGENTE
            </div>
            <h2 className="text-6xl md:text-7xl font-bold leading-[1.1] mb-8">
              Rencontrez<br />
              <span className="bg-gradient-to-r from-[#5ce7f4] to-[#588aff] bg-clip-text text-transparent">
                HCD AI
              </span>
            </h2>
            <p className="text-slate-300 text-lg mb-10 max-w-lg leading-relaxed">
              La nouvelle mascotte de Horizon Cyber Defense. Une présence futuriste 
              à vos côtés pour comprendre les menaces, éclairer vos décisions et 
              garder une longueur d'avance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="glass-card p-5 rounded-xl border border-slate-700/50">
                <div className="w-8 h-8 rounded-lg bg-[#14233c] flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2">Protection</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Une défense pensée pour vos enjeux.</p>
              </div>
              <div className="glass-card p-5 rounded-xl border border-slate-700/50">
                <div className="w-8 h-8 rounded-lg bg-[#14233c] flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2">Analyse IA</h4>
                <p className="text-slate-400 text-xs leading-relaxed">Des signaux transformés en clarté.</p>
              </div>
              <div className="glass-card p-5 rounded-xl border border-slate-700/50">
                <div className="w-8 h-8 rounded-lg bg-[#14233c] flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-white font-bold mb-2">Réactivité</h4>
                <p className="text-slate-400 text-xs leading-relaxed">La bonne action au bon moment.</p>
              </div>
            </div>

            <div className="flex gap-4 flex-wrap">
              <a href="#contact" className="cyber-button bg-gradient-to-r from-[#5ce7f4] to-[#588aff] text-[#070c1b] px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                HCD <span className="text-xl">💬</span>
              </a>
              <a href="#contact" className="cyber-button border border-slate-600 hover:border-[#5ce7f4] text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors">
                Découvrir HCD <span>→</span>
              </a>
            </div>
          </div>

          {/* Colonne de droite : Boule de plasma interactive */}
          <div 
            ref={containerRef}
            className="flex justify-center items-center relative h-[500px] w-full overflow-hidden"
          >
            
            {/* Halo lumineux de fond */}
            <div className="absolute w-[450px] h-[450px] bg-[#5ce7f4]/10 blur-[100px] rounded-full pointer-events-none"></div>

            {/* Conteneur de la boule principale qui suit la souris */}
            <div 
              ref={mascotRef}
              className="relative z-10 w-72 h-72 flex items-center justify-center transition-transform duration-100 ease-out"
            >
              
              {/* Couche de plasma 1 (Tourbillon bleu clair) */}
              <div className="absolute inset-0 rounded-full opacity-80 animate-plasma-spin blur-[10px]"
                   style={{
                     background: 'conic-gradient(from 90deg, transparent, rgba(92, 231, 244, 0.7), transparent, rgba(88, 138, 255, 0.7), transparent)'
                   }}>
              </div>

              {/* Couche de plasma 2 (Volutes plus rapides, sens inverse) */}
              <div className="absolute inset-4 rounded-full opacity-90 blur-[15px]"
                   style={{
                     background: 'conic-gradient(from 180deg, transparent, rgba(92, 231, 244, 0.9), transparent, rgba(139, 92, 246, 0.6), transparent)',
                     animation: 'plasma-spin 8s linear infinite reverse'
                   }}>
              </div>

              {/* Noyau central intense */}
              <div className="relative z-20 w-32 h-32 bg-white rounded-full blur-[30px] opacity-80 animate-pulse"></div>
              
              {/* Reflet brillant pour le volume */}
              <div className="absolute top-10 left-12 w-20 h-12 bg-white/50 rounded-full blur-[12px] transform rotate-[-45deg] z-30"></div>
            </div>

            {/* Les 2 satellites (Bleu et Vert) qui gravitent autour */}
            <div className="absolute w-5 h-5 bg-[#5ce7f4] rounded-full shadow-[0_0_20px_#5ce7f4] animate-[orbit-1_8s_linear_infinite] z-20"></div>
            <div className="absolute w-4 h-4 bg-[#10b981] rounded-full shadow-[0_0_15px_#10b981] animate-[orbit-2_12s_linear_infinite_reverse] z-20"></div>

          </div>
        </div>
      </section>

      {/* ... (CONTACT et FOOTER restent inchangés) ... */}
    </main>
  );
}
