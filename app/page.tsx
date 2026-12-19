"use client";

import { useEffect, useState, type FormEvent } from "react";

const serviceData = [
  ["01", "Audit Cybersécurité", "Évaluez votre posture de sécurité et identifiez les priorités d'action.", "◎"],
  ["02", "Gestion des Vulnérabilités", "Détectez, hiérarchisez et corrigez les failles avant leur exploitation.", "◇"],
  ["03", "SOC / SIEM", "Centralisez les signaux et améliorez la détection des incidents.", "◉"],
  ["04", "Microsoft 365", "Protégez la collaboration, les identités et les données de vos équipes.", "▦"],
  ["05", "Azure & Azure Arc", "Unifiez la gouvernance et la sécurité de vos environnements hybrides.", "☁"],
  ["06", "Hyper-V", "Consolidez et sécurisez vos infrastructures virtualisées.", "▤"],
  ["07", "VMware", "Optimisez la résilience de vos plateformes et charges de travail.", "▱"],
  ["08", "Sécurité Réseau", "Maîtrisez les flux et renforcez chaque point d'accès à vos systèmes.", "⌘"],
  ["09", "Sensibilisation Cyber", "Faites de vos collaborateurs votre première ligne de défense.", "✧"],
] as const;
const projects = [
  ["01", "Azure Arc", "Gouvernance et visibilité des ressources hybrides.", "☁"],
  ["02", "Hyper-V", "Architecture et sécurisation de la virtualisation.", "▤"],
  ["03", "VMware", "Résilience des infrastructures virtualisées.", "▱"],
  ["04", "Wireshark", "Analyse des flux réseau et investigation technique.", "⌘"],
  ["05", "SOC Lab", "Expérimentation et amélioration de la détection.", "〰"],
  ["06", "Microsoft Sentinel", "Corrélation des événements et réponse aux menaces.", "◇"],
] as const;
const responses = [
  { terms: ["audit", "diagnostic"], reply: "Nous pouvons échanger sur vos besoins d'audit de cybersécurité. Décrivez votre environnement via le formulaire de contact." },
  { terms: ["cloud", "azure", "microsoft"], reply: "HCD présente des compétences en Microsoft 365, Azure, Azure Arc et sécurité des environnements hybrides." },
  { terms: ["soc", "siem", "incident"], reply: "La centralisation des journaux, la détection et l'analyse d'incidents figurent parmi nos spécialités." },
  { terms: ["réseau", "reseau", "wireshark"], reply: "Nous abordons l'analyse des flux et la sécurité des réseaux." },
];

