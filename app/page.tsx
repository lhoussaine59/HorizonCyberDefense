"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const mascotRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!mascotRef.current || !containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const centerX = containerRect.left + containerRect.width / 2;
      const centerY = containerRect.top + containerRect.height / 2;
      const deltaX = (e.clientX - centerX) * 0.08; 
      const deltaY = (e.clientY - centerY) * 0.08;
      mascotRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const portfolioData = [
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

            <h1 id="hero-title" className="text-6xl md:text-8xl font-bold mt-6">
              Horizon<br />Cyber Defense
            </h1>

            <p className="text-xl mt-6 text-slate-300">
              Sécurisez votre activité.<br />Anticipez les cybermenaces.
            </p>

            <p className="text-slate-400 mt-6 max-w-xl">
              De l’audit à la surveillance continue, nous protégeons vos infrastructures et accompagnons votre transformation numérique.
            </p>

            <div className="flex gap-4 mt-10 flex-wrap">
              <a href="#contact" className="cyber-button bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold">
                Audit Gratuit
              </a>
              <a href="#expertises" className="cyber-button border border-cyan-500 px-6 py-3 rounded-lg">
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
                    <svg className="hcd-logo-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                      <path d="M32 3 55 12v18c0 15-9 25-23 31C18 55 9 45 9 30V12Z" fill="#0c2038" stroke="#73e8f2" strokeWidth="2" />
                      <path d="M32 8 50 15v15c0 11-7 20-18 25-11-5-18-14-18-25V15Z" fill="none" stroke="#618fff" strokeWidth="1" opacity="0.75" />
                      <path d="M15 23h-7m7 18h-6m40-18h7m-7 18h6" stroke="#5ce7f4" strokeWidth="1.8" strokeLinecap="round" />
                      <circle cx="8" cy="23" r="2" fill="#5ce7f4" />
                      <circle cx="56" cy="41" r="2" fill="#5ce7f4" />
                      <text x="32" y="37" textAnchor="middle" fill="#e5fbff" fontSize="17" fontWeight="700">HCD</text>
                      <path d="M23 42h18" stroke="#5ce7f4" strokeWidth="1.6" />
                    </svg>
                    <span className="logo-caption">HORIZON CYBER DEFENSE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="expertises" className="max-w-7xl mx-auto py-24 px-6">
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

        <div className="grid lg:grid-cols-3 gap-5">
          {[
            { num: "01", title: "Audit Cybersécurité", desc: "Évaluez votre posture de sécurité et identifiez les priorités d'action.", icon: "🎯" },
            { num: "02", title: "Gestion des Vulnérabilités", desc: "Détectez, hiérarchisez et corrigez les failles avant leur exploitation.", icon: "🪲" },
            { num: "03", title: "SOC / SIEM", desc: "Centralisez les signaux et améliorez la détection des incidents.", icon: "🛰️" },
            { num: "04", title: "Microsoft 365", desc: "Protégez la collaboration, les identités et les données de vos équipes.", icon: "📦" },
            { num: "05", title: "Azure & Azure Arc", desc: "Unifiez la gouvernance et la sécurité de vos environnements hybrides.", icon: "☁️" },
            { num: "06", title: "Hyper‑V", desc: "Consolidez et sécurisez vos infrastructures virtualisées.", icon: "🖥️" },
            { num: "07", title: "VMware", desc: "Optimisez la résilience de vos plateformes et charges de travail.", icon: "📚" },
            { num: "08", title: "Sécurité Réseau", desc: "Maîtrisez les flux et renforcez chaque point d'accès à vos systèmes.", icon: "🔗" },
            { num: "09", title: "Sensibilisation Cyber", desc: "Faites de vos collaborateurs votre première ligne de défense.", icon: "🎓" },
          ].map((item) => (
            <article key={item.num} className="expertise-card glass-card">
              <span className="card-number">{item.num}</span>
              <div className="expertise-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SECURITY */}
      <section className="bg-[#0b1429] py-24 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="glass-card rounded-2xl overflow-hidden border border-slate-700/50 bg-[#0a1120]">
            <div className="flex justify-between items-center px-8 py-5 border-b border-slate-800/80">
              <h3 className="text-white text-sm font-bold tracking-wider">
                HCD / <span className="text-[#5ce7f4]">SECURITY</span> OVERVIEW
              </h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></div>
                <span className="text-[#10b981] text-xs font-bold tracking-wider">LIVE STATUS</span>
              </div>
            </div>

            <div className="relative h-[320px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
              
              <div className="absolute w-[280px] h-[280px] rounded-full border border-cyan-500/10"></div>
              <div className="absolute w-[200px] h-[200px] rounded-full border border-cyan-500/20"></div>
              <div className="absolute w-[120px] h-[120px] rounded-full border border-cyan-500/30"></div>

              <div className="absolute inset-0 flex flex-col justify-around pointer-events-none opacity-40 overflow-hidden">
                <div className="w-[200%] flex animate-binary-scroll whitespace-nowrap text-[#5ce7f4] font-mono text-xs tracking-[0.3em]">
                  <span>01010101 10101010 01100110 10011001 11001100 00110011 01010101 10101010 01100110 10011001</span>
                  <span>01010101 10101010 01100110 10011001 11001100 00110011 01010101 10101010 01100110 10011001</span>
                </div>
                <div className="w-[200%] flex animate-binary-scroll-reverse whitespace-nowrap text-[#5ce7f4] font-mono text-xs tracking-[0.3em]">
                  <span>11001100 00110011 01010101 10101010 01100110 10011001 11001100 00110011 01010101 10101010</span>
                  <span>11001100 00110011 01010101 10101010 01100110 10011001 11001100 00110011 01010101 10101010</span>
                </div>
                <div className="w-[200%] flex animate-binary-scroll whitespace-nowrap text-[#5ce7f4] font-mono text-xs tracking-[0.3em]">
                  <span>10011001 11001100 00110011 01010101 10101010 01100110 10011001 11001100 00110011 01010101</span>
                  <span>10011001 11001100 00110011 01010101 10101010 01100110 10011001 11001100 00110011 01010101</span>
                </div>
              </div>

              <div className="absolute w-full h-[30%] animate-scan-vertical pointer-events-none z-10 bg-gradient-to-b from-transparent via-[#5ce7f4]/20 to-transparent border-b border-[#5ce7f4]/50">
                 <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#5ce7f4] shadow-[0_0_15px_#5ce7f4] blur-[1px]"></div>
              </div>

              <div className="relative z-20 flex flex-col items-center justify-center animate-logo-pulse">
                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" className="w-32 h-32 md:w-40 md:h-40">
                  <path d="M32 3 55 12v18c0 15-9 25-23 31C18 55 9 45 9 30V12Z" fill="#0c2038" stroke="#5ce7f4" strokeWidth="2" />
                  <path d="M32 8 50 15v15c0 11-7 20-18 25-11-5-18-14-18-25V15Z" fill="none" stroke="#588aff" strokeWidth="1" opacity="0.75" />
                  <path d="M15 23h-4m4 18h-3m36-18h4m-4 18h3" stroke="#5ce7f4" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="10" cy="23" r="2.5" fill="#5ce7f4" />
                  <circle cx="54" cy="41" r="2.5" fill="#5ce7f4" />
                  <text x="32" y="34" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="800" letterSpacing="0.5">HCD</text>
                  <path d="M24 41h16" stroke="#5ce7f4" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="text-[#5ce7f4] font-bold text-[9px] tracking-[0.3em] mt-2 opacity-80 text-center uppercase">
                  Horizon Cyber Defense
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 border-t border-slate-800/80 px-8 py-6">
              <div>
                <p className="text-slate-400 text-xs tracking-wider mb-1 uppercase">Visibilité</p>
                <p className="text-white text-xl font-bold">360°</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs tracking-wider mb-1 uppercase">Surveillance</p>
                <p className="text-white text-xl font-bold">24/7</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs tracking-wider mb-1 uppercase">Approche</p>
                <p className="text-white text-xl font-bold">PROACTIVE</p>
              </div>
            </div>
          </div>

          <div>
            <div className="text-[#5ce7f4] uppercase tracking-[4px] text-sm font-bold mb-6">
              02 / POURQUOI NOUS CHOISIR
            </div>
            <h2 className="text-5xl md:text-[56px] font-bold leading-[1.1] mb-8">
              Votre sécurité,<br />
              <span className="bg-gradient-to-r from-[#5ce7f4] via-[#588aff] to-[#8b5cf6] bg-clip-text text-transparent">
                notre priorité.
              </span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Une approche humaine et technique pour transformer la complexité cyber en décisions claires.
            </p>

            <div className="space-y-8">
              {[
                { title: "Expertise Cloud", desc: "Une maîtrise des environnements hybrides et des technologies Microsoft.", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /> },
                { title: "Surveillance Continue", desc: "Une vigilance permanente pour mieux détecter et réagir.", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /> },
                { title: "Protection des Données", desc: "Des mesures adaptées pour préserver vos informations essentielles.", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /> },
                { title: "Accompagnement PME et Collectivités", desc: "Des solutions pragmatiques ajustées à vos enjeux et à vos ressources.", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /> },
              ].map((feature, index) => (
                <div key={index} className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-lg bg-[#14233c] border border-slate-700/50 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#5ce7f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {feature.icon}
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white text-lg font-bold mb-1">{feature.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.map((projet) => (
            <div
              key={projet.id}
              className="group glass-card p-8 rounded-2xl flex flex-col justify-between cursor-pointer border border-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/10 blur-[50px] group-hover:bg-cyan-400/20 transition-all rounded-full pointer-events-none"></div>
              <div className="text-slate-500 font-mono text-sm tracking-wider mb-10">
                PROJET / {projet.id}
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#14233c] border border-slate-700/50 flex items-center justify-center mb-6">
                {projet.icon}
              </div>
              <div className="mb-4 relative z-10">
                <h3 className="text-2xl font-bold mb-2 text-white">{projet.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{projet.desc}</p>
              </div>
              <div className="absolute bottom-8 right-8 text-[#5ce7f4] opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HCD AI - MASCOTTE : BOULE DE FEU BLEUE AVEC INTERACTION */}
      <section id="nexa-ai" className="bg-[#0b1429] py-24 border-t border-slate-800/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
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

          <div 
            ref={containerRef}
            className="flex justify-center items-center relative h-[500px] w-full"
          >
            <div className="absolute w-[450px] h-[450px] bg-[#5ce7f4]/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="absolute w-[350px] h-[350px] rounded-full border border-cyan-500/20 animate-spin-slow"></div>
            <div className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-cyan-500/30 animate-spin-reverse"></div>

            <div className="absolute w-3 h-3 bg-[#5ce7f4] rounded-full shadow-[0_0_15px_#5ce7f4] animate-[orbit-1_10s_linear_infinite]"></div>
            <div className="absolute w-3 h-3 bg-[#10b981] rounded-full shadow-[0_0_15px_#10b981] animate-[orbit-2_12s_linear_infinite_reverse]"></div>

            <div 
              ref={mascotRef}
              className="relative z-10 transition-transform duration-200 ease-out"
            >
              <div className="fire-ball">
                <div className="fire-core"></div>
                <div className="fire-glow"></div>
              </div>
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
            <input type="text" placeholder="Nom" className="w-full p-4 rounded-xl bg-slate-900 mb-4 outline-none border border-slate-800 focus:border-cyan-500 transition" />
            <input type="email" placeholder="Email" className="w-full p-4 rounded-xl bg-slate-900 mb-4 outline-none border border-slate-800 focus:border-cyan-500 transition" />
            <textarea rows={5} placeholder="Message" className="w-full p-4 rounded-xl bg-slate-900 mb-4 outline-none border border-slate-800 focus:border-cyan-500 transition" />
            <button className="cyber-button w-full bg-cyan-500 text-black py-4 rounded-xl font-bold">Demander un audit</button>
          </form>
        </div>
      </section>

      <footer className="py-10 border-t border-slate-800 text-center text-slate-400">
        © 2026 Horizon Cyber Defense
      </footer>
    </main>
  );
}
export default function ShieldRadar() {
  return (
    <div className="relative w-full max-w-[700px] aspect-square flex items-center justify-center overflow-hidden bg-[#070c1b]">
      
      {/* --- 1. GRILLE DE FOND --- */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(92,231,244,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(92,231,244,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* --- 2. CERCLES TOURNANTS (Fond) --- */}
      {/* Grand cercle pointillé extérieur */}
      <div className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-cyan-500/20 animate-[spin_60s_linear_infinite]"></div>
      
      {/* Cercle intermédiaire */}
      <div className="absolute w-[70%] h-[70%] rounded-full border border-cyan-500/10 animate-[spin_40s_linear_infinite_reverse]"></div>

      {/* --- 3. LE RADAR (Cône de balayage) --- */}
      <div className="absolute w-[85%] h-[85%] rounded-full overflow-hidden animate-[spin_8s_linear_infinite] pointer-events-none">
        <div className="absolute top-0 left-1/2 w-1/2 h-1/2 origin-bottom-left bg-gradient-to-tr from-transparent via-cyan-500/10 to-cyan-400/30 clip-path-radar"></div>
      </div>

      {/* --- 4. LE CŒUR (Carré en verre) --- */}
      <div className="relative z-20 w-[320px] h-[320px] rounded-[40px] bg-[#0a1120]/80 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_50px_rgba(92,231,244,0.15)] flex items-center justify-center animate-pulse-slow">
        
        {/* Bordures internes décoratives */}
        <div className="absolute inset-2 rounded-[35px] border border-cyan-500/20 pointer-events-none"></div>
        <div className="absolute inset-4 rounded-[30px] border border-cyan-500/10 pointer-events-none"></div>

        {/* --- 5. LE LOGO BOUCLIER --- */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Halo derrière le logo */}
          <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full"></div>
          
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full drop-shadow-[0_0_15px_rgba(92,231,244,0.8)] z-10"
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Forme extérieure du bouclier */}
            <path 
              d="M50 5 L85 20 V50 C85 75 70 90 50 95 C30 90 15 75 15 50 V20 Z" 
              stroke="#5ce7f4" 
              strokeWidth="3" 
              fill="#0c2038"
            />
            {/* Forme intérieure */}
            <path 
              d="M50 15 L75 25 V50 C75 68 65 80 50 85 C35 80 25 68 25 50 V25 Z" 
              stroke="#5ce7f4" 
              strokeWidth="1.5" 
              opacity="0.6"
            />
            
            {/* Puces latérales (gauche) */}
            <circle cx="15" cy="40" r="3" fill="#5ce7f4" />
            <path d="M15 40 L25 40" stroke="#5ce7f4" strokeWidth="1" />
            
            {/* Puces latérales (droite) */}
            <circle cx="85" cy="40" r="3" fill="#5ce7f4" />
            <path d="M75 40 L85 40" stroke="#5ce7f4" strokeWidth="1" />
            
            {/* Puces latérales (bas) */}
            <circle cx="85" cy="65" r="3" fill="#5ce7f4" />
            <path d="M85 65 L75 65" stroke="#5ce7f4" strokeWidth="1" />

            {/* Texte HCD */}
            <text 
              x="50" 
              y="55" 
              textAnchor="middle" 
              fill="white" 
              fontSize="24" 
              fontWeight="900" 
              letterSpacing="1"
            >
              HCD
            </text>
            
            {/* Ligne décorative sous HCD */}
            <path d="M35 65 H65" stroke="#5ce7f4" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* Texte sous le logo */}
        <div className="absolute bottom-6 text-[#5ce7f4] text-[10px] font-bold tracking-[0.4em] uppercase opacity-80">
          Horizon Cyber Defense
        </div>
      </div>

      {/* --- 6. BADGES FLOTTANTS --- */}
      
      {/* Badge 1 : Threat Detection */}
      <div className="absolute top-[15%] right-[10%] z-30 animate-float-delayed bg-[#0a1120]/80 border border-slate-700/80 rounded-lg px-4 py-2 flex items-center gap-3 backdrop-blur-sm shadow-lg">
        <div className="w-2 h-2 rounded-full bg-[#5ce7f4] animate-pulse"></div>
        <span className="text-[#5ce7f4] text-xs font-bold tracking-wider">THREAT DETECTION ACTIVE</span>
      </div>

      {/* Badge 2 : Systems Protected */}
      <div className="absolute bottom-[20%] left-[8%] z-30 animate-float bg-[#0a1120]/80 border border-slate-700/80 rounded-lg px-4 py-2 flex items-center gap-3 backdrop-blur-sm shadow-lg">
        <span className="text-[#5ce7f4] text-sm font-bold">✓</span>
        <span className="text-slate-300 text-xs font-bold tracking-wider">SYSTEMS PROTECTED</span>
      </div>

      {/* --- 7. POINTS LUMINEUX EN ORBITE --- */}
      <div className="absolute w-2.5 h-2.5 bg-[#5ce7f4] rounded-full shadow-[0_0_10px_#5ce7f4] animate-[orbit-1_12s_linear_infinite]"></div>
      <div className="absolute w-2 h-2 bg-[#5ce7f4] rounded-full shadow-[0_0_8px_#5ce7f4] animate-[orbit-2_18s_linear_infinite_reverse]"></div>
      <div className="absolute w-1.5 h-1.5 bg-[#5ce7f4] rounded-full shadow-[0_0_6px_#5ce7f4] animate-[orbit-3_25s_linear_infinite]"></div>

    </div>
  );
}
