"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

type Lang = "FR" | "EN";
type ChatMessage = { role: "user" | "bot"; text: string; local?: boolean };
type QuotaReply = { remaining?: number; limit?: number; reset?: number; retryAfter?: number; reply?: string; error?: string };
const MAX_QUESTIONS = 10;

const FR = {
  nav: { exp: "Expertises", why: "Pourquoi nous", portfolio: "Portfolio", contact: "Contact", audit: "Diagnostic", toLight: "☼ Mode clair", toDark: "☾ Mode sombre", toLightLabel: "Activer le mode clair", toDarkLabel: "Activer le mode sombre", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu", navLabel: "Navigation principale", langLabel: "Langue de la navigation" },
  hero: { kicker: "Votre partenaire en cybersécurité", l1: "Sécurisez votre activité.", l2: "Anticipez les cybermenaces.", text: "De l’audit à la surveillance continue, nous protégeons vos infrastructures et accompagnons votre transformation numérique.", cta1: "Diagnostic", cta2: "Nos Services" },
  exp: { band: ["🛡️ Votre sécurité, |notre priorité.", "Anticipez les menaces, |protégez votre avenir.", "Des infrastructures sécurisées, |une activité protégée.", "Du réseau au cloud, |maîtrisez votre sécurité.", "La cybersécurité au service |de votre croissance.", "Protégez vos données, |préservez votre activité.", "Identifiez les risques, |gardez une longueur d'avance.", "Votre entreprise mérite |une protection adaptée."], bandLabel: "Nos engagements en cybersécurité" },
  services: [
    { n: "01", title: "Protection & Sécurisation", lead: "Protégez votre entreprise et assurez la continuité de votre activité.", points: ["Sécurisez vos réseaux, serveurs et environnements cloud.", "Renforcez la protection de vos accès et données sensibles.", "Déployez des solutions de sécurité adaptées à vos besoins.", "Gardez le contrôle de votre infrastructure informatique."], icon: "◎" },
    { n: "02", title: "Gestion des Vulnérabilités", lead: "Gardez une longueur d’avance sur les cybermenaces.", points: ["Détectez les failles avant qu’elles ne mettent votre activité en danger.", "Protégez vos serveurs, réseaux et applications critiques.", "Bénéficiez de recommandations ciblées et de corrections adaptées.", "Réduisez vos risques et sécurisez l’avenir de votre entreprise."], icon: "◇" },
    { n: "03", title: "SOC / SIEM : Surveillance & Détection", lead: "Gardez un œil sur votre sécurité, concentrez-vous sur votre activité.", points: ["Anticipez les menaces grâce à une surveillance intelligente.", "Détectez les comportements suspects avant qu’ils ne s’aggravent.", "Réagissez plus efficacement aux alertes de sécurité.", "Protégez vos données et assurez la continuité de votre entreprise."], icon: "◉" },
    { n: "04", title: "Sécurité & Collaboration", lead: "Collaborez en toute confiance, sans compromettre votre sécurité.", points: ["Protégez vos emails, vos fichiers et vos outils collaboratifs.", "Sécurisez les comptes de vos équipes contre les accès non autorisés.", "Réduisez les risques de phishing et de fuite de données.", "Profitez pleinement des OS avec une sécurité renforcée."], icon: "▦" },
    { n: "05", title: "Cloud & Sécurité Hybride", lead: "Gardez le contrôle de votre infrastructure, où qu’elle se trouve.", points: ["Connectez vos environnements cloud et vos serveurs locaux.", "Simplifiez la gestion de vos ressources.", "Renforcez la sécurité et la visibilité de vos systèmes.", "Développez votre activité avec une infrastructure hybride maîtrisée."], icon: "☁" },
    { n: "06", title: "Virtualisation & Sécurité", lead: "Plus de performance, moins de complexité pour votre entreprise.", points: ["Optimisez vos ressources informatiques grâce à Hyper-V.", "Réduisez vos coûts d’infrastructure et simplifiez leur gestion.", "Sécurisez vos machines virtuelles et vos données essentielles.", "Gagnez en flexibilité et assurez la continuité de votre activité."], icon: "▤" },
    { n: "07", title: "Virtualisation & Performance", lead: "Plus de flexibilité, de performance et de sécurité pour votre entreprise.", points: ["Optimisez vos ressources informatiques grâce à VMware.", "Améliorez la disponibilité de vos applications essentielles.", "Sécurisez vos machines virtuelles et protégez vos données.", "Assurez la continuité de votre activité avec une infrastructure maîtrisée."], icon: "▱" },
    { n: "08", title: "Protection & Performance", lead: "Un réseau sécurisé, c’est une entreprise mieux protégée.", points: ["Protégez vos connexions et vos données contre les cybermenaces.", "Sécurisez les accès à distance et les échanges professionnels.", "Réduisez les risques d’intrusion et les interruptions d’activité.", "Travaillez sereinement grâce à une infrastructure réseau maîtrisée."], icon: "⌘" },
    { n: "09", title: "Formation & Prévention", lead: "Des collaborateurs sensibilisés, une entreprise mieux protégée.", points: ["Transformez vos équipes en véritables acteurs de votre sécurité.", "Apprenez à reconnaître les emails frauduleux et les cybermenaces.", "Adoptez les bons réflexes pour éviter les erreurs humaines.", "Protégez votre activité grâce à une prévention simple et efficace."], icon: "✧" },
  ],
  why: { kicker: "02 / POURQUOI NOUS CHOISIR", h2a: "Votre sécurité,", h2b: "notre priorité.", intro: "Une approche humaine et technique pour transformer la complexité cyber en décisions claires.", s1: "VISIBILITÉ", s2: "SURVEILLANCE", s3: "APPROCHE", s3v: "PROACTIVE",
    features: [
      { title: "Cloud, Kubernetes & Virtualisation", desc: "Des compétences en cloud hybride, conteneurisation, Kubernetes et virtualisation pour concevoir, administrer et sécuriser des infrastructures modernes." },
      { title: "Détection & Réponse aux Incidents", desc: "Une expertise en SOC, SIEM et analyse réseau pour identifier les anomalies, détecter les intrusions et améliorer la réponse aux incidents." },
      { title: "Protection & Récupération des Données", desc: "Des compétences en sauvegarde, récupération de fichiers, restauration de systèmes et sécurisation des supports de stockage." },
      { title: "Expertise & Solutions Informatiques", desc: "Un accompagnement personnalisé en systèmes, réseaux, cloud et cybersécurité pour répondre aux défis techniques et sécuritaires des organisations." },
    ] },
  portfolio: { kicker: "04 / PORTFOLIO", h2a: "Nos domaines d'", h2b: "intervention.", intro: "Un aperçu des technologies et environnements au cœur de nos missions.", domain: "DOMAINE / ",
    items: [
      { id: "01", title: "Kubernetes & Cloud", sub: "Conteneurisation et orchestration", points: ["Déploiement et administration de conteneurs Docker.", "Orchestration des applications avec Kubernetes.", "Gestion et sécurisation des infrastructures cloud."], icon: "☁" },
      { id: "02", title: "Virtualisation & Infrastructure", sub: "VMware | Hyper-V | Proxmox", points: ["Création et administration de machines virtuelles.", "Déploiement de serveurs Windows et Linux.", "Optimisation, sauvegarde et sécurisation des environnements virtualisés."], icon: "▤" },
      { id: "03", title: "Pentest & Ethical Hacking", sub: "Tests d'intrusion et analyse des vulnérabilités", points: ["Réalisation d'audits de sécurité et de tests d'intrusion autorisés.", "Identification des vulnérabilités des systèmes et réseaux.", "Analyse des risques et recommandations de remédiation."], icon: "◇" },
      { id: "04", title: "Sécurité Mobile & Investigation", sub: "Smartphones | Android | iOS", points: ["Analyse de la sécurité des appareils mobiles.", "Diagnostic des téléphones suspects de compromission.", "Recherche d'applications malveillantes et de comportements anormaux."], icon: "▯" },
      { id: "05", title: "Récupération de Données & Forensic", sub: "Analyse numérique et restauration", points: ["Diagnostic des supports de stockage défaillants.", "Récupération de fichiers supprimés ou devenus inaccessibles.", "Analyse des systèmes de fichiers et investigation numérique."], icon: "▥" },
      { id: "06", title: "SOC, SIEM & Cyberdéfense", sub: "Microsoft Sentinel | Wireshark | Analyse réseau", points: ["Surveillance et analyse des événements de sécurité.", "Détection des activités suspectes et des cybermenaces.", "Investigation des incidents et analyse des flux réseau."], icon: "〰" },
    ] },
  method: { kicker: "03 / NOTRE MÉTHODE", h2a: "Trois étapes pour ", h2b: "vous protéger.", intro: "Une démarche simple, concrète et sans jargon : on regarde, on protège, puis on vous rend autonome.", cta: "Demander un diagnostic",
    diagLabels: ["Mots de passe", "Sauvegardes", "Messagerie", "Réseau"], board: "Cybersécurité", boardItems: ["Reconnaître le phishing", "Fiche d'urgence", "Suivi après l'intervention"],
    ticker: ["HORIZON CYBER DEFENSE", "TESTS D'INTRUSION", "HAMEÇONNAGE", "MACHINES VIRTUELLES", "MATÉRIEL", "RÉSEAU", "INGÉNIERIE CYBER"],
    tickerText: ["Horizon Cyber Defense accompagne les PME et les collectivités : audit, protection et formation.", "Tests d'intrusion : trouver vos failles avant les attaquants.", "Sensibilisation au hameçonnage (phishing) et aux arnaques par e-mail.", "Sécurisation des machines virtuelles Hyper-V et VMware.", "Contrôle du matériel : postes, serveurs, pare-feu et objets connectés.", "Réseau segmenté, supervisé et surveillé en continu.", "Ingénierie de la cybersécurité : concevoir des systèmes sûrs dès le départ."],
    steps: [
      { n: "01", sub: "Diagnostic & Audit de Cybersécurité", points: ["Nous évaluons la sécurité de votre infrastructure informatique.", "Nous analysons vos réseaux, systèmes, accès et solutions cloud.", "Nous identifions les vulnérabilités et les risques prioritaires.", "Vous recevez des recommandations concrètes et un plan d’action adapté."] },
      { n: "02", sub: "Protection adaptée aux PME", points: ["Nous renforçons la sécurité de votre infrastructure informatique.", "Protection de vos réseaux, serveurs et environnements cloud.", "Sécurisation des accès, messageries et données sensibles.", "Mise en place de sauvegardes et de mesures de protection adaptées.", "Vérification et tests pour garantir une configuration fiable."] },
      { n: "03", sub: "Autonomie & Accompagnement", points: ["Nous formons vos collaborateurs aux enjeux de la cybersécurité.", "Identification du phishing, des cyberattaques et des comportements à risque.", "Apprentissage des bons réflexes face aux incidents informatiques.", "Mise à disposition de guides pratiques et de procédures d'urgence.", "Accompagnement et suivi pour une sécurité durable."] },
    ] },
  ai: { kicker: "✦ VOTRE ALLIÉE CYBER INTELLIGENTE", h2a: "Rencontrez", text: "La nouvelle mascotte de Horizon Cyber Defense. Une présence futuriste à vos côtés pour comprendre les menaces, éclairer vos décisions et garder une longueur d'avance.", btnChat: "Discuter avec HCD 💬", btnMore: "Découvrir HCD →", frameTitle: "Assistant IA HCD",
    cards: [
      { title: "Protection sur mesure", desc: "Une cybersécurité adaptée à vos besoins pour réduire les risques, renforcer vos défenses et préserver votre activité.", icon: "◇" },
      { title: "Analyse Intelligente", desc: "Des analyses intelligentes pour mieux comprendre les cybermenaces, identifier les comportements suspects et renforcer votre sécurité informatique.", icon: "▤" },
      { title: "Détection & Réponse", desc: "Anticipez les incidents, réagissez efficacement aux cybermenaces et renforcez la résilience de votre infrastructure informatique.", icon: "ϟ" },
    ] },
  contact: { h2: "Parlons de votre sécurité", text: "Décrivez-nous vos besoins et nous reviendrons vers vous.", name: "Nom", email: "Email", message: "Message", emailLabel: "E-mail", submit: "Demander un diagnostic", alert: "Formulaire de démonstration : aucun message n'a été envoyé. Un service d'envoi sécurisé reste à connecter." },
  chat: { dialog: "Discussion HCD AI", subtitle: "Assistant intelligent Horizon Cyber Defense", expand: "Agrandir la fenêtre", reduce: "Réduire la fenêtre", expandT: "Agrandir", reduceT: "Réduire", closeLabel: "Fermer la discussion", closeT: "Fermer", quota: "⚡ Questions IA restantes", unavailable: "Indisponible", exhausted: "Quota épuisé pour le moment. Les réponses prédéfinies restent disponibles.", rolling: "Le quota se renouvelle selon une fenêtre glissante.", analyzing: "✨ HCD AI analyse votre question...", placeholder: "Votre question…", send: "Envoyer", questionLabel: "Votre question", disclaimer: "HCD AI combine réponses prédéfinies et API d'IA externe. Ne communiquez pas de mots de passe ni de données sensibles.", noAnswer: "Aucune réponse reçue.",
    welcome: "Bonjour ! 🛡️ Je suis HCD AI, votre assistant virtuel. Je peux vous renseigner sur la cybersécurité, Microsoft 365, Azure, le SOC/SIEM et les réseaux. Comment puis-je vous aider ?",
    quotaMsg: (m: number) => `🛡️ Votre quota IA est épuisé. Réessayez dans environ ${m} minute(s). Les réponses prédéfinies restent disponibles.`,
    down: "⚠️ HCD AI est momentanément indisponible. Vous pouvez réessayer ou utiliser les questions prédéfinies." },
};
type Dict = typeof FR;

const EN: Dict = {
  nav: { exp: "Expertise", why: "Why us", portfolio: "Portfolio", contact: "Contact", audit: "Diagnosis", toLight: "☼ Light mode", toDark: "☾ Dark mode", toLightLabel: "Switch to light mode", toDarkLabel: "Switch to dark mode", menuOpen: "Open menu", menuClose: "Close menu", navLabel: "Main navigation", langLabel: "Navigation language" },
  hero: { kicker: "Your cybersecurity partner", l1: "Secure your business.", l2: "Anticipate cyber threats.", text: "From auditing to continuous monitoring, we protect your infrastructure and support your digital transformation.", cta1: "Diagnosis", cta2: "Our Services" },
  exp: { band: ["🛡️ Your security, |our priority.", "Anticipate threats, |protect your future.", "Secure infrastructures, |a protected business.", "From network to cloud, |master your security.", "Cybersecurity serving |your growth.", "Protect your data, |preserve your business.", "Identify risks, |stay one step ahead.", "Your business deserves |tailored protection."], bandLabel: "Our cybersecurity commitments" },
  services: [
    { n: "01", title: "Protection & Security Hardening", lead: "Protect your business and ensure the continuity of your operations.", points: ["Secure your networks, servers and cloud environments.", "Strengthen the protection of your access and sensitive data.", "Deploy security solutions tailored to your needs.", "Stay in control of your IT infrastructure."], icon: "◎" },
    { n: "02", title: "Vulnerability Management", lead: "Stay one step ahead of cyber threats.", points: ["Detect flaws before they put your business at risk.", "Protect your servers, networks and critical applications.", "Benefit from targeted recommendations and suitable fixes.", "Reduce your risks and secure your company's future."], icon: "◇" },
    { n: "03", title: "SOC / SIEM: Monitoring & Detection", lead: "Keep an eye on your security and focus on your business.", points: ["Anticipate threats with intelligent monitoring.", "Detect suspicious behavior before it gets worse.", "Respond more effectively to security alerts.", "Protect your data and ensure business continuity."], icon: "◉" },
    { n: "04", title: "Security & Collaboration", lead: "Collaborate with confidence, without compromising your security.", points: ["Protect your emails, files and collaboration tools.", "Secure your teams' accounts against unauthorized access.", "Reduce the risks of phishing and data leaks.", "Make the most of your operating systems with enhanced security."], icon: "▦" },
    { n: "05", title: "Cloud & Hybrid Security", lead: "Stay in control of your infrastructure, wherever it is.", points: ["Connect your cloud environments and on-premises servers.", "Simplify the management of your resources.", "Strengthen the security and visibility of your systems.", "Grow your business with a well-managed hybrid infrastructure."], icon: "☁" },
    { n: "06", title: "Virtualization & Security", lead: "More performance, less complexity for your business.", points: ["Optimize your IT resources with Hyper-V.", "Reduce your infrastructure costs and simplify their management.", "Secure your virtual machines and essential data.", "Gain flexibility and ensure business continuity."], icon: "▤" },
    { n: "07", title: "Virtualization & Performance", lead: "More flexibility, performance and security for your business.", points: ["Optimize your IT resources with VMware.", "Improve the availability of your essential applications.", "Secure your virtual machines and protect your data.", "Ensure business continuity with a well-managed infrastructure."], icon: "▱" },
    { n: "08", title: "Protection & Performance", lead: "A secure network means a better protected business.", points: ["Protect your connections and data against cyber threats.", "Secure remote access and professional exchanges.", "Reduce the risks of intrusion and business interruptions.", "Work with peace of mind on a well-managed network infrastructure."], icon: "⌘" },
    { n: "09", title: "Training & Prevention", lead: "Aware employees, a better protected business.", points: ["Turn your teams into real contributors to your security.", "Learn to recognize fraudulent emails and cyber threats.", "Adopt the right reflexes to avoid human error.", "Protect your business with simple and effective prevention."], icon: "✧" },
  ],
  why: { kicker: "02 / WHY CHOOSE US", h2a: "Your security,", h2b: "our priority.", intro: "A human and technical approach that turns cyber complexity into clear decisions.", s1: "VISIBILITY", s2: "MONITORING", s3: "APPROACH", s3v: "PROACTIVE",
    features: [
      { title: "Cloud, Kubernetes & Virtualization", desc: "Skills in hybrid cloud, containerization, Kubernetes and virtualization to design, manage and secure modern infrastructures." },
      { title: "Incident Detection & Response", desc: "Expertise in SOC, SIEM and network analysis to identify anomalies, detect intrusions and improve incident response." },
      { title: "Data Protection & Recovery", desc: "Skills in backup, file recovery, system restoration and securing storage media." },
      { title: "IT Expertise & Solutions", desc: "Tailored support in systems, networks, cloud and cybersecurity to meet organizations' technical and security challenges." },
    ] },
  portfolio: { kicker: "04 / PORTFOLIO", h2a: "Our areas of ", h2b: "expertise.", intro: "An overview of the technologies and environments at the heart of our missions.", domain: "DOMAIN / ",
    items: [
      { id: "01", title: "Kubernetes & Cloud", sub: "Containerization and orchestration", points: ["Deployment and administration of Docker containers.", "Application orchestration with Kubernetes.", "Management and security of cloud infrastructures."], icon: "☁" },
      { id: "02", title: "Virtualization & Infrastructure", sub: "VMware | Hyper-V | Proxmox", points: ["Creation and administration of virtual machines.", "Deployment of Windows and Linux servers.", "Optimization, backup and security of virtualized environments."], icon: "▤" },
      { id: "03", title: "Pentest & Ethical Hacking", sub: "Penetration testing and vulnerability analysis", points: ["Authorized security audits and penetration tests.", "Identification of system and network vulnerabilities.", "Risk analysis and remediation recommendations."], icon: "◇" },
      { id: "04", title: "Mobile Security & Investigation", sub: "Smartphones | Android | iOS", points: ["Security analysis of mobile devices.", "Diagnosis of phones suspected of being compromised.", "Search for malicious apps and abnormal behavior."], icon: "▯" },
      { id: "05", title: "Data Recovery & Forensics", sub: "Digital analysis and restoration", points: ["Diagnosis of failing storage media.", "Recovery of deleted or inaccessible files.", "File system analysis and digital investigation."], icon: "▥" },
      { id: "06", title: "SOC, SIEM & Cyber Defense", sub: "Microsoft Sentinel | Wireshark | Network analysis", points: ["Monitoring and analysis of security events.", "Detection of suspicious activity and cyber threats.", "Incident investigation and network flow analysis."], icon: "〰" },
    ] },
  method: { kicker: "03 / OUR METHOD", h2a: "Three steps to ", h2b: "protect you.", intro: "A simple, practical approach without jargon: we look, we protect, then we make you independent.", cta: "Request a diagnosis",
    diagLabels: ["Passwords", "Backups", "Email", "Network"], board: "Cybersecurity", boardItems: ["Spot phishing", "Emergency sheet", "Follow-up after the work"],
    ticker: ["HORIZON CYBER DEFENSE", "PENETRATION TESTING", "PHISHING", "VIRTUAL MACHINES", "HARDWARE", "NETWORK", "CYBER ENGINEERING"],
    tickerText: ["Horizon Cyber Defense supports SMEs and local authorities: audit, protection and training.", "Penetration testing: find your weaknesses before attackers do.", "Awareness of phishing and email scams.", "Securing Hyper-V and VMware virtual machines.", "Hardware checks: workstations, servers, firewalls and connected devices.", "Segmented, supervised and continuously monitored networks.", "Cybersecurity engineering: designing secure systems from the start."],
    steps: [
      { n: "01", sub: "Cybersecurity Assessment & Audit", points: ["We assess the security of your IT infrastructure.", "We analyze your networks, systems, access and cloud solutions.", "We identify vulnerabilities and priority risks.", "You receive concrete recommendations and a tailored action plan."] },
      { n: "02", sub: "Protection tailored to SMEs", points: ["We strengthen the security of your IT infrastructure.", "Protection of your networks, servers and cloud environments.", "Securing access, email and sensitive data.", "Setting up backups and suitable protection measures.", "Verification and testing to guarantee a reliable configuration."] },
      { n: "03", sub: "Independence & Support", points: ["We train your employees on cybersecurity challenges.", "Identifying phishing, cyberattacks and risky behavior.", "Learning the right reflexes when facing IT incidents.", "Practical guides and emergency procedures provided.", "Support and follow-up for lasting security."] },
    ] },
  ai: { kicker: "✦ YOUR INTELLIGENT CYBER ALLY", h2a: "Meet", text: "The new mascot of Horizon Cyber Defense. A futuristic presence by your side to understand threats, inform your decisions and stay ahead.", btnChat: "Chat with HCD 💬", btnMore: "Discover HCD →", frameTitle: "HCD AI Assistant",
    cards: [
      { title: "Tailored Protection", desc: "Cybersecurity adapted to your needs to reduce risks, strengthen your defenses and protect your business.", icon: "◇" },
      { title: "Intelligent Analysis", desc: "Intelligent analysis to better understand cyber threats, identify suspicious behavior and strengthen your IT security.", icon: "▤" },
      { title: "Detection & Response", desc: "Anticipate incidents, respond effectively to cyber threats and strengthen the resilience of your IT infrastructure.", icon: "ϟ" },
    ] },
  contact: { h2: "Let's talk about your security", text: "Describe your needs and we will get back to you.", name: "Name", email: "Email", message: "Message", emailLabel: "Email", submit: "Request a diagnosis", alert: "Demo form: no message has been sent. A secure sending service remains to be connected." },
  chat: { dialog: "HCD AI chat", subtitle: "Horizon Cyber Defense intelligent assistant", expand: "Expand window", reduce: "Minimize window", expandT: "Expand", reduceT: "Minimize", closeLabel: "Close chat", closeT: "Close", quota: "⚡ AI questions remaining", unavailable: "Unavailable", exhausted: "Quota exhausted for now. Preset answers remain available.", rolling: "The quota renews on a rolling window.", analyzing: "✨ HCD AI is analyzing your question...", placeholder: "Your question…", send: "Send", questionLabel: "Your question", disclaimer: "HCD AI combines preset answers and an external AI API. Do not share passwords or sensitive data.", noAnswer: "No answer received.",
    welcome: "Hello! 🛡️ I'm HCD AI, your virtual assistant. I can help with cybersecurity, Microsoft 365, Azure, SOC/SIEM and networks. How can I help you?",
    quotaMsg: (m: number) => `🛡️ Your AI quota is used up. Try again in about ${m} minute(s). Preset answers remain available.`,
    down: "⚠️ HCD AI is temporarily unavailable. You can try again or use the preset questions." },
};
const I18N: Record<Lang, Dict> = { FR, EN };

const presets: { terms: string[]; exact?: boolean; reply: Record<Lang, string> }[] = [
  { terms: ["bonjour", "salut", "hello", "hi", "hey"], exact: true, reply: { FR: "Bonjour ! 👋 Bienvenue chez Horizon Cyber Defense. Souhaitez-vous découvrir nos expertises, notre portfolio ou obtenir des informations sur les risques cyber ?", EN: "Hello! 👋 Welcome to Horizon Cyber Defense. Would you like to explore our expertise, our portfolio or get information about cyber risks?" } },
  { terms: ["audit", "diagnostic", "assessment"], reply: { FR: "🛡️ Un audit sert à évaluer la posture de sécurité, identifier les vulnérabilités et prioriser les corrections. Le formulaire de contact du site est encore en démonstration : il ne transmet pas de demande pour le moment.", EN: "🛡️ An audit assesses your security posture, identifies vulnerabilities and prioritizes fixes. The site's contact form is still a demo: it does not send requests for now." } },
  { terms: ["vulnerabilite", "vulnerabilites", "faille", "vulnerability", "vulnerabilities", "flaw"], reply: { FR: "🔍 La gestion des vulnérabilités consiste à identifier, hiérarchiser et suivre les corrections selon leur criticité et l'exposition des systèmes.", EN: "🔍 Vulnerability management means identifying, prioritizing and tracking fixes according to their severity and the exposure of systems." } },
  { terms: ["microsoft 365", "azure", "cloud", "m365"], reply: { FR: "☁️ HCD présente des compétences en Microsoft 365, Azure, Azure Arc et sécurisation des environnements hybrides : gestion des accès, protection des données et gouvernance.", EN: "☁️ HCD presents skills in Microsoft 365, Azure, Azure Arc and securing hybrid environments: access management, data protection and governance." } },
  { terms: ["soc", "siem", "sentinel"], reply: { FR: "◉ Un SOC assure la surveillance des événements de sécurité, tandis qu'un SIEM aide à centraliser et corréler les journaux. Microsoft Sentinel figure parmi les technologies présentées par HCD.", EN: "◉ A SOC monitors security events, while a SIEM helps centralize and correlate logs. Microsoft Sentinel is among the technologies presented by HCD." } },
  { terms: ["incident", "intrusion", "breach"], reply: { FR: "🚨 En cas d'incident, il faut évaluer la situation, limiter les risques, préserver les éléments utiles à l'analyse et suivre un plan de réponse approprié.", EN: "🚨 During an incident, assess the situation, limit the risks, preserve evidence useful for analysis and follow an appropriate response plan." } },
  { terms: ["wireshark", "reseau", "pare-feu", "firewall", "network"], reply: { FR: "🌐 HCD aborde l'analyse des flux, la supervision, le diagnostic et la sécurisation des réseaux. Wireshark permet notamment d'étudier le trafic réseau.", EN: "🌐 HCD covers traffic analysis, monitoring, troubleshooting and network security. Wireshark notably lets you study network traffic." } },
  { terms: ["rgpd", "donnees personnelles", "gdpr", "personal data"], reply: { FR: "⚖️ Le RGPD encadre les traitements de données personnelles. La cybersécurité contribue à leur protection par des mesures adaptées aux risques et une bonne gestion des accès.", EN: "⚖️ The GDPR governs the processing of personal data. Cybersecurity helps protect it through measures suited to the risks and good access management." } },
  { terms: ["hyper-v", "vmware", "virtualisation", "virtualization"], reply: { FR: "🖥️ La virtualisation permet de faire fonctionner plusieurs environnements sur une même infrastructure. HCD présente Hyper-V et VMware avec un intérêt pour la sécurité et la résilience.", EN: "🖥️ Virtualization lets you run several environments on the same infrastructure. HCD presents Hyper-V and VMware with a focus on security and resilience." } },
  { terms: ["pentest", "red team", "blue team", "penetration"], reply: { FR: "🔐 Le pentest évalue la sécurité dans un cadre autorisé. La Red Team simule des scénarios d'attaque, tandis que la Blue Team privilégie la détection et la défense.", EN: "🔐 Penetration testing assesses security within an authorized scope. The Red Team simulates attack scenarios, while the Blue Team focuses on detection and defense." } },
  { terms: ["contact", "devis", "rendez-vous", "quote", "appointment"], reply: { FR: "📩 Le formulaire de contact est actuellement une démonstration et n'envoie pas encore de message. Aucun devis ni rendez-vous n'est enregistré automatiquement.", EN: "📩 The contact form is currently a demo and does not send messages yet. No quote or appointment is recorded automatically." } },
];

function normalizeText(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function presetAnswer(question: string, lang: Lang): string | null {
  const q = normalizeText(question);
  const match = presets.find((item) => item.terms.some((term) => item.exact ? q === normalizeText(term) : q.includes(normalizeText(term))));
  return match?.reply[lang] ?? null;
}
function safeQuota(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.min(MAX_QUESTIONS, Math.floor(value))) : null;
}
function Shield({ small = false }: { small?: boolean }) {
  return <iframe src="/HCD-LOGO.html" title="Logo HCD" aria-label="Logo HCD" loading="lazy" tabIndex={-1} className={small ? "nav-logo-frame" : "hcd-logo-frame"} />;
}

/* ====== Section « Méthode » : illustrations animées ====== */
const METHOD_CSS = `
.mv-step{display:grid;gap:2.5rem;align-items:center;margin-bottom:5rem;opacity:0;transform:translateY(34px);transition:opacity .9s ease,transform .9s ease}
.mv-step.mv-in{opacity:1;transform:none}
@media(min-width:768px){.mv-step{grid-template-columns:1fr 1fr;gap:4rem}.mv-step.mv-flip .mv-media{order:2}}
.mv-media{border-radius:20px;overflow:hidden;border:1px solid rgba(60,200,255,.3);box-shadow:0 18px 60px rgba(0,120,200,.28);transition:transform .5s ease,box-shadow .5s ease;background:#071428}
.mv-media:hover{transform:translateY(-6px) scale(1.015);box-shadow:0 26px 80px rgba(0,170,255,.38)}
.mv-media svg{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none}
.mv-num{font-family:Georgia,'Times New Roman',serif;font-size:3.4rem;line-height:1;color:#19c4f0;margin-bottom:.4rem}
.mv-tag{border-left:3px solid #19c4f0;padding-left:.8rem;color:#7de6ff;font-weight:600;font-size:.92rem;margin-top:1.2rem}
[data-theme="light"] .mv-tag{color:#0a7da0}
.mv-card{margin-top:.2rem;padding:1.1rem 1.3rem;border:1px solid rgba(60,200,255,.28);border-radius:16px;background:linear-gradient(135deg,rgba(10,40,80,.55),rgba(8,24,50,.35));box-shadow:0 10px 30px rgba(0,100,180,.15)}
.mv-card h4{font-size:1.4rem;font-weight:700;color:#7de6ff;margin:0 0 .9rem;line-height:1.25}
[data-theme="light"] .mv-card h4{color:#0a7da0}
.mv-card ul{list-style:none;margin:0;padding:0;display:grid;gap:.5rem}
.mv-card li{position:relative;padding-left:1.5rem;font-size:.9rem;line-height:1.45;color:#b9cde0}
.mv-card li::before{content:"✓";position:absolute;left:0;top:0;width:1.05rem;height:1.05rem;border-radius:50%;background:#12c98a;color:#fff;font-size:.68rem;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:.15rem}
[data-theme="light"] .mv-card li{color:#3b5168}
@keyframes mvScan{from{transform:translateY(0)}to{transform:translateY(150px)}}
@keyframes mvBar{0%{transform:scaleX(0)}20%,88%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes mvCheck{0%,22%{opacity:0;transform:scale(.3)}30%,88%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.3)}}
@keyframes mvFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes mvPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.07);opacity:1}}
@keyframes mvRing{0%{transform:scale(1);opacity:.6}100%{transform:scale(2);opacity:0}}
@keyframes mvDash{to{stroke-dashoffset:-22}}
@keyframes mvReveal{0%{transform:scaleX(0)}35%,85%{transform:scaleX(1)}100%{transform:scaleX(0)}}
@keyframes mvLine{0%,10%{opacity:0;transform:translateX(-8px)}22%,88%{opacity:1;transform:none}100%{opacity:0;transform:translateX(-8px)}}
@keyframes mvWave{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(12deg)}}
@keyframes mvHand{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(9deg)}}
@keyframes mvMarq{from{transform:translateX(0)}to{transform:translateX(calc(var(--w) * -1))}}
@keyframes mvBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.mv-fb{transform-box:fill-box;transform-origin:center}
.mv-scan{animation:mvScan 3.4s ease-in-out infinite alternate}
.mv-bar{transform-box:fill-box;transform-origin:left center;animation:mvBar 8s ease-in-out infinite;animation-delay:var(--d,0s)}
.mv-check{transform-box:fill-box;transform-origin:center;opacity:0;animation:mvCheck 8s ease-in-out infinite;animation-delay:var(--d,0s)}
.mv-float{animation:mvFloat 4s ease-in-out infinite}
.mv-pulse{transform-box:fill-box;transform-origin:center;animation:mvPulse 2.6s ease-in-out infinite;animation-delay:var(--d,0s)}
.mv-ring{transform-box:fill-box;transform-origin:center;animation:mvRing 2.4s ease-out infinite;animation-delay:var(--d,0s)}
.mv-dash{stroke-dasharray:4 7;animation:mvDash 1.1s linear infinite}
.mv-reveal{transform-box:fill-box;transform-origin:left center;animation:mvReveal 7s ease-in-out infinite}
.mv-line{animation:mvLine 7s ease-in-out infinite;animation-delay:var(--d,0s)}
.mv-wave{animation:mvWave 2.2s ease-in-out infinite}
.mv-hand{animation:mvHand 2.4s ease-in-out infinite}
.mv-marq{animation:mvMarq linear infinite}
.mv-media:hover .mv-marq{animation-play-state:paused}
.mv-bob{animation:mvBob 2.4s ease-in-out infinite;animation-delay:var(--d,0s)}
@media (prefers-reduced-motion:reduce){.mv-step *{animation:none!important}.mv-step{opacity:1;transform:none;transition:none}.mv-check{opacity:1}}
`;

const PF_CSS = `
.pf-card .pf-sub{color:#2fd4ff;font-weight:600;font-size:.9rem;line-height:1.4;margin:0 0 1rem}
.pf-card .pf-list{list-style:none;margin:0;padding:0;display:grid;gap:.55rem}
.pf-card .pf-list li{position:relative;padding-left:1.45rem;font-size:.86rem;line-height:1.45;color:#a9bfd3}
.pf-card .pf-list li::before{content:"✓";position:absolute;left:0;top:.12rem;width:1rem;height:1rem;border-radius:50%;background:#12c98a;color:#fff;font-size:.64rem;font-weight:700;display:flex;align-items:center;justify-content:center}
[data-theme="light"] .pf-card .pf-sub{color:#0a7fb0}
[data-theme="light"] .pf-card .pf-list li{color:#3b5168}
`;

const EXP_CSS = `
.exp-band{position:relative;margin:0 calc(50% - 50vw) 3rem;width:100vw;overflow:hidden;border-block:1px solid rgba(47,212,255,.35);background:linear-gradient(90deg,rgba(10,30,64,.9),rgba(14,40,84,.75),rgba(10,30,64,.9));padding:1.4rem 0}
.exp-band::before,.exp-band::after{content:"";position:absolute;top:0;bottom:0;width:10vw;z-index:2;pointer-events:none}
.exp-band::before{left:0;background:linear-gradient(90deg,#070f24,transparent)}
.exp-band::after{right:0;background:linear-gradient(-90deg,#070f24,transparent)}
.exp-track{display:flex;width:max-content;animation:expScroll 70s linear infinite}
.exp-band:hover .exp-track{animation-play-state:paused}
.exp-group{display:flex;flex-shrink:0}
.exp-item{font-family:Georgia,"Times New Roman",serif;font-weight:700;font-size:clamp(1.1rem,2vw,1.7rem);white-space:nowrap;color:#f1f8ff;display:flex;align-items:center}
.exp-item b{color:#2fd4ff;font-weight:700;margin-left:.3em}
.exp-item i{font-style:normal;color:#2fd4ff;font-size:.7em;margin:0 1.4rem}
@keyframes expScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.exp-track{animation:none}.exp-band{overflow-x:auto}}
[data-theme="light"] .exp-band{background:linear-gradient(90deg,#eaf4ff,#dcecff,#eaf4ff);border-color:rgba(10,90,160,.3)}
[data-theme="light"] .exp-band::before{background:linear-gradient(90deg,#f4f9ff,transparent)}
[data-theme="light"] .exp-band::after{background:linear-gradient(-90deg,#f4f9ff,transparent)}
[data-theme="light"] .exp-item{color:#10304f}
[data-theme="light"] .exp-item b,[data-theme="light"] .exp-item i{color:#0a7fb0}

.expertise-card .exp-lead{font-weight:600;color:#d7efff;line-height:1.45;margin:.2rem 0 .9rem}
.expertise-card .exp-list{list-style:none;margin:0;padding:0;display:grid;gap:.55rem}
.expertise-card .exp-list li{position:relative;padding-left:1.45rem;font-size:.86rem;line-height:1.45;color:#a9bfd3}
.expertise-card .exp-list li::before{content:"✓";position:absolute;left:0;top:.12rem;width:1rem;height:1rem;border-radius:50%;background:#12c98a;color:#fff;font-size:.64rem;font-weight:700;display:flex;align-items:center;justify-content:center}
[data-theme="light"] .expertise-card .exp-lead{color:#10304f}
[data-theme="light"] .expertise-card .exp-list li{color:#3b5168}
`;

const hexPts = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function DiagnosticVisual({ labels }: { labels: string[] }) {
  const rows = [82, 112, 142, 172];
  return (
    <svg viewBox="0 0 400 300" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="mvd-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0a1f40" /><stop offset="1" stopColor="#0b3566" /></linearGradient>
        <filter id="mvd-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <clipPath id="mvd-screen"><rect x="70" y="50" width="260" height="160" rx="10" /></clipPath>
      </defs>
      <rect width="400" height="300" fill="url(#mvd-bg)" />
      {[60, 120, 180, 240, 300, 360].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#2ab8ff" strokeOpacity=".07" />)}
      {[50, 100, 150, 200, 250].map((y) => <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#2ab8ff" strokeOpacity=".07" />)}
      <path d="M50 214h300l-18 24H68z" fill="#102a52" stroke="#2ab8ff" strokeOpacity=".5" />
      <rect x="70" y="50" width="260" height="160" rx="10" fill="#071a36" stroke="#1eb4ff" strokeOpacity=".7" strokeWidth="2" />
      {rows.map((y, i) => (
        <g key={y}>
          <text x="90" y={y + 4} fontSize="12" fill="#bfeaff" fontFamily="Arial, Helvetica, sans-serif">{labels[i]}</text>
          <rect x="196" y={y - 4} width="84" height="8" rx="4" fill="#12335f" />
          <rect className="mv-bar" style={delay(i * 1.2)} x="196" y={y - 4} width="84" height="8" rx="4" fill="#19d3ff" />
          <g className="mv-check" style={delay(i * 1.2)}>
            <circle cx="304" cy={y} r="9" fill="#12c98a" />
            <path d={`M299.5 ${y}l3.2 3.4 6-6.6`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <g clipPath="url(#mvd-screen)">
        <rect className="mv-scan" x="72" y="52" width="256" height="4" fill="#5ce7f4" opacity=".85" filter="url(#mvd-glow)" />
      </g>
      <g className="mv-float">
        <circle className="mv-ring" cx="332" cy="58" r="26" fill="none" stroke="#5ce7f4" strokeWidth="2" />
        <circle cx="332" cy="58" r="26" fill="#0b2a5c" stroke="#5ce7f4" strokeWidth="2" filter="url(#mvd-glow)" />
        <g transform="translate(332 58)">
          <rect x="-10" y="-2" width="20" height="15" rx="3" fill="#fff" />
          <path d="M-6 -2v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy="5" r="2.2" fill="#0b2a5c" />
        </g>
      </g>
    </svg>
  );
}

function ProtectionVisual() {
  const sats = [
    { x: 100, y: 90, r: 30, d: 0, icon: "monitor" },
    { x: 305, y: 92, r: 28, d: 0.6, icon: "backup" },
    { x: 92, y: 212, r: 30, d: 1.2, icon: "mail" },
    { x: 306, y: 210, r: 32, d: 1.8, icon: "phone" },
  ] as const;
  const icon = (k: string) => {
    const p = { fill: "none", stroke: "#fff", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
    if (k === "monitor") return <g {...p}><rect x="-13" y="-11" width="26" height="17" rx="2" /><path d="M-6 12h12M0 6v6" /></g>;
    if (k === "mail") return <g {...p}><rect x="-13" y="-9" width="26" height="18" rx="2" /><path d="M-13 -7L0 3l13-10" /></g>;
    if (k === "phone") return <g {...p}><rect x="-8" y="-14" width="16" height="28" rx="3" /><path d="M-2 10h4" /></g>;
    return <g {...p}><ellipse cx="0" cy="-8" rx="12" ry="4.5" /><path d="M-12 -8v16c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V-8M-12 0c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5" /></g>;
  };
  return (
    <svg viewBox="0 0 400 300" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="mvp-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0b2347" /><stop offset="1" stopColor="#0a4a7a" /></linearGradient>
        <radialGradient id="mvp-core" cx=".5" cy=".5" r=".6"><stop offset="0" stopColor="#1fb8ff" stopOpacity=".55" /><stop offset="1" stopColor="#1fb8ff" stopOpacity="0" /></radialGradient>
        <filter id="mvp-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <rect width="400" height="300" fill="url(#mvp-bg)" />
      <circle cx="200" cy="150" r="120" fill="url(#mvp-core)" />
      {sats.map((s, i) => (
        <g key={i}>
          <line className="mv-dash" x1="200" y1="150" x2={s.x} y2={s.y} stroke="#7df3ff" strokeOpacity=".7" strokeWidth="1.6" />
          <circle r="3.4" fill="#fff" filter="url(#mvp-glow)">
            <animateMotion dur={`${2.2 + i * 0.4}s`} repeatCount="indefinite" path={`M${s.x},${s.y} L200,150`} />
          </circle>
        </g>
      ))}
      {sats.map((s, i) => (
        <g key={`h${i}`}>
          <polygon className="mv-pulse" style={delay(s.d)} points={hexPts(s.x, s.y, s.r)} fill="#0b2a5c" fillOpacity=".75" stroke="#e8fbff" strokeWidth="2" />
          <g transform={`translate(${s.x} ${s.y})`}>{icon(s.icon)}</g>
        </g>
      ))}
      <polygon className="mv-ring" points={hexPts(200, 150, 52)} fill="none" stroke="#5ce7f4" strokeWidth="2" />
      <polygon className="mv-pulse" points={hexPts(200, 150, 52)} fill="#0b2a5c" fillOpacity=".85" stroke="#fff" strokeWidth="2.6" filter="url(#mvp-glow)" />
      <g transform="translate(200 150)">
        <rect x="-17" y="-4" width="34" height="26" rx="5" fill="#fff" />
        <path d="M-10 -4v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="8" r="4" fill="#0b2a5c" />
        <rect x="-1.8" y="8" width="3.6" height="9" rx="1.8" fill="#0b2a5c" />
      </g>
    </svg>
  );
}

function Marquee({ text, y, size, weight, fill, speed, reverse, spacing }: { text: string; y: number; size: number; weight: number; fill: string; speed: number; reverse?: boolean; spacing?: string }) {
  const ref = useRef<SVGTextElement>(null);
  const [w, setW] = useState(1200);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const measure = () => { const l = ref.current?.getComputedTextLength(); if (l && l > 50) { setW(l); setReady(true); } };
    measure();
    void document.fonts?.ready.then(measure);
  }, [text]);
  const style = { "--w": `${w}px`, animationDuration: `${(w / speed).toFixed(1)}s`, animationDirection: reverse ? "reverse" : "normal", opacity: ready ? 1 : 0 } as React.CSSProperties;
  const common = { y, fontSize: size, fill, fontWeight: weight, fontFamily: "Arial, Helvetica, sans-serif", letterSpacing: spacing };
  return (
    <g className="mv-marq" style={style}>
      <text ref={ref} x={0} {...common}>{text}</text>
      <text x={w} {...common}>{text}</text>
      <text x={w * 2} {...common}>{text}</text>
    </g>
  );
}

function AutonomyVisual({ board, items, ticker, tickerText }: { board: string; items: string[]; ticker: string[]; tickerText: string[] }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="mva-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0a1c3a" /><stop offset="1" stopColor="#0d3a63" /></linearGradient>
        <filter id="mva-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <clipPath id="mva-band1"><rect x="48" y="206" width="334" height="32" /></clipPath>
        <clipPath id="mva-band2"><rect x="18" y="248" width="364" height="34" /></clipPath>
        <linearGradient id="mva-fl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#061a33" /><stop offset="1" stopColor="#061a33" stopOpacity="0" /></linearGradient>
        <linearGradient id="mva-fr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#061a33" /><stop offset="1" stopColor="#061a33" stopOpacity="0" /></linearGradient>
        <clipPath id="mva-title"><rect className="mv-reveal" x="42" y="34" width="178" height="30" /></clipPath>
      </defs>
      <rect width="400" height="300" fill="url(#mva-bg)" />
      <rect x="342" y="0" width="58" height="192" fill="#7df3ff" opacity=".06" />
      <rect x="0" y="192" width="400" height="108" fill="#0a2c52" opacity=".7" />
      <line x1="0" y1="192" x2="400" y2="192" stroke="#5ce7f4" strokeOpacity=".25" />
      <rect x="26" y="24" width="228" height="154" rx="10" fill="#0a2a52" fillOpacity=".9" stroke="#5ce7f4" strokeOpacity=".8" strokeWidth="2" />
      <g clipPath="url(#mva-title)">
        <text x="44" y="57" fontSize="22" fontStyle="italic" fontFamily="Georgia, 'Times New Roman', serif" fill="#9ef3ff">{board}</text>
      </g>
      <g transform="translate(228 48)">
        <g className="mv-pulse">
          <path d="M0 -14l12 4v9c0 8-5 13-12 16-7-3-12-8-12-16v-9z" fill="#0b2a5c" stroke="#5ce7f4" strokeWidth="2" filter="url(#mva-glow)" />
          <path d="M-5 0l4 4 7-8" fill="none" stroke="#5ce7f4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      {items.map((txt, i) => (
        <g key={i} transform={`translate(0 ${i * 28})`}>
          <g className="mv-line" style={delay(1.2 + i * 1.1)}>
            <circle cx="50" cy="94" r="8" fill="#12c98a" />
            <path d="M46 94l3 3.2 5.4-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="66" y="98" fontSize="12.5" fill="#d6f6ff" fontFamily="Arial, Helvetica, sans-serif">{txt}</text>
          </g>
        </g>
      ))}

      {/* Présentatrice */}
      <ellipse cx="300" cy="194" rx="26" ry="4.5" fill="#000" opacity=".28" />
      <rect x="289" y="150" width="9.5" height="42" rx="3" fill="#182744" />
      <rect x="301.5" y="150" width="9.5" height="42" rx="3" fill="#182744" />
      <ellipse cx="292.5" cy="193" rx="7.5" ry="3.2" fill="#0b1220" /><ellipse cx="307.5" cy="193" rx="7.5" ry="3.2" fill="#0b1220" />
      <g fill="#2a1f1a">
        <circle cx="290" cy="79" r="9" /><circle cx="300" cy="73" r="11" /><circle cx="310" cy="79" r="9" />
        <circle cx="287" cy="89" r="7" /><circle cx="313" cy="89" r="7" />
      </g>
      <rect x="296" y="97" width="8" height="12" fill="#b9805c" />
      <path d="M281 115Q281 106 291 104L309 104Q319 106 319 115L317 157L283 157Z" fill="#dbe9f6" />
      <path d="M294 104L300 127L306 104Z" fill="#19c4f0" />
      <path d="M296.5 104L300 113L303.5 104Z" fill="#b9805c" />
      <path d="M294 104L299 131M306 104L301 131" stroke="#a9c3db" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <circle cx="300" cy="86" r="13" fill="#b9805c" />
      <path d="M287 85Q289 71 300 71Q311 71 313 85Q306 77 300 77Q294 77 287 85Z" fill="#2a1f1a" />
      <circle cx="295.5" cy="87" r="1.4" fill="#1a1a22" /><circle cx="304.5" cy="87" r="1.4" fill="#1a1a22" />
      <path d="M296 92Q300 95.6 304 92" fill="none" stroke="#4a2a1a" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M318 113L324 133L316 151" fill="none" stroke="#dbe9f6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="316" cy="152" r="4.6" fill="#b9805c" />
      <g className="mv-wave" style={{ transformOrigin: "282px 112px" }}>
        <path d="M282 112L270 116L259 101" fill="none" stroke="#dbe9f6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="257.5" cy="98.5" r="5" fill="#b9805c" />
      </g>

      {/* Bandeaux de texte défilant */}
      <rect x="16" y="204" width="368" height="36" rx="8" fill="#061a33" stroke="#5ce7f4" strokeOpacity=".5" />
      <rect x="16" y="246" width="368" height="38" rx="8" fill="#061a33" stroke="#5ce7f4" strokeOpacity=".3" />
      <g clipPath="url(#mva-band1)">
        <Marquee text={ticker.join("\u00A0\u00A0◆\u00A0\u00A0") + "\u00A0\u00A0◆\u00A0\u00A0"} y={227} size={15} weight={700} fill="#5ce7f4" speed={55} spacing="1" />
      </g>
      <g clipPath="url(#mva-band2)">
        <Marquee text={tickerText.join("\u00A0\u00A0•\u00A0\u00A0") + "\u00A0\u00A0•\u00A0\u00A0"} y={270} size={13} weight={400} fill="#d6f6ff" speed={42} reverse />
      </g>
      <rect x="18" y="248" width="30" height="34" fill="url(#mva-fl)" /><rect x="352" y="248" width="30" height="34" fill="url(#mva-fr)" />
      <rect x="352" y="206" width="30" height="32" fill="url(#mva-fr)" />
      <circle className="mv-pulse" cx="34" cy="222" r="5" fill="#ff5a4a" />
    </svg>
  );
}

type MethodStepData = { n: string; sub: string; points: string[] };
function MethodStep({ index, step, children }: { index: number; step: MethodStepData; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`mv-step ${seen ? "mv-in" : ""} ${index % 2 === 1 ? "mv-flip" : ""}`}>
      <div className="mv-media">{children}</div>
      <div>
        <div className="mv-num">{step.n}</div>
        <div className="mv-card"><h4>{step.sub}</h4><ul>{step.points.map((pt) => <li key={pt}>{pt}</li>)}</ul></div>
      </div>
    </div>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [language, setLanguage] = useState<Lang>("FR");
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMinimized, setChatMinimized] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "bot", local: true, text: FR.chat.welcome }]);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [quotaReset, setQuotaReset] = useState<number | null>(null);
  const [quotaError, setQuotaError] = useState(false);
  const sendingRef = useRef(false);
  const quotaRequestRef = useRef(0);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const t = I18N[language];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hcd-theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
      const savedLang = localStorage.getItem("hcd-lang");
      if (savedLang === "FR" || savedLang === "EN") setLanguage(savedLang);
    } catch { /* stockage facultatif */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    const welcome = I18N[language].chat.welcome;
    setMessages((prev) => prev.map((m, i) => (i === 0 && m.local && m.role === "bot" ? { ...m, text: welcome } : m)));
  }, [language]);

  function changeLanguage(next: Lang) {
    setLanguage(next);
    try { localStorage.setItem("hcd-lang", next); } catch { /* stockage facultatif */ }
  }
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("hcd-theme", next); } catch { /* stockage facultatif */ }
  }
  function openChat() { setChatOpen(true); setChatMinimized(false); }
  function closeChat() { setChatOpen(false); setChatMinimized(false); }

  const loadQuota = useCallback(async (signal?: AbortSignal) => {
    const id = ++quotaRequestRef.current;
    try {
      const res = await fetch("/api/chat", { method: "GET", cache: "no-store", signal });
      if (!res.ok) throw new Error("Quota indisponible");
      const data = (await res.json()) as QuotaReply;
      if (signal?.aborted || id !== quotaRequestRef.current) return;
      const value = safeQuota(data.remaining);
      if (value === null) throw new Error("Quota invalide");
      setRemaining(value);
      setQuotaReset(typeof data.reset === "number" && Number.isFinite(data.reset) ? data.reset : null);
      setQuotaError(false);
    } catch {
      if (!signal?.aborted && id === quotaRequestRef.current) setQuotaError(true);
    }
  }, []);

  useEffect(() => {
    if (!chatOpen) return;
    const ctrl = new AbortController();
    void loadQuota(ctrl.signal);
    return () => ctrl.abort();
  }, [chatOpen, loadQuota]);

  useEffect(() => {
    if (chatOpen && !chatMinimized) chatScrollRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [chatOpen, chatMinimized, chatLoading, messages]);

  useEffect(() => {
    if (!chatOpen || chatMinimized) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") closeChat(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chatOpen, chatMinimized]);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim().slice(0, 500);
    if (!text || sendingRef.current) return;
    sendingRef.current = true;
    const updated = [...messages, { role: "user" as const, text }];
    setMessages(updated.slice(-40));
    setQuestion("");

    const preset = presetAnswer(text, language);
    if (preset) {
      setMessages((prev) => [...prev.slice(-39), { role: "bot", text: preset, local: true }]);
      sendingRef.current = false;
      return;
    }

    setChatLoading(true);
    try {
      const history = updated.filter((m) => !m.local).slice(-20).map((m) => ({
        role: m.role === "bot" ? "assistant" as const : "user" as const,
        content: m.text,
      }));
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = (await res.json()) as QuotaReply;
      // Invalide les lectures GET plus anciennes pour ne pas réécrire un compteur périmé.
      quotaRequestRef.current++;
      const value = safeQuota(data.remaining);
      if (value !== null) { setRemaining(value); setQuotaError(false); }
      if (typeof data.reset === "number" && Number.isFinite(data.reset)) setQuotaReset(data.reset);
      if (res.status === 429) {
        setRemaining(0);
        const seconds = typeof data.retryAfter === "number" && Number.isFinite(data.retryAfter) ? data.retryAfter : 3600;
        const minutes = Math.max(1, Math.ceil(seconds / 60));
        setMessages((prev) => [...prev.slice(-39), { role: "bot", local: true, text: t.chat.quotaMsg(minutes) }]);
        return;
      }
      if (!res.ok) throw new Error(data.error || "API indisponible");
      setMessages((prev) => [...prev.slice(-39), { role: "bot", text: typeof data.reply === "string" && data.reply.trim() ? data.reply.trim() : t.chat.noAnswer, local: false }]);
    } catch {
      setMessages((prev) => [...prev.slice(-39), { role: "bot", local: true, text: t.chat.down }]);
      void loadQuota();
    } finally {
      sendingRef.current = false;
      setChatLoading(false);
    }
  }

  return <main className="hcd-futuristic-bg hcd-site relative min-h-screen overflow-hidden" data-theme={theme}>
    {/* Barre de navigation */}
    <header className="hcd-navbar">
      <div className="hcd-nav-container">
        <a className="hcd-nav-brand" href="#accueil" onClick={() => setMenuOpen(false)}><Shield small /><span>HORIZON <strong>CYBER DEFENSE</strong></span></a>
        <button type="button" className="hcd-menu-toggle" aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen} aria-expanded={menuOpen} onClick={() => setMenuOpen(m => !m)}>{menuOpen ? "✕" : "☰"}</button>
        <nav aria-label={t.nav.navLabel} className={`hcd-nav-links ${menuOpen ? "hcd-nav-open" : ""}`}>
          <a href="#expertises" onClick={() => setMenuOpen(false)}>{t.nav.exp}</a>
          <a href="#pourquoi-nous" onClick={() => setMenuOpen(false)}>{t.nav.why}</a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>{t.nav.portfolio}</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a>
          <a href="#contact" className="hcd-nav-audit" onClick={() => setMenuOpen(false)}>{t.nav.audit} ↗</a>
          <button type="button" className="hcd-theme-button" onClick={toggleTheme} aria-label={theme === "dark" ? t.nav.toLightLabel : t.nav.toDarkLabel}>{theme === "dark" ? t.nav.toLight : t.nav.toDark}</button>
          <div className="hcd-language-switch" aria-label={t.nav.langLabel}><button type="button" className={language === "FR" ? "active" : ""} onClick={() => changeLanguage("FR")} aria-pressed={language === "FR"}>FR</button><span>/</span><button type="button" className={language === "EN" ? "active" : ""} onClick={() => changeLanguage("EN")} aria-pressed={language === "EN"}>EN</button></div>
        </nav>
      </div>
    </header>

    {/* Décor cyber original */}
    <div className="hcd-cyber-background" aria-hidden="true"><div className="hcd-grid" /><div className="hcd-glow hcd-glow-1" /><div className="hcd-glow hcd-glow-2" /><div className="hcd-glow hcd-glow-3" /><div className="hcd-beam hcd-beam-1" /><div className="hcd-beam hcd-beam-2" /><div className="hcd-particles" /><div className="hcd-scanline" /><div className="hcd-neural-network"><div className="neural-layer neural-layer-1" /><div className="neural-layer neural-layer-2" /><div className="neural-layer neural-layer-3" /><div className="neural-energy" /></div></div>

    {/* Accueil */}
    <section id="accueil" className="min-h-screen flex items-center relative z-10"><div className="max-w-7xl mx-auto w-full px-6 py-24 grid lg:grid-cols-2 gap-12 items-center"><div><p className="section-kicker">{t.hero.kicker}</p><h1 id="hero-title" className="text-5xl md:text-7xl lg:text-8xl font-bold mt-6">Horizon<br />Cyber Defense</h1><p className="text-xl mt-6 text-slate-300">{t.hero.l1}<br />{t.hero.l2}</p><p className="text-slate-400 mt-6 max-w-xl">{t.hero.text}</p><div className="flex gap-4 mt-10 flex-wrap"><a href="#contact" className="cyber-button bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold">{t.hero.cta1}</a><a href="#expertises" className="cyber-button border border-cyan-500 px-6 py-3 rounded-lg">{t.hero.cta2}</a></div></div><div className="flex items-center justify-center"><div className="relative float-animation hero-radar"><div className="radar-ring" /><div className="radar-sweep" /><div className="absolute inset-0 flex flex-col items-center justify-center"><Shield /><span className="logo-caption">HORIZON CYBER DEFENSE</span></div></div></div></div></section>

    {/* Expertises */}
    <section id="expertises" className="max-w-7xl mx-auto pt-16 pb-24 px-6 relative z-10"><style dangerouslySetInnerHTML={{ __html: EXP_CSS }} /><div className="exp-band" role="region" aria-label={t.exp.bandLabel}><div className="exp-track" aria-hidden="true">{[0, 1].map((k) => <div className="exp-group" key={k}>{t.exp.band.map((x) => { const [a, b] = x.split("|"); return <span className="exp-item" key={k + x}>{a}<b>{b}</b><i>◆</i></span>; })}</div>)}</div></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{t.services.map((s) => <article className="expertise-card" key={s.n}><span className="card-number">{s.n}</span><div className="expertise-icon" aria-hidden="true">{s.icon}</div><h3>{s.title}</h3><p className="exp-lead">{s.lead}</p><ul className="exp-list">{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul></article>)}</div></section>

    {/* Méthode en 3 étapes, illustrations animées */}
    <section id="methode" className="max-w-6xl mx-auto py-24 px-6 border-t border-slate-800/50 relative z-10"><style dangerouslySetInnerHTML={{ __html: METHOD_CSS }} /><p className="section-kicker">{t.method.kicker}</p><h2 className="text-5xl md:text-6xl font-bold mb-6">{t.method.h2a}<span className="gradient-text">{t.method.h2b}</span></h2><p className="text-slate-400 text-lg max-w-2xl mb-16">{t.method.intro}</p>{t.method.steps.map((s, i) => <MethodStep key={s.n} index={i} step={s}>{i === 0 ? <DiagnosticVisual labels={t.method.diagLabels} /> : i === 1 ? <ProtectionVisual /> : <AutonomyVisual board={t.method.board} items={t.method.boardItems} ticker={t.method.ticker} tickerText={t.method.tickerText} />}</MethodStep>)}<a href="#contact" className="cyber-button border border-cyan-500 px-6 py-3 rounded-lg inline-block">{t.method.cta}</a></section>

    {/* Pourquoi nous + panneau Security Overview */}
    <section id="pourquoi-nous" className="py-24 border-t border-slate-800/50 relative z-10"><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center"><div className="glass-card rounded-2xl overflow-hidden bg-[#0a1120]"><div className="flex justify-between items-center gap-2 px-6 py-5 border-b border-slate-800/80"><h3 className="font-bold tracking-wider">HCD / <span className="text-cyan-400">SECURITY</span> OVERVIEW</h3></div><div className="relative h-[320px] flex items-center justify-center overflow-hidden"><div className="absolute inset-0 bg-grid-pattern" /><div className="security-ring security-ring-1" /><div className="security-ring security-ring-2" /><div className="security-ring security-ring-3" /><div className="absolute inset-0 flex flex-col justify-around opacity-40 pointer-events-none overflow-hidden">{[1,2,3].map(n => <div key={n} className={n === 2 ? "binary-row animate-binary-scroll-reverse" : "binary-row animate-binary-scroll"}>01010101 10101010 01100110 10011001 11001100 00110011 01010101 10101010 01100110</div>)}</div><div className="absolute w-full h-[30%] animate-scan-vertical bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent border-b border-cyan-400/50" /><div className="relative z-20 animate-logo-pulse"><Shield /></div></div><div className="grid grid-cols-3 px-6 py-6 border-t border-slate-800/80"><div><p className="text-slate-400 text-xs">{t.why.s1}</p><strong>360°</strong></div><div><p className="text-slate-400 text-xs">{t.why.s2}</p><strong>SOC</strong></div><div><p className="text-slate-400 text-xs">{t.why.s3}</p><strong>{t.why.s3v}</strong></div></div></div><div><p className="section-kicker">{t.why.kicker}</p><h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">{t.why.h2a}<br /><span className="gradient-text">{t.why.h2b}</span></h2><p className="text-slate-400 text-lg mb-10">{t.why.intro}</p><div className="space-y-8">{t.why.features.map((f) => <div className="flex gap-5 items-start" key={f.title}><div className="feature-badge">✧</div><div><h4 className="text-lg font-bold mb-1">{f.title}</h4><p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p></div></div>)}</div></div></div></section>

    {/* Portfolio */}
    <section id="portfolio" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50 relative z-10"><style dangerouslySetInnerHTML={{ __html: PF_CSS }} /><p className="section-kicker">{t.portfolio.kicker}</p><h2 className="text-5xl md:text-6xl font-bold mb-6">{t.portfolio.h2a}<span className="gradient-text">{t.portfolio.h2b}</span></h2><p className="text-slate-400 text-lg max-w-2xl mb-14">{t.portfolio.intro}</p><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{t.portfolio.items.map((p) => <article key={p.id} className="glass-card rounded-2xl p-8 min-h-[235px] pf-card"><p className="text-slate-400 font-mono text-xs mb-6">{t.portfolio.domain}{p.id}</p><div className="feature-badge mb-5">{p.icon}</div><h3 className="text-2xl font-bold mb-2">{p.title}</h3><p className="pf-sub">{p.sub}</p><ul className="pf-list">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul></article>)}</div></section>

    {/* Présentation HCD AI et assistant */}
    <section id="nexa-ai" className="py-24 border-t border-slate-800/50 relative z-10 overflow-hidden"><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center"><div><p className="section-kicker">{t.ai.kicker}</p><h2 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-8">{t.ai.h2a}<br /><span className="gradient-text">HCD AI</span></h2><p className="text-slate-300 text-lg mb-10 max-w-lg leading-relaxed">{t.ai.text}</p><div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">{t.ai.cards.map((c) => <div className="glass-card p-5 rounded-xl" key={c.title}><div className="text-cyan-400 text-3xl mb-4">{c.icon}</div><h4 className="font-bold mb-2">{c.title}</h4><p className="text-slate-400 text-xs leading-relaxed">{c.desc}</p></div>)}</div><div className="flex gap-4 flex-wrap"><button type="button" onClick={openChat} className="cyber-button bg-gradient-to-r from-[#5ce7f4] to-[#588aff] text-[#070c1b] px-6 py-3 rounded-lg font-bold">{t.ai.btnChat}</button><a href="#contact" className="cyber-button border border-slate-600 px-6 py-3 rounded-lg">{t.ai.btnMore}</a></div></div><div className="hcd-ai-stage"><div className="ai-stage-halo" /><div className="ai-orbit ai-orbit-1" /><div className="ai-orbit ai-orbit-2" /><div className="ai-orbit ai-orbit-3" /><div className="ai-platform" /><div className="hcd-ia-panel" style={{ border: "none", background: "transparent", boxShadow: "none", borderRadius: 0, backdropFilter: "none" }}><iframe key={language} src={`/HCD_IA.html?lang=${language.toLowerCase()}`} title={t.ai.frameTitle} loading="lazy" allow="microphone" className="hcd-ia-iframe" style={{ border: 0, background: "transparent" }} /></div></div></div></section>

    {/* Contact : toujours démo, sans faux envoi */}
    <section id="contact" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50 relative z-10"><h2 className="text-4xl md:text-5xl font-bold mb-12">{t.contact.h2}</h2><div className="grid lg:grid-cols-2 gap-12"><p className="text-slate-300">{t.contact.text}</p><form className="glass-card rounded-3xl p-8" onSubmit={e => { e.preventDefault(); alert(t.contact.alert); }}><label htmlFor="hcd-name" className="sr-only">{t.contact.name}</label><input required id="hcd-name" name="name" placeholder={t.contact.name} className="hcd-input" /><label htmlFor="hcd-email" className="sr-only">{t.contact.emailLabel}</label><input required id="hcd-email" name="email" type="email" placeholder={t.contact.email} className="hcd-input" /><label htmlFor="hcd-message" className="sr-only">{t.contact.message}</label><textarea required id="hcd-message" name="message" rows={5} placeholder={t.contact.message} className="hcd-input" /><button className="cyber-button w-full bg-cyan-500 text-black py-4 rounded-xl font-bold" type="submit">{t.contact.submit}</button></form></div></section>
    <footer className="py-10 border-t border-slate-800 text-center text-slate-400 relative z-10">© 2026 Horizon Cyber Defense</footer>

    {/* Chatbot intégré à la page : ne pas ajouter un second composant */}
    {chatOpen && <div className={`hcd-chat-backdrop ${chatMinimized ? "hcd-chat-backdrop-minimized" : ""}`}
      style={chatMinimized ? { position: "fixed", inset: "auto 16px 16px auto", width: "min(380px, calc(100vw - 32px))", height: "auto", display: "block", pointerEvents: "none", background: "transparent", backdropFilter: "none", zIndex: 9999 } : undefined}
      onMouseDown={e => { if (e.target === e.currentTarget && !chatMinimized) closeChat(); }}>
      <section className={`hcd-chat-window ${chatMinimized ? "hcd-chat-minimized" : ""}`} role="dialog" aria-modal={!chatMinimized} aria-label={t.chat.dialog}
        style={chatMinimized ? { width: "100%", height: "auto", maxHeight: "none", minHeight: 0, margin: 0, pointerEvents: "auto" } : undefined}>
        <header className="hcd-chat-header">
          <div><strong>🛡️ HCD AI</strong><p>{t.chat.subtitle}</p></div>
          <div className="hcd-chat-controls" style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 8 }}>
            <button type="button" onClick={() => setChatMinimized(v => !v)} aria-label={chatMinimized ? t.chat.expand : t.chat.reduce} title={chatMinimized ? t.chat.expandT : t.chat.reduceT}>{chatMinimized ? "□" : "−"}</button>
            <button type="button" onClick={closeChat} aria-label={t.chat.closeLabel} title={t.chat.closeT}>✕</button>
          </div>
        </header>
        {!chatMinimized && <>
          <div className="hcd-quota" role="status" aria-live="polite"><span>{t.chat.quota}</span><strong>{quotaError || remaining === null ? t.chat.unavailable : `${remaining} / ${MAX_QUESTIONS}`}</strong>{remaining === 0 && <small>{t.chat.exhausted}</small>}{quotaReset !== null && remaining === 0 && <small>{t.chat.rolling}</small>}</div>
          <div className="hcd-chat-messages" role="log" aria-live="polite" aria-relevant="additions">{messages.map((m,i) => <p key={i} className={m.role === "user" ? "chat-message chat-user" : "chat-message chat-bot"}>{m.text}</p>)}{chatLoading && <p className="chat-message chat-bot">{t.chat.analyzing}</p>}<div ref={chatScrollRef} /></div>
          <form className="hcd-chat-form" onSubmit={sendMessage}><label htmlFor="hcd-question" className="sr-only">{t.chat.questionLabel}</label><input id="hcd-question" value={question} maxLength={500} disabled={chatLoading} onChange={e => setQuestion(e.target.value)} placeholder={t.chat.placeholder} /><button type="submit" disabled={chatLoading || !question.trim()}>{chatLoading ? "…" : t.chat.send}</button></form>
          <p className="hcd-chat-disclaimer">{t.chat.disclaimer}</p>
        </>}
      </section>
    </div>}
  </main>;
}