function Shield({ small = false }: { small?: boolean }) {
  return <svg className={small ? "nav-shield" : "hcd-logo-svg"} viewBox="0 0 64 64" role="img" aria-label="Logo HCD">
    <path d="M32 3 55 12v18c0 15-9 25-23 31C18 55 9 45 9 30V12Z" fill="#0c2038" stroke="#73e8f2" strokeWidth="2" />
    <path d="M32 8 50 15v15c0 11-7 20-18 25-11-5-18-14-18-25V15Z" fill="none" stroke="#618fff" strokeWidth="1" opacity=".75" />
    <circle cx="8" cy="23" r="2" fill="#5ce7f4" /><circle cx="56" cy="41" r="2" fill="#5ce7f4" />
    <text x="32" y="36" textAnchor="middle" fontSize="17" fontWeight="800" fill="#e5fbff">HCD</text>
    <path d="M24 42h16" stroke="#5ce7f4" strokeWidth="1.7" />
  </svg>;
}

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [language, setLanguage] = useState<"FR" | "EN">("FR");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mascotSrc, setMascotSrc] = useState("/mascotte-hcd-ai.png");
  const [mascotMissing, setMascotMissing] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Bonjour ! Je suis HCD AI, votre assistante de démonstration. Que souhaitez-vous découvrir ?" },
  ]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hcd-theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch { /* préférences facultatives */ }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("hcd-theme", next); } catch { /* stockage indisponible */ }
  }
  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim().slice(0, 500);
    if (!text) return;
    const matched = responses.find(r => r.terms.some(k => text.toLowerCase().includes(k)));
    setMessages(m => [...m.slice(-18), { role: "user", text }, { role: "bot", text: matched?.reply || "Je peux vous présenter l'audit, le cloud, le SOC/SIEM et la sécurité réseau. Pour un projet personnalisé, utilisez le formulaire de contact." }]);
    setQuestion("");
  }

  return <main className="hcd-futuristic-bg hcd-site relative min-h-screen overflow-hidden" data-theme={theme}>
    {/* Barre de navigation */}
    <header className="hcd-navbar">
      <div className="hcd-nav-container">
        <a className="hcd-nav-brand" href="#accueil" onClick={() => setMenuOpen(false)}><Shield small /><span>HORIZON <strong>CYBER DEFENSE</strong></span></a>
        <button type="button" className="hcd-menu-toggle" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(m => !m)}>{menuOpen ? "✕" : "☰"}</button>
        <nav aria-label="Navigation principale" className={`hcd-nav-links ${menuOpen ? "hcd-nav-open" : ""}`}>
          <a href="#expertises" onClick={() => setMenuOpen(false)}>{language === "FR" ? "Expertises" : "Expertise"}</a>
          <a href="#pourquoi-nous" onClick={() => setMenuOpen(false)}>{language === "FR" ? "Pourquoi nous" : "Why us"}</a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="#contact" className="hcd-nav-audit" onClick={() => setMenuOpen(false)}>{language === "FR" ? "Audit Gratuit" : "Free Audit"} ↗</a>
          <button type="button" className="hcd-theme-button" onClick={toggleTheme} aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"}> {theme === "dark" ? "☼ Mode clair" : "☾ Mode sombre"}</button>
          <div className="hcd-language-switch" aria-label="Langue de la navigation"><button type="button" className={language === "FR" ? "active" : ""} onClick={() => setLanguage("FR")} aria-pressed={language === "FR"}>FR</button><span>/</span><button type="button" className={language === "EN" ? "active" : ""} onClick={() => setLanguage("EN")} aria-pressed={language === "EN"}>EN</button></div>
        </nav>
      </div>
    </header>

    <div className="hcd-cyber-background" aria-hidden="true"><div className="hcd-grid" /><div className="hcd-glow hcd-glow-1" /><div className="hcd-glow hcd-glow-2" /><div className="hcd-glow hcd-glow-3" /><div className="hcd-beam hcd-beam-1" /><div className="hcd-beam hcd-beam-2" /><div className="hcd-particles" /><div className="hcd-scanline" /><div className="hcd-neural-network"><div className="neural-layer neural-layer-1" /><div className="neural-layer neural-layer-2" /><div className="neural-layer neural-layer-3" /><div className="neural-energy" /></div></div>

    <section id="accueil" className="min-h-screen flex items-center relative z-10"><div className="max-w-7xl mx-auto w-full px-6 py-24 grid lg:grid-cols-2 gap-12 items-center"><div><p className="section-kicker">Votre partenaire en cybersécurité</p><h1 id="hero-title" className="text-5xl md:text-7xl lg:text-8xl font-bold mt-6">Horizon<br />Cyber Defense</h1><p className="text-xl mt-6 text-slate-300">Sécurisez votre activité.<br />Anticipez les cybermenaces.</p><p className="text-slate-400 mt-6 max-w-xl">De l’audit à la surveillance continue, nous protégeons vos infrastructures et accompagnons votre transformation numérique.</p><div className="flex gap-4 mt-10 flex-wrap"><a href="#contact" className="cyber-button bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold">Audit Gratuit</a><a href="#expertises" className="cyber-button border border-cyan-500 px-6 py-3 rounded-lg">Nos Services</a></div></div><div className="flex items-center justify-center"><div className="relative float-animation hero-radar"><div className="radar-ring" /><div className="radar-sweep" /><div className="absolute inset-0 flex flex-col items-center justify-center"><Shield /><span className="logo-caption">HORIZON CYBER DEFENSE</span></div></div></div></div></section>

    <section id="expertises" className="max-w-7xl mx-auto py-24 px-6 relative z-10"><p className="section-kicker">01 / NOS EXPERTISES</p><h2 className="text-5xl md:text-6xl font-bold mb-8">Une défense à <span className="gradient-text">360°</span>.</h2><p className="text-slate-400 text-lg max-w-3xl mb-14">Des compétences complémentaires pour identifier les risques, renforcer votre environnement et garder une longueur d'avance.</p><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{serviceData.map(([num, title, desc, icon]) => <article className="expertise-card" key={num}><span className="card-number">{num}</span><div className="expertise-icon" aria-hidden="true">{icon}</div><h3>{title}</h3><p>{desc}</p></article>)}</div></section>

    <section id="pourquoi-nous" className="py-24 border-t border-slate-800/50 relative z-10"><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center"><div className="glass-card rounded-2xl overflow-hidden bg-[#0a1120]"><div className="flex justify-between items-center gap-2 px-6 py-5 border-b border-slate-800/80"><h3 className="font-bold tracking-wider">HCD / <span className="text-cyan-400">SECURITY</span> OVERVIEW</h3><span className="text-emerald-400 text-xs font-bold">● DÉMO</span></div><div className="relative h-[320px] flex items-center justify-center overflow-hidden"><div className="absolute inset-0 bg-grid-pattern" /><div className="security-ring security-ring-1" /><div className="security-ring security-ring-2" /><div className="security-ring security-ring-3" /><div className="absolute inset-0 flex flex-col justify-around opacity-40 pointer-events-none overflow-hidden">{[1,2,3].map(n => <div key={n} className={n === 2 ? "binary-row animate-binary-scroll-reverse" : "binary-row animate-binary-scroll"}>01010101 10101010 01100110 10011001 11001100 00110011 01010101 10101010 01100110</div>)}</div><div className="absolute w-full h-[30%] animate-scan-vertical bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent border-b border-cyan-400/50" /><div className="relative z-20 animate-logo-pulse"><Shield /></div></div><div className="grid grid-cols-3 px-6 py-6 border-t border-slate-800/80"><div><p className="text-slate-400 text-xs">VISIBILITÉ</p><strong>360°</strong></div><div><p className="text-slate-400 text-xs">SURVEILLANCE</p><strong>SOC</strong></div><div><p className="text-slate-400 text-xs">APPROCHE</p><strong>PROACTIVE</strong></div></div></div><div><p className="section-kicker">02 / POURQUOI NOUS CHOISIR</p><h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">Votre sécurité,<br /><span className="gradient-text">notre priorité.</span></h2><p className="text-slate-400 text-lg mb-10">Une approche humaine et technique pour transformer la complexité cyber en décisions claires.</p><div className="space-y-8">{[["Expertise Cloud", "Une maîtrise des environnements hybrides et des technologies Microsoft."],["Surveillance Continue", "Une vigilance permanente pour mieux détecter et réagir."],["Protection des Données", "Des mesures adaptées pour préserver vos informations essentielles."],["Accompagnement PME et Collectivités", "Des solutions pragmatiques ajustées à vos enjeux et à vos ressources."]].map(([title, desc]) => <div className="flex gap-5 items-start" key={title}><div className="feature-badge">✧</div><div><h4 className="text-lg font-bold mb-1">{title}</h4><p className="text-slate-400 text-sm leading-relaxed">{desc}</p></div></div>)}</div></div></div></section>

    <section id="portfolio" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50 relative z-10"><p className="section-kicker">03 / PORTFOLIO</p><h2 className="text-5xl md:text-6xl font-bold mb-6">Nos domaines d'<span className="gradient-text">intervention.</span></h2><p className="text-slate-400 text-lg max-w-2xl mb-14">Un aperçu des technologies et environnements au cœur de nos missions.</p><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{projects.map(([id,title,desc,icon]) => <article key={id} className="glass-card rounded-2xl p-8 min-h-[235px]"><p className="text-slate-400 font-mono text-xs mb-8">DOMAINE / {id}</p><div className="feature-badge mb-6">{icon}</div><h3 className="text-2xl font-bold mb-2">{title}</h3><p className="text-slate-400 text-sm">{desc}</p></article>)}</div></section>

    <section id="nexa-ai" className="py-24 border-t border-slate-800/50 relative z-10 overflow-hidden"><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center"><div><p className="section-kicker">✦ VOTRE ALLIÉE CYBER INTELLIGENTE</p><h2 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-8">Rencontrez<br /><span className="gradient-text">HCD AI</span></h2><p className="text-slate-300 text-lg mb-10 max-w-lg leading-relaxed">La nouvelle mascotte de Horizon Cyber Defense. Une présence futuriste à vos côtés pour comprendre les menaces, éclairer vos décisions et garder une longueur d'avance.</p><div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">{[["Protection", "Une défense pensée pour vos enjeux.", "◇"],["Analyse IA", "Des signaux transformés en clarté.", "▤"],["Réactivité", "La bonne action au bon moment.", "ϟ"]].map(([title,desc,icon]) => <div className="glass-card p-5 rounded-xl" key={title}><div className="text-cyan-400 text-3xl mb-4">{icon}</div><h4 className="font-bold mb-2">{title}</h4><p className="text-slate-400 text-xs leading-relaxed">{desc}</p></div>)}</div><div className="flex gap-4 flex-wrap"><button type="button" onClick={() => setChatOpen(true)} className="cyber-button bg-gradient-to-r from-[#5ce7f4] to-[#588aff] text-[#070c1b] px-6 py-3 rounded-lg font-bold">Discuter avec HCD 💬</button><a href="#contact" className="cyber-button border border-slate-600 px-6 py-3 rounded-lg">Découvrir HCD →</a></div></div><div className="hcd-ai-stage"><div className="ai-stage-halo" /><div className="ai-orbit ai-orbit-1" /><div className="ai-orbit ai-orbit-2" /><div className="ai-orbit ai-orbit-3" /><div className="ai-platform" /><button type="button" className="ai-avatar-button" onClick={() => setChatOpen(true)} aria-label="Discuter avec la mascotte HCD AI">{!mascotMissing ? <img src={mascotSrc} width={540} height={540} alt="Mascotte HCD AI" className="ai-mascot-image" onError={() => { if (mascotSrc === "/mascotte-hcd-ai.png") setMascotSrc("/mascotte-hcd.png"); else setMascotMissing(true); }} /> : <span className="mascot-fallback">HCD AI</span>}<span className="ai-chat-bubble" aria-hidden="true">•••</span></button></div></div></section>

    <section id="contact" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50 relative z-10"><h2 className="text-4xl md:text-5xl font-bold mb-12">Parlons de votre sécurité</h2><div className="grid lg:grid-cols-2 gap-12"><p className="text-slate-300">Décrivez-nous vos besoins et nous reviendrons vers vous.</p><form className="glass-card rounded-3xl p-8" onSubmit={e => { e.preventDefault(); alert("Formulaire de démonstration : aucun message n'a été envoyé. Un service d'envoi sécurisé reste à connecter."); }}><label htmlFor="hcd-name" className="sr-only">Nom</label><input required id="hcd-name" name="name" placeholder="Nom" className="hcd-input" /><label htmlFor="hcd-email" className="sr-only">E-mail</label><input required id="hcd-email" name="email" type="email" placeholder="Email" className="hcd-input" /><label htmlFor="hcd-message" className="sr-only">Message</label><textarea required id="hcd-message" name="message" rows={5} placeholder="Message" className="hcd-input" /><button className="cyber-button w-full bg-cyan-500 text-black py-4 rounded-xl font-bold" type="submit">Demander un audit</button></form></div></section>
    <footer className="py-10 border-t border-slate-800 text-center text-slate-400 relative z-10">© 2026 Horizon Cyber Defense</footer>
    {chatOpen && <div className="hcd-chat-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setChatOpen(false); }}><section className="hcd-chat-window" role="dialog" aria-modal="true" aria-label="Discussion HCD AI"><header className="hcd-chat-header"><div><strong>HCD AI</strong><p>Assistant de démonstration</p></div><button type="button" onClick={() => setChatOpen(false)} aria-label="Fermer la discussion">✕</button></header><div className="hcd-chat-messages" aria-live="polite">{messages.map((m,i) => <p key={i} className={m.role === "user" ? "chat-message chat-user" : "chat-message chat-bot"}>{m.text}</p>)}</div><form className="hcd-chat-form" onSubmit={sendMessage}><label htmlFor="hcd-question" className="sr-only">Votre question</label><input id="hcd-question" value={question} maxLength={500} onChange={e => setQuestion(e.target.value)} placeholder="Votre question…" /><button type="submit">Envoyer</button></form><p className="hcd-chat-disclaimer">Démo locale : réponses prédéfinies, sans connexion à une IA.</p></section></div>}
  </main>;
}
