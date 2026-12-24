"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

type Lang = "FR" | "EN";
type ChatMessage = { role: "user" | "bot"; text: string; local?: boolean };
type QuotaReply = { remaining?: number; limit?: number; reset?: number; retryAfter?: number; reply?: string; error?: string };
const MAX_QUESTIONS = 10;

const FR = {
  nav: { exp: "Expertises", services: "Services", workshops: "Ateliers", blog: "Blog", why: "Pourquoi nous", portfolio: "Portfolio", contact: "Contact", audit: "Diagnostic", toLight: "☼ Mode clair", toDark: "☾ Mode sombre", toLightLabel: "Activer le mode clair", toDarkLabel: "Activer le mode sombre", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu", navLabel: "Navigation principale", langLabel: "Langue de la navigation" },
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
  contact: { h2: "Parlons de votre sécurité", text: "Décrivez-nous vos besoins et nous reviendrons vers vous.", name: "Nom", email: "Email", message: "Message", emailLabel: "E-mail", phone: "Téléphone (facultatif)", company: "Entreprise / organisation", phoneCard: "TÉLÉPHONE", emailCard: "E-MAIL", whoLabel: "VOUS ÊTES", who: ["PME", "Collectivité", "Particulier", "Parent (atelier jeunes)"], topicLabel: "SUJET", topics: ["Diagnostic", "Services", "Atelier jeunes", "Autre"], whenLabel: "MEILLEUR MOMENT POUR VOUS RAPPELER", when: ["Matin", "Après-midi", "Fin de journée"], consent: "J'accepte que mes informations soient utilisées pour répondre à ma demande. Elles ne sont pas transmises à des tiers.", submit: "Demander un diagnostic", alert: "Formulaire de démonstration : aucun message n'a été envoyé. Un service d'envoi sécurisé reste à connecter." },
  chat: { dialog: "Discussion HCD AI", subtitle: "Assistant intelligent Horizon Cyber Defense", expand: "Agrandir la fenêtre", reduce: "Réduire la fenêtre", expandT: "Agrandir", reduceT: "Réduire", closeLabel: "Fermer la discussion", closeT: "Fermer", quota: "⚡ Questions IA restantes", unavailable: "Indisponible", exhausted: "Quota épuisé pour le moment. Les réponses prédéfinies restent disponibles.", rolling: "Le quota se renouvelle selon une fenêtre glissante.", analyzing: "✨ HCD AI analyse votre question...", placeholder: "Votre question…", send: "Envoyer", questionLabel: "Votre question", disclaimer: "HCD AI combine réponses prédéfinies et API d'IA externe. Ne communiquez pas de mots de passe ni de données sensibles.", noAnswer: "Aucune réponse reçue.",
    welcome: "Bonjour ! 🛡️ Je suis HCD AI, votre assistant virtuel. Je peux vous renseigner sur la cybersécurité, Microsoft 365, Azure, le SOC/SIEM et les réseaux. Comment puis-je vous aider ?",
    quotaMsg: (m: number) => `🛡️ Votre quota IA est épuisé. Réessayez dans environ ${m} minute(s). Les réponses prédéfinies restent disponibles.`,
    down: "⚠️ HCD AI est momentanément indisponible. Vous pouvez réessayer ou utiliser les questions prédéfinies." },
};
type Dict = typeof FR;

const EN: Dict = {
  nav: { exp: "Expertise", services: "Services", workshops: "Workshops", blog: "Blog", why: "Why us", portfolio: "Portfolio", contact: "Contact", audit: "Diagnosis", toLight: "☼ Light mode", toDark: "☾ Dark mode", toLightLabel: "Switch to light mode", toDarkLabel: "Switch to dark mode", menuOpen: "Open menu", menuClose: "Close menu", navLabel: "Main navigation", langLabel: "Navigation language" },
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
  contact: { h2: "Let's talk about your security", text: "Describe your needs and we will get back to you.", name: "Name", email: "Email", message: "Message", emailLabel: "Email", phone: "Phone (optional)", company: "Company / organisation", phoneCard: "PHONE", emailCard: "EMAIL", whoLabel: "YOU ARE", who: ["Small business", "Local authority", "Individual", "Parent (youth workshop)"], topicLabel: "TOPIC", topics: ["Diagnosis", "Services", "Youth workshop", "Other"], whenLabel: "BEST TIME TO CALL YOU BACK", when: ["Morning", "Afternoon", "Late afternoon"], consent: "I agree that my information may be used to answer my request. It is not shared with third parties.", submit: "Request a diagnosis", alert: "Demo form: no message has been sent. A secure sending service remains to be connected." },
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
@keyframes mvFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.mv-float{animation:mvFloat 3.6s ease-in-out infinite}
.mv-hand{animation:mvHand 2.4s ease-in-out infinite}
.mv-marq{animation:mvMarq linear infinite}
.mv-media:hover .mv-marq{animation-play-state:paused}
.mv-bob{animation:mvBob 2.4s ease-in-out infinite;animation-delay:var(--d,0s)}
@media (prefers-reduced-motion:reduce){.mv-step *{animation:none!important}.mv-step{opacity:1;transform:none;transition:none}.mv-check{opacity:1}}
`;

// Coordonnées affichées dans la section Contact : renseignez-les, une carte vide n'est pas affichée.
const CONTACT_PHONE: string = "";
const CONTACT_EMAIL: string = "";

const CT_CSS = `
.ct-card{display:flex;gap:14px;align-items:center;padding:16px 18px;border:1px solid rgba(80,160,255,.25);border-radius:14px;background:rgba(14,32,66,.55);margin-top:12px;text-decoration:none;color:inherit}
.ct-ic{width:42px;height:42px;border-radius:11px;border:1px solid #2fd4ff;color:#2fd4ff;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}
.ct-card small{display:block;color:#8aa6c1;font-size:12px;letter-spacing:.08em}.ct-card b{font-size:16px}
.ct-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ct-lab{font-size:12px;letter-spacing:.1em;color:#8aa6c1;margin:6px 0 8px;border:0;padding:0}
fieldset.ct-set{border:0;margin:0;padding:0;min-width:0}
.ct-chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
.ct-chips label{cursor:pointer}
.ct-chips input{position:absolute;opacity:0;width:1px;height:1px}
.ct-chips span{display:inline-block;border:1px solid #27406a;border-radius:999px;padding:7px 14px;font-size:13px;color:#9fb6cc}
.ct-chips input:checked+span{background:#2fd4ff;color:#04142a;border-color:#2fd4ff;font-weight:700}
.ct-chips input:focus-visible+span{outline:3px solid #2fd4ff;outline-offset:2px}
.ct-ck{display:flex;gap:10px;align-items:flex-start;font-size:12.5px;color:#9fb6cc;margin:6px 0 16px;line-height:1.4}
.ct-ck input{margin-top:2px;accent-color:#2fd4ff;width:18px;height:18px;flex:none}
[data-theme="light"] .ct-card{background:#fff;border-color:#cfe0ee}
[data-theme="light"] .ct-chips span{border-color:#cfe0ee;color:#4a6178}
[data-theme="light"] .ct-lab,[data-theme="light"] .ct-card small,[data-theme="light"] .ct-ck{color:#4a6178}
@media (max-width:560px){.ct-row{grid-template-columns:1fr}}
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
        <radialGradient id="mva-halo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5ce7f4" stopOpacity=".28" /><stop offset="1" stopColor="#5ce7f4" stopOpacity="0" /></radialGradient>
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

      {/* Robot gardien HCD */}
      <ellipse className="mv-pulse" cx="300" cy="118" rx="38" ry="66" fill="url(#mva-halo)" />
      <g className="mv-float">
        <image href={ROBOT_SRC} x="246" y="27" width="110" height="172" preserveAspectRatio="xMidYMid meet" />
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
          <a href="/services" onClick={() => setMenuOpen(false)}>{t.nav.services}</a>
          <a href="/ateliers-jeunes" onClick={() => setMenuOpen(false)}>{t.nav.workshops}</a>
          <a href="/blog" onClick={() => setMenuOpen(false)}>{t.nav.blog}</a>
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
    <section id="contact" className="max-w-7xl mx-auto py-24 px-6 border-t border-slate-800/50 relative z-10"><style dangerouslySetInnerHTML={{ __html: CT_CSS }} /><h2 className="text-4xl md:text-5xl font-bold mb-12">{t.contact.h2}</h2><div className="grid lg:grid-cols-2 gap-12"><div><p className="text-slate-300">{t.contact.text}</p>
      {CONTACT_PHONE && <a className="ct-card" href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}><span className="ct-ic" aria-hidden="true">☎</span><span><small>{t.contact.phoneCard}</small><b>{CONTACT_PHONE}</b></span></a>}
      {CONTACT_EMAIL && <a className="ct-card" href={`mailto:${CONTACT_EMAIL}`}><span className="ct-ic" aria-hidden="true">✉</span><span><small>{t.contact.emailCard}</small><b>{CONTACT_EMAIL}</b></span></a>}
    </div>
    <form className="glass-card rounded-3xl p-8" onSubmit={e => { e.preventDefault(); alert(t.contact.alert); }}>
      <div className="ct-row"><div><label htmlFor="hcd-name" className="sr-only">{t.contact.name}</label><input required id="hcd-name" name="name" autoComplete="name" placeholder={t.contact.name + " *"} className="hcd-input" /></div><div><label htmlFor="hcd-company" className="sr-only">{t.contact.company}</label><input id="hcd-company" name="company" autoComplete="organization" placeholder={t.contact.company} className="hcd-input" /></div></div>
      <div className="ct-row"><div><label htmlFor="hcd-email" className="sr-only">{t.contact.emailLabel}</label><input required id="hcd-email" name="email" type="email" autoComplete="email" placeholder={t.contact.email + " *"} className="hcd-input" /></div><div><label htmlFor="hcd-phone" className="sr-only">{t.contact.phone}</label><input id="hcd-phone" name="phone" type="tel" autoComplete="tel" placeholder={t.contact.phone} className="hcd-input" /></div></div>
      <fieldset className="ct-set"><legend className="ct-lab">{t.contact.whoLabel}</legend><div className="ct-chips">{t.contact.who.map((w, i) => <label key={w}><input type="radio" name="who" value={w} defaultChecked={i === 0} /><span>{w}</span></label>)}</div></fieldset>
      <fieldset className="ct-set"><legend className="ct-lab">{t.contact.topicLabel}</legend><div className="ct-chips">{t.contact.topics.map((w, i) => <label key={w}><input type="radio" name="topic" value={w} defaultChecked={i === 0} /><span>{w}</span></label>)}</div></fieldset>
      <fieldset className="ct-set"><legend className="ct-lab">{t.contact.whenLabel}</legend><div className="ct-chips">{t.contact.when.map((w, i) => <label key={w}><input type="radio" name="when" value={w} defaultChecked={i === 1} /><span>{w}</span></label>)}</div></fieldset>
      <label htmlFor="hcd-message" className="sr-only">{t.contact.message}</label><textarea required id="hcd-message" name="message" rows={5} placeholder={t.contact.message + " *"} className="hcd-input" />
      <label className="ct-ck"><input required type="checkbox" name="consent" /><span>{t.contact.consent}</span></label>
      <button className="cyber-button w-full bg-cyan-500 text-black py-4 rounded-xl font-bold" type="submit">{t.contact.submit}</button>
    </form></div></section>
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

// Image du robot gardien HCD (WebP intégré : aucun fichier à ajouter)
const ROBOT_SRC = "data:image/webp;base64,UklGRg6EAABXRUJQVlA4WAoAAAAQAAAAjwEAcAIAQUxQSAA3AAAB/yckSPD/eGtEpO4TsNy2sSTZSoDtRuf+F66a6q7M7Osvov8ToF+vndkrwnYeb6DOgG3zDvSrsx80UkzUOrEjzl55EhGtxAmwybemm/BaGJy56bBXImw7My1vUDmHsDNmzizb+Rz2IVXYvPKE5xKnYri9QYedMa4BOxR2RQVr16bjsCPusEnYjrNXkhIPsMVuN33g2ie4c7wBzaqJxDuhLqzMW9U7KJvIKwJ1dL2yATpoAeCqDsWSerLgNnqRttoCsn1BK2xoVCt04d9BVEkSV/WJyiEiowujRAR0EaQkRaSaAnwhEZE0Yhg/lv4fFFiSAscbqC2AxNglYhIBZ5dzhT22aw5cdp3BddXiA3a99LTK44J9b3X25I6fIYVx20aOLPXf9SZffEfEBOTGFgHLAC8Sj5kIR1yu2nH6Dll5fIEM3Cs9lg3VFoBNpn/Lku3XIaWxlbOMTM05y0LTOh1JkhxJknrd7f+/e3CMyOyepRA1ETEB3rBtW+a22bbtOM5rQCOwJIslW6bYTgMNNA6Vk5SZmXOXmRluLKQ301NmZm6YGRo7ccAsW2gxzsx1nsePkTXXJTmV719PREwALlrbjk2SdD3v+/1/RLJso23btm3b3ce2Mae9emzbdtlMIyISYf/f996DRqwV77fizrOImABf/v/y/5f/fbttvw1ERXwAcQSzE37qggFoYFGVsJ4qsObxp61vb/QS7+679c55uhS+E9j4qmc/sY1j28jP7thOl8Nzqpz5H/0GhIAApgp87A1n04bhJAOfMTNvKizRgvDQz754SNhN4IJ7zcfeqL5wyVuuQOE1pfaLQ+bNLIkUHQ97CW6XrW2kWRJfQFaLA+VUKMoXRNjMcIpoOlAYJ1ymGMtQhQOSx2R2guUZdIQcxnXY8gCmCH8pu2bdcilx1x9EsZe7e6cGlmukyZlwl+PnLGOD/yomb6lun9SwfIDpayJ5i6+LsZyD/g+Ns5RT5pXlJUcvS8la3zC/vAj6ZbKvlJNmvC0zc/MXELZyvMLKLHfTZ2hsJbmbzC87r39NhKkiu/h802VH9+inkUxlnENgBY69FJkqRI/BVkDoOQNTqXVdbNFKiKseoGQp2JEzVmIZ3BdPKRexIqLLLwtZKkQ7WJmJSwddGEpCfQOyQq7ehaOVbetXSJQL70cYClqzgRWqqzOGFjrwskJie5cNZW49wsqM8vJXjQylXlmpEc/73fen5CZXfuGrg1shRNv9woNL9pLysh+tE1kpNMovwMziPu9iYeWGwkzC+hpzrFyRrlUyU2tkrKTBnwRmVq7UeOWU5p9/FT99oi+zYrrBn30TQz94wR/MrxA4TNP6KXP4P4UVGswg/Bx0ouxsZcC/WcrC8AQrpsXRpoeHWKGxdqep5m/BVkQX10wgQ2HsNlkRYs9acpWwQg+S8dQN+zSsAOWVP6KzFDp3GyuBOHB3FEuZ81cgK0DcuhB4OpY/H3Vh+bH+o8DVytdCvOy8/isIVzl5uZVXwA/IuFq0cGfwy81mLyfZiohXWlhmcfR9MsYWuZewrCzwtLCW42XEy8q7n6eMs8UVduOXkdnkGYS1cLxgWcXRv7w3Y+6IJzlbNomXnCHcraHjXHSZRHvO/UuyFxI6zohlWQS7n0pg8YuzywMet10mow5ZFhds7wKLC0Cw9LrA54ZBSKeQM+EzhFLQOIXSIOF148BhNCQkJf4Buys33IOaT6LLTN4whdxmRt9P9+Pc5xrmfv9aEoYPwo++/Cev97L0G7+wH4rjQKT8i5P3qSffTcb1FkUX753358STI9mOXOmdl/+3T/z3zx9th77Lumsu89l9+3fDeBS2ItUoT9gl22nc01YdnL1D4boo7FCjWtHgkW12neNUCVVBnE9ync+fTIKFJ0R2HeKSgEu3taZT374eqS4454wuPCe+pTsJGBuE6SDEJBicd0a3xRMMeYRCkoAItvKBBnMSE4moPOJIQmILHwEgRj6m0j3CSKmYTJO2bgE7/N88reb39U8tfSq/6dw65BHFdGIYq04cn03aoiUe8pvHZ3tZ1PYslO99IdInIRo5lMzeo03ZmkXsukbCvIhBbJUbNPUIsnA5ksTMKLM1b3iV1grCohaCle0rND0igd8X1arK5RdHamKL9qpQNmGpgelnoo8UUQxNW3/YS/XxW2/ZBbhVmHLabPAsPejh7CODaAg0vPt5Z6hJdSZzf7jp20cJKqstIn5icRV493aiRwANgee+4XFNJOwdzF7/FCzIakuk867gqwjs3qgK6pwcvxSip33wQvCoJIJ5VZ72/qcKIqsrIl5pVOvtn1GE47rnue+/kGAqpBmMp7z7ArysrlB3n4YqzI88Acf2t70qQo5XPU+/mGCOtCUEnnRRAZXVFU8XbGmU7TeRXHTU7FvZ45JT1j6BYI5lKM7IP+s0YllNieZ/qdWYt7PlkBXL9iLc8cchb92AOZarxpz9rCyyikL5fXc1BL2l78XeBXvpcUh47o4IYRmLoDsakVUUbiHKB1lapYmF4S7keCPYVrywvLVMcwuraZW9rUK1ASW2D+E4vkpAHCYsd1HaTyWsnpCJy1uRKgDv/phzcnwxT3uMsjK7cogkJYiAYbJqQPs7xS9iQWUxY/RMVY6rooWz6lipYm4zS1dnJotELDGjqwY70hssmCIcO+jnQGW5iaqKJJaZO4yXlYIEDiN2LA0sKgrRms0XqBze06+gujoIcmA6Gzlg/PKzNkSLwMQ3Xwi6nMRlqNTIuSjS6iImMVa0L3KsLE983PCuVs1A5t1XbOmlcuwPHz0JdFUAXH/5fQcv/wJH+fNZ6GKYfXUNumxUAW1raaslYcfzgmNlq96HLFaIf/EM4uubWfvRB80wA0TMxr68BZXVARQ6ga0/w4RjxoHTO5eLaOCkJ1/Q2x1Hk4MPHpzcXLzu9nIVlBW0yUwOzxEW8U1WjutvPe99rzsNjwqVFixi9J++xOpQHESh6+sExxKjQP0+s+WgMae9419zLPma5xX9UsRCBBUcGFcDJHTlMbvxt/+EF2WpFhyXfWR1AKJl+W/KOZZu/KrklgOt73pNDvMiYCYiXveeM11agviX2ykVCAwNURG3KRHFrJmj2mDuW7jVAS5cXPA5qpFwCy414+InNhILSzb52aVhCU1cT6KCBj9EDI0b8RFJlzOTMbYqUP0gQtUhuuFqlZQca7bgHdWa3NCKLCJGN1Ooo86NgEe7qDRJxDyHWBU6LjFz1QG3kUnH0R+CCNWXM9EhAiCKm06GKmE6cacIumGRpEPU/zMNq4AM2/GaQGC4C01DedSskmzMLolAlGtnsqil8fMxFR6FpIBxxQGzv/4cp2GSAOa+lE1DNPdHLCEzrpgHcau/RaEeYj++Loo6SdXckXewClQKJBwuIHbJafx2knfhs9uDaPyjhVQRTO97a2lTGUlDfPd7cH/9OWYSY9NBs8TIvch8Ysq2i0NE9p8TVRWe/C9bS5YK2FOdl7/6MvRjycC6Ka9JudK5ZSwxLLy60ftXobpY+Lf/GSdoKirbN9lffxEP+CihwNYHXVLG84lJ3oUdp/qWD1LqQtB3fhfvUpF4bTt//Sl7TCwZpe3UOKkQPR5NAeEJfHh7obb2So8jXWEDq0C96ypCMqA7DiGJiOU2Iumc1PFmU3WkfjOaEtSuBhyfLZOweGseiiyZjaV04OS31nvqawipy2pA3G2Xq08Gkc25QLLZmFSV09+Oq5CQutG/GkD9uc/AJUPQW36vkshfq+IHVgUE3oslhPHn8Uwi3qWm6CNzk6PYakC0/tFmCQXt/w+0OssfaMxbSv3s7cZ9LqwGUP/KLeaSAf1mJoG6o919jfJXiMpVCKtCCTXvCiRsgWeIq0Lrxi99BvZXSNAD3yBeHeDs2ScnRXA3IEvT/Mh7z8KUvz6NyyYdq0QJdc/AJ4Ta89ElMfFlDRZhf3UEN301tlpAQ9vzzBLy4S+R6LFM7V8xcyCPXEET8owM6uqBjHylYJIM+KtjCcfQSIgVzMfYI9SCmiUSdPSdo6wiRLpQEjbn/1NZ1LQ0gOB3irvlzYI9Epns+ZaIJaGUdmWEVaTjaGtIiJivP6wBsBIPzhtH/u4+zhyR900FewTC7FtvjMWqKw1L54vK0WqCzK6uyCQZc3PXYCCxdJsjPPgPVniNfGvLPuLwCOTdq7/+osOECgMsGMTevnfEnqSRrCY0frhVEiLozj9rQEqZgvqGxqt2yvNevXD0TomUR6QLe351u1iFeBAVY3A21/FbLnnafG41IRyoj0ySIfD1iQjKBGt+9ti7sLfV6Z1w92tuCZg/Rlf6wdh6hmyiMgQHM33TcHCUrfsl91Jldal/asWSivZ/LY/3CK887ZbPy7mvD3mscf/5Ty/hgOBBEz0Zc3FtAcFz5dPePMe9F/1JwsaHbfOu++z8enR1USzVBUkGkR/6g2Vxvv2f3N/exodPmUXWZXNH7gw2/WvEgXDj7agXAs+pLQFG/+Xf2EPD2HVol0jj9t/ISS9cyKwutHWXD5aMmb7tPLM4yy/0U7ONPz/HiN5TOPM9UH7d3wjff85hWp73Q7pegJ7TjMpMXcMROlofhjA9ahf+oWhPdNGqAscTLSkwgd/0nDl1kL+XjS8TDk/wuI9SWnhP7cP27PtfPNvz7WND+lIeX7uIhbnDtNTuHESb7pfzdu+UizbOu1UFGn3fyknh3S17P8u1tevuzwSPHuCxb6Rc+6PZ15XrP3TP3VzykiioH8xdYosI5T5YN3MLNB6h+cwr6XhMWGU4zpqNLSFj5l3/QdgpbwRjwCOXUq55+A9dl/Ci7h8hf1PfTJHVC8gGhwDe4sOwcfoewqapmdxZVwYer6wyI35iPiHIf+KQzfx825MI6AxNDYSIn/DY9ua/u2nELnoSLJHoyVwECA0ZNwI1tq8Y1kTzXDK4n0eZW2WIdN5pPin3HPhD/l8AnJ6eNUQnr8+c759/4Y3KM6Wmm55DvSA0gSC050Mpplv2TUY0Pshj/GEetbEsqwsiXukSwzP/70/fUOYomqkXxhvlW5nmC/gQ0CFxJtZa+tKEythnhsbI6f4BOP0+GjrvoG5L7FYZqHuYkJRFPzv9a+bmJ/NKke+c+QR+J9sK9lw4b2ssMOoPARC66kyNvI6PQUduwS65nXwbsurgnowlFfThzAbuyBSHgfybdnNZ718+LiEQF2JnDKame2NRsc6aoMKGsrsNX9dyWJ5QE2Q9brUhOtBWgyRTaeXn6sHJCMbePn/q52t+d4eLUQmCFZsTs6hPoKaZhQXKhGkCTQ+xtXucArLaQP2f1xlJh+D+5TMjcw4X3fUznv/E/n+KI1wEhsxKa/SrcY4eHSdjNoBjy0OhuX6WDvWrDnTe5YMkpQ9elJuFjprSZ2ejrzTP7DUejjMmhsyLAz0DPXFrAyPYHiS0l0btiY0UxFYfIntbhaRt4Qkvhu5spu8yaX1raHMUDkYYBguKA0R/GANHuVDX1DGMjABsv0vOLhCQ1YfJxOWtSEKwvzVs64r5bdFefV6R0vYdokZFEVp6NLC7j00nLQgRwVWcOWvKalX7O8UnBjVPJTdwr2x4cweaO70cYLEu3ajoD1i4k/aTZ5WAlOZR1s5NKajYqsSOdCNJxa5jbkoC0g2Bs3NIBRArjgb9KXTfD2fklAxu7qj0zRXihzFiVqfKdy1OCvv9QzPPPMs7zNGaxdkxILrFHlHbPjvC2b0NDBMErp+j6y9mDMRudaLrdvuQ1KJBCcpgzgvHMuUTt0fpDSx32r2cvb7MEL6ukyM3c06/gLBKjXi7WWLezCneLVw7G2AJQNCv2++x+vNLRJhGzN5KY9tAhFutoNk+F5KqDCEaHpqKqKLdcRHRH8JZQwuFrSUMAeTuknTdp0zqqoULJwnJecd3/zGDr0IlD+lRiZvqH5Az6pBFxu4fo223cVRllULET9SSY+//fmvcAlVE2XaOoj/Ade80l0XAIBw4SEe5xOmqqxWVvy9iCdn07Z+8uWGexZcA2+lVZ5fsFzNisU0gXE/XlnnObo1XK7gDX3AhmaDXPwNmrSoLLkE9YiI9DEigxyQDnvssc27BTlvrdbWiYeNLTBIp20/qciTb0af+zilZt0sCTQ6ruFesPUtux+oFsS3bvCbzHaQqW6RXLdrdz3n3maMrKBAY2SkeY5251Qu5tyKJhHeTqWrx0ieehT9bz+SUo60pCEBxEsE4E121IH7Dk4NWZza1BUloW58I7X+RBt0JndtKDgLT+whAp2MVKzxuDdWHcGuNkPBF/dJ171E7/X5w6gKomz+EIXSdVHKrGFv7+gS8vQCXVOkT6IrvkLMfnA9N6/wB6I1kFgGyucAqVkLrBd6qiPn3jGPpdgzRq+I7C7fS1jyscm7Wx9TAURRhTQu6igFeBmEpVmZPI1LFUqNXHI+7t5xtPwib6uYH6MnopBcgkzNWswLFf8Cbk4pgjrteiZL43j6Zn+CS22c57QHYkps9TFaiE20IMSS2Mphx8X9sg1hAhel/+fKEkmjHen8EHnqQHbVX0jUC2zfGnnNrQxMQLedscUB9w5sueFotwM4rPj+EkmL0h3HNn6zm7DtYF02gF04MURfYOjsPp7Ruzg717RnHBUugV7k/QK6S6Hm7ymx5GHYUh3GbfQLUcBxtdRBnnkUjbyQemFT0R90N99u5Yw/TsQ9OXnuIwsnh/xGsboEAlYpgJJz7saA/Y3+TrNu6k3Uh0NJ1b4ltZPH/G1yY6OZDPaFcz4+n7bG30ZEZpu2COLCZBhBLs8gEYH6C3rRxHhjnhW4qW1iA0x+eYEPd+WMKmJnKxQDdVk6gvpBD9H1dGh8zau1ZeNz4DE0N/MSVxZABriIyPWkyOULu/w3aYwfljCJsP/lm6mzpJ6ytNjiwIxaOUPoBpmNk6nppypSkiZB5/CHaLrrkJ/z3zLoFrlkTqB+MsQVs9ptxzSlBFeHDr4D/NyAIPe17j1VyQTBB9EXfvJRr3+F8TZ4GhKaNUAMQXPWx3394SQYICjeNGvXEoHeh6TxTwAALYASA1i94Az4cFfpyN8rkUQ2AAKIg/MTI/DfhgFDSNdOoF1z5AbxOf3S/M6ov+Tf/OIoDzpjfRy+ajN9BCPKzx79wHqsu3T7KcgG6FfUCcyNimDt8pyPJj13aJg8Iyh56sj8IYLwtF6Sq0FnvxIUKbu8H4zYEJBQuwkhQL0YmQDGzmNUDEq4DEDacbJpEXHW5wgTdYO/tlPqZTu/CKk4veEmCHZeTTECeOIDqF7h3X4VxCUqiZYQNS54i6gd3e2cA3SSchj5Q3k+qn/obWLycTJTBJYQNYp4eFO7CAGNLMkDChiWmFdUL7DtEAJB8MoruhBHygRHVL/PNsgPEumqRJIiVgxQXKJ0sqHJG8QYWN5JeOYFcAGWa2gftu50ACE35pCJjxPWTqHJef1NUW2RdIRmxOBGyQRdB7YP+NlApdLggSUDb4kNZOHC8C9Fdd4tVQJmk7yF8YNhxT28f10WEdYSEAiOayPHOzf+cY9dgCZ10AqUF7LgW9PB+8Yt4epBExB4jSOmkc9Djmun3UY7pSPoQ4QN/Zq9ZiI9fIdP/S2wx07rEBvhQGEJUo+OX8S1cWEQsuw5JROwzgtc/fmP8Lw98o3TcUq4Q45h13WgisGgEBDrrmviOlc1q5KNbvPhjmSdR5eVZ5AMQQM+e9eF4ZMoXcWExodBikgQRBS+KSMSPLT4ehejWEY05dlQg4cUVMwDKKeVwPBK+gNoSerFExMyiH3B8z8r18ZmbR8WzxDqSnl9GfpCzSkHVgS/jwrGEDQmJ+SUMqfzQSm1C5pYhLbPUmsSmyfKDk9NjqS7mJz6AsuTNWCKwTMKQqm9rKhOiz+BYeiDZ4DByhMAtqdQkuAdaVKpoTwhW8KTKGxco9TDiS1GWLLSdYEFv/aVEPYP+4gbHksXnapFEEkeQKfjCXKgWpgffKbo0zOVJWPO4Mh//bD2C/NOQY+lCW2NC0R1GpkisUGphbBeqzmcTggGu7AYvpJrCqS6WpQntjUgSYn0P8oSU3U8g10LttCaqAHUk3K1hSuHisxW1ENp6qLpASETsa5En4Iokqml2LrI0oQsvScBKwZTCY6mp9FKl0YuQpDjYhSngLFQPYweyNIhJehlfXkBFheZckCUZPUgiYj/JE+J33I+oB+RcoIoGkh5iyzKiqo1tyNJcF5KIOEC44vSddck6qpRakl7ClHP6rrqYLU3I9iJJqOEY8gRdqUv1Lk+yQYfLbWnC5ghJhLVlX+RUF5WlqHMShETF9CTyRGYX6jLtsWNI8GU6NBmYPeYK5pbqMhNzbNv0+POsVi2hFJiyP0YrqCYix1A23Xjtzd880yQRMbua5QkbHaWiJuNEi7nwo71NgWd+hITX28CUsbcmcAi3iOCve6HPQUtS+5ErcISoh7D3GER88nHBISS9gi3jJqp6J7oYIbMFAUkmdKcvcEcX9ZBwcAkSajYgJBzxd8gVcfya6GphOrKAHAOhZwsJl7hlT/girR1EtfDupoyyRKW7GUlEfG8p2ULSX5SoBVxFZilAwWMJlHzHb0bBF+HkW+tNjguWWbiPsDTH82aIq1Hbjp5IxphiD50U9PggowclXhoRr5UorqJIbyXhTLV/+Ih3x4k/olYFjqd84+jSrLv1FWSs6fzZN+SQ44C58teoXvRy3xGWppuuymEMEUQyf36cd8cDPRSLiYAsxfGhN3ldkrb6Q1yhyjGf+keT4wD8KxiVoks5OVBlV/6rwZYuytQC4q8+N+iKM3fw9jqMvIsyIEsoaVW6zhRCx2W33rl7xgTQGla+0Hl1o4n0337nfV9rRxaLOIlqW/0u4QhBf/4cAOG4fMOzJ2URk2xVsIIlnd9xaylCWFSOE7aIgc+ce5tWiK9di1QhDpA8ce4NwQmAchw1o7Kce8J1LO4D1S9jSVH96XM4fu+8cDpUCM31VYnDhCPQ0PPBiyIkZDYfT6b7IkNK9//zLWoV0NFcVWIZU4rRFJnS+12T44bNv/OXGS/xOGJUCk21yNIscwJ5AlEP8B6CHjeC/vI104CzwDE9CWZ8KSLW9HiE46ZZOO+uyJtxTKGTWJZmzEwiW4CTd1Caekhwr8IHY6k5jGpHwpr6ehH1QOV5Gliq0YtUNb2GfCFsGJKoCRseiy4F8pxYdbwURU3wPHFpgU0mVS0NUvFFxBfpclWMU1myECRgSzDxsUDT+SLDd6issqU+1iXA10qZsliwYCImEmf4FQq2FLicqAvUFVhq0MvfPZCZEBUFlOn6o78T4Y0rqW45XhJB/uf8J5778b6Zu655QfvYV3/Y0ZcI+eJ4LDTVLQ1TgMYzMmR21HEC3lgoVwHqVAEFVJ2GO6w2sFCqqlJUQIUTnpYpH0F1MQ4fxRI4cWpEVFasZw1y4sYVt24quS7qt7/0RA48G0VdUD7owombUP9KS1RW6D7b9ESN2vYu6jva9lyybTi7EKI6wZXRuUZoI1Chq5sSpvFsROoD4wNcq4xh9UlcsN02wgzH4cKBBdsYB4Orj5hYD9nmIVFVaFIZ10rNXaE+XftKGtso/2jVCWXfMLCt45xZqTJeXyP7hkh+1LQbZOlZQoF7r4xkHGXbPYOyIYakJknpq8g4V3nbYiobsTwliaD/LxLezf7Hq06Efi6T+z8ypz4V5WWTWHXe/fEFTZgHrvm3KBvwlv8l9SvuC1Rvsr4P7yovue22i3BVCZ948PbHZTKRcy4Zsbp3XeyzCYj9/OevJBnH8Qw7Z0sdSfZstaO9KElr+MbrAKQq5DHP1xtJzrnU5oJVWAALAQgVIZ61C3FJaei9Y405R6UdywB8qf1H5yi9gwWVClEQVUArNLJ7G5DkWm7cyjEFQuwNpMJl9Tmyb1Au/O0CBswNwvjDB0pYfwlg77cuQElc7bGf35arrbBpQyMn4AGzkd/bHmEclNcNYwRufdssv3zSaw5T/tBBymW+DkKqNTt+2GES9Dev83znyS/bQ/8HpijF8qVhEzg3o49djxDYvzew/8iIx1FmeIyztZZUM+W4Iyhw757Aw1dfOU35tsPsgXUxjnWznEosGP21dYxmMoJrnmZ4hs11eUkl8tsAhF21kM8UjhAKEQv3cOrOMe9kai5AQOl3QuQNaDyAP0jXSQuaiuPRGECfGaEcl2iLx6jfy45zhmGdbNNpFc4GIzAq6wTdST4jko71UDk/rFQqtdNDTB4lemZqnCPulE4UY3Z3HjAD1o6RPeTrTzWXhsTNJyOYTMWLgdVN0nSkmP0gY87JyKvVAOYGIgAzyBfpGAic5ywNVzp1AwJMFMWwCtkIdSNj/DLbnVPDlzWAsXtSQKyxAzob0Ml9dOdSUZprDDx/GXXCuoIHWo/QODDJP+4eOifvfo0BxEKliyAD9XKAHiXdRxELEBuQESJwfUQNB7j7spx8I65zFwrG3WZgmEH5AJniQ/S2Wirag4DRX1bDiCdg/TSusJOlx5N94zivaAKwhzJEVHYoTPZRs8FrGrVnouDowwDKA7AhNloeRC9k6BuxBlusjzYYJghk+qBniGy3uTRcD4Awv0iwCOoOxeR2waMJ56xjroS5+XFaK4pFyGWgcyhmHZpCaGhFMImHJAAGEIXAuuIEFycZh82YAXFMDBGTI9BRMHRwjnW45DT0OgSY7XNBcGIGLaUSdWODPIbkG+VUBkcJDE8IYIhiOnqUrYPTdDhLzoWeyABKs2LGpC/vBx9P0+tHOGu3fIP1ks1gDI27MigGiCjZ0ZiW2jg5ZQOLmBeMoRIeGhsH0LFRxi7usm3CWqG5DqFY0lZKM0LF7BRexmlr8pqYUAAwZg5HXogIDnLRGI3uCLvObcM1Wu6dtAfKBIZmojbmZ8QAnZlgI/vxXkhc6SYARAJguAWgPEl7837yNmyr5W5fam4wwQILRBGLRhmiMMDaNUESC9lOpOJIMAHBjRhWGqEpP8TwErJt6HJBQZgUmpmZl0XmZ2kQR13eSC6qYdFxI4DhVcjnJ6F5qnAByTWQp9SPCf0iXYxORgbG1BidWsSEFJ0u5iArRGgcKNQdgc6hlnFs6+ghsx0VIohxLiCAc/j4IHXNSFLqmzqRCnV+Q45R3PA4lGehZbxwce5cA4HMWhZizNjI0Gh2bIjAxBC13Z6UDTBjBjMYJSiQnYD24REF4yoWGJrDieYoxeJjIDZcztKqFMehYB4cBINoaAYfNaSwTezWI8JczKStK3B03okD3DR1PaX0jOkRtjprrIiGxsHNF9lQnufiHQrTgIBxpEifBJg3NzuMmygdRo3lsG8Ppr6L0hGsXMbHBDYVJ4nAumrDEV3WVEMf5stIWfpxawwkJeFIDpCYME92eJKx8bFRcqHBugZM7s3QYWc0Mo8xB8WQQXvm8aU0RICiIWq9TPVrrHMENzxNa++qdxzG1P4sgQwcoCz9cGR+tExrK7MTWHKAcEeGGMkTPCb7UBf309zeIdlGbAqYH44Qulg4IsHNQN/CwQVqW1AlRVVgdJYm39hKPK2BFprW+v1k6i/l8FLINBqOEhg+NE9EJ/6gi90AWDQsdDdQjtPwMcaD43RLJktpyFncSdQSRlnT0SLh2wjoK5ZZ57o5OiUizhgv6hhd2xked5ZUcBOD6Ox0hhA3tjHi8GvykGUSbR4hbGtEGLvmA/MNj6Lfi+lwmZH50j7ifEVICjIOGe8fpb6roZPxIHFDLXRm9sHWcRrkm2HUBo7M0lwHd8xivjNLe21phM7tlGKS15kxGJyOcdkow4AZBnRl+wIX7GSyJNfALNnioawju6Wd+WAudEN3oTTHyQ2MLkTJSXEeBsuD1LfW1HBXkLilCXpy88PkgyVl1/jMUIn+cTlM00nCAZDyOmjKLBwgCAfMkjPXD0dKh3A164UyYq2NRld2doCOMaboXIOUAn2DsodM2yKWa4f6rD+CCUVSQGah3xZwXVnYD2Qj6IpmBqjNrCLbuNkSI1PuKNEOhvo0+IZmrKuGo0Riu/HJqQiMRAuenlZmxxEaiZHcwgAxWsO4ZhRLorScyuigI+46idCUkeEZkXBQQnLgoMMOFqlZR/AY6xBqzisNYWn9IMU1rrRtDXW50gFaNuBLAq4GoUCxCMyLpVBeDwX6PB3b2XskMuoBqWEYx9JUto3YemhvLB1EPfdPOWjNeqFXpmdg36EoJOfrW2BtYW6ATVsYm9KQaYdAKwNlpawFrrXcZljbEOYx4SBB2OIwuqKRMShqIHEJa1qhp3bhIJtqmY+V7Hoc9FIyYXmiKa5BIsirThcd3E4scgpAjc4V4aEFUvAVdVE8TXstR8pqmR4OTNLuRmZhH8K06ptPg9YGmxgVI2CqmxFjk88NwN6iSyEUmqA1Xxokk2GIYPlO7h6hqbGvCCPfYLk24lydxXPowkOKWIH9g/SaTGAPeUsOMi6ELWvK9xCMacSvdwwXaVk7NQo3Ct80NBiSk7kJdGhG8Z1b2HcIgo5gw5qCsDYXhA4A4QBGXjmyj1zEQZiQXKO2EYT1mclhGFww8d15HpqmprHcAhEpCusQYwN75zPiBwTrzdE/QFtTuR+msa2yDjM2RsVBGJgTDac1sjvQ3Bo9Cm0rS3JQC9DA/ByUDjqhm3hwhromH7O6L+QaYRMakQmZ4YpIALt/lMam+laISFFkI2Z0yswc+BjYwGzfFJqTbsZ3lfBNHRNHOcvpBAx4kFMpH56FYmtdwKehupFIOZPRceiLEeoozRyEDdoApxdcq3Ry8AG6EAdDkZm0Mjs8TFNDT3ugR1MAz+6D1LaOjcG8qc83Ux48CtlcD5wXrpFQ2870JNrkG6DNC7kG+sIsUZS3QK2lIa1MFWluk8PQVxaTLP3zGejpboUzbIOvzTN5gPqehXXQENS3nMpAMQ/5bRIopjV+EzUFDsGhkvr29Yy5sRmKDjgX64a9FFqtAGvzwXLt9MVHoKcdpT2yFIjxe6hv8kUomfiWboas5Gl+dIOnU5hG44619A2Syde3QZ0zay9wKExA7lEoa9KQALJAzebyIVBV4pgJHR2kvhajK9hWBFuwqJsctOehzTiCA9eNEJsmJnFXLboPnBgMxUJTLUdCMEIzgUsi2cbA9cW0FlqhEAlrJBwlQEsD4EjRChHaB705g5YIMo5ZE2HrOowduFaso4n8oSJlzUHZK5sRBVgfAbMhBYKhc8NsiDbAxixshAMmSqYWoZNtyEQMxo6WrmZoy0MP0+ME6M5i9JXTANxMP3my4BAiKOvUGNlGBGFcYcwmqVUP9VmjxNigGnRlAEeaAhLP0ZXxUK9GA+UFnZ+hrgfFt0Y5ZlNxhNaaACFE9DIzERnWmwUsDSkHxALrcwE6s9DN/KSi5NZwItdkcIyCn6AQGZhBLeqCh7wCgiVmrm8WmT5CDUBsgkcUhGwjQtgGBKw8zHx9wVt73UJLA2PDUYFK4wCaGIhQKB/BrfPQmzXxLJ5vxNhTim0AL3la60VwjijCYjZgVC6QaqC1YRbJG2RVpRtDRDADCr4VockmqIsADB+YUCsBWIYRQgphP2U3QHZdDMEjjQyMW1MHIsCsbcyNTtAVBlEqxbc10e/CRgzAYlKdp6VhFgwsu85LjBkiLHpEMk2Ijo6TqXH01C9CPksENQDGoQedTy6EQ9S1HyrTBGgtIoAYizfY1s0XWVu/Bzk6qYbiAyaWr4CFGbXkYIEoK7B+CvBUim/uQMDYj1wTGKF+zTyuPaZSlYBtrDAmpl0KZnth/dg8XQcQ3CKYOsB09bhz9pKrEWQNgITOZg74tjUIwIMLQgr0wTmD08SO4NZ7WaQmMkA1wrbGKLXd/bhIKxAhEDkA4SFCGjI0hRst0pxHUKmQUJMLgjExneWbMaN5Ftc2waKC89vWISC2C5+GG+7n7IzSMWnC4iKtAMb+yVxc4+VW4RQXMzuJoQBCXYFKOSQhBcx7OqND1NYKIEJly2LTaw221dkJNk9NQoYl1uIFZGZKSDFkBx9izem70flRUBbVtRXCkSLfyNwRchHkZhYJsI8eAgQemFBLAQlDZHLTtNVOwXpfobplsUMU25jMjvCYmkDDBIbSJgQ6EfDcO+ZSibmLTOc82XgIVNRApAUBDTdF6xs3fT/1uUmmZqjMAYWzURD2mJCml36vj+mjvjALCJW2lsr4UC62QWyA2g3jtE1iKAZoE4ArPyQ+nej2CbbmIV86ltV1A8b08STfxOyK3fpADccO+TYEk6k7XZwKbvp22sdhzWCFgPr2DIKxv8W4QYZmWNuPHUSRiri3tYKBgcjSsfIAj8ouoIMQANRqskDgloUwjs/eO0nbWprqEMAg3mwG8ECZlCX+C9Gpk3SVoccL6MKZ9SbAg5JxkIUhejoojKIIQLxdDIwbgk/Jy0NzbuM0NgAFUyA4wCIOYZ3APaybwKYNDINyJwGE/VhKQfaO68YhNg8X8eoMZAseGDmSinOyvM06ttM0V4SooqEWIUQHhjPFlKQmf5R1WyjMBSwEsGwLYDI52zhHpOEfLW6g46NZ+Mqj++AfJlCw8o7bJSVquZtcgS3z80T1WaPYkEcweQjniqy5yUJk5LcqbK0FtoGgtvXLv/5fl5I0xVZTT++31vDU66SD3l8FHMqmHWMK2zjeb0VDwAAzEQwBxGc/8N9IGkL77jeZQqbX0bAdqN0EIGz/9I+HEb75RyvHAAKIAEJlEEHTcbzUggIEMEPETKm0+FXPLMk1yik7zSqqVg2fxpHOC837CgVRQJRKMxjHt0L7B34WrKqgD33jfoR0NfpixlVULRr90d9EsQ0KTbFYdZeVkZCSULjkK1adye1X3/TGJeQbpFB7SEIV5qOXfy2HpQTub55Qwqp7/Y4P412Vd88L1QZ31Z98idTlro7DEqow8+/4TtY7jmd4saoQZouanht/V1Gofn7UZ+eINt9jRoKe78xJWsr+ObEERB8iGyfDB6xEkiG67+dpiRT2YiTo+U0k40jhxhAngskXfJSOkzdhJOp4Gtk2yhPMWzJl/eG3NR3kRvXJeH4tGts4Pm5xQpbZ81YkDaF7xFky5k5cQnKNcBZJi53UmI7ymBYSFn/aAwjXIJ2JYWwgVeFcfELAU5FpJC6sQZKCNWl1ESc3xLUWzU1jyU2mA5KccLVtMNtD4sKBtEJyxrRv4F4koSB7J7A0jEP4pGCvb4yrQ2J2w4SmtNcssbKH8M3OBwnJOPkpSpqBKwMJm1u/HrmGiI9bOZHAg7nfka7yPeJkuvibYYRtRJpvtZCAWfnJJ/uUnJxVDpaI8nPI+DbiHWYJYPznNS4lIn4qPomOfyDwrfLYvqBJYDJoUUpOznKWQNH8Q1L2jbJpwLwkQ+l2NBVxfEdCAorlT5N84/QHVjaSNR3frpqG8jmMRGPH62lc43hTKIek8PKfpKGcN6cJFa7flcMzQtNB85YYUfEkNDFxmd+bJ2n9Oskzjpet90ryln18CurPuDgmafHqB5RkmcBjjDQDL68xSQpekZHE6NITsIyEwlkiacD2Zp9YyL6AFJRf13ThGDZvJ6WmRpIW665LI+sRZ8gza3JxKhLXNCMJOS5oCikE51yKZ1VIWYTkIyFN6ULTrGgj3WhNo+lZCqmHZYzJorOU8uZx7VxZSDW42m0qpJ3dhqUmt6lLLdw2OYql1Lptfoa0z3SbamoXI68tw5ZTjeE2s/9bMEb7sZRar4EZ6QaXu20Z7jzlUOymqZldlJnU5DUcR7GUhmYDR9pXI7NZasLt6fndpRcbJ0sZh5CUpI0bWgpmSTcY301sTHApnaU0JRg/XWy08LSlpg6zu9RIXjMOoSmp9RrMkvb42YTXNL2z3Ja+WswuqRFuK1lqZjf2eUmreA2EtGO729KOMriI8JqlBBTMHklqdh+OUwuvGcNlLKXWaxAJ6RbOJ7xmpCxO51RjazdJLbxmlPZhKdndSqQdbkNSCi6jM1v6gdslNbeL34/9nwJWIu1wG5JScNmwhNfSD9yuqfl99v8YlIPY/ymAI+0it1lKiYt2nlqA7Y3botSKvCb0YyltXpkGxkm7aLM0tolSCp23k9gMwT7bWEow1rBJF22zDLVZsm0svU0r0xj9ZCyl2Cy+NVJv3bYMzzvFIL+ZpQSt14yBMSwlu4dA2o3bVNPS1IZpSnKNyeGRdJSm96INmkNSiXCNm7nbLI2iaxdjY4yDpikoZleQZTCuEUlD8XerDRs0jFoKTC5i2sAfRrDklGb/KLqNCXL7Q6RQdP1CkmfM9f1ZfXIl/fjuVDbGZOr3aRDXKONa+fKgWlJdvuErSWyw8JtycuXJ36W1jeMFVkrILFyEIzGnvzeflD//XSRsK45vUk7Ei74VR/LKuUe8JRPkQ+cX4yBa93uSNOGz4kgz4lIpJWI+er6wrtDwz2NWVeCaf7wiklTErfkjZavOgvs84Z73nfSR2GxpRvnSq2KQNBDq/iQkedkHzKNc8N23ehGqXzjwL91oGqrPls+MY0szmX3vV0g4V9kwuCFHkibYrzJOklP0nD2X/UWoZs8/De3Euo432kKwJLBQLJ2DS0x5xt3/83ePJtHDn2sI57zEvA9WnRmxTWxEk1JaDxrl2Kozr6r3kH2j0vSHSIVkF94sSnLbJ0suEhItj/6e5BsE9+xPXrmrXIXJ0QcGd51Pikrzbit7b9UFw+nzZOMg/N3Fpz1l2GxJgQfPnwSXAqqPu8s5IdGp394R4RwkEz0wJ8bSvfv+a8WRcv3Fl/7LPcGWZnLt3btuGBB41wa/RaDaOHrV96KUlK++d8cDEpbm3T9+DAi8K/zPgFpVXu85XyQdJOP3Ua1RfvkvNTCvG/x/Gqg+6AtwKUXhB4RqMJnZ1p/s455pJGkXISkF90akKvF1ryfMI9SvEUnA5BwhXQ2Pf0JwVYE9JYt5lfYmkhTqCrGkIjzFGdWLnLqhS+5ZuetJUmxNL2EqTUuSil2Pe0QPDiRitn/WWSoQEgE85tXcQh+WgMi1pO6TEWLvSAT8CanOmPs9lo5xeyIWMYSMIzGdL3rcKAl6/eFODan4zMde5UIS9vCdGFeov/QLL1qrCVi08C+kK2X/vc4pLAG5YyIbhye/bSNxsOrM4nft1JCGQ057xSFP9SaTl+HcXAOxqpCgvv8rzkhePC0v/eTpThLw+i93OrnG0VGDKokGIiQNuOj1jcSB6kN03ec1YFrHgyGQtNh7W70mNuX8LoJTqg+650XzmGlECg+oJaa+540kvgdPECFJCa2XKCdqHa8nTbVLzZJ6/JFgJCu25uXhRI1Iwy5NQ6TlFNNkRDoPOhJXu+Sc4DwT8TwLkobVnURCjs9ISE7i3GsQzzj+IQTSjPU0JBFhfb9acihn5eKwDO5GI+U8ySrPNSNFZ2d1YBmhMJOSUE9IJOLbwacBecGyQuNsSsYYmoRIdpeFVIwNJ2aUs8smqQjTJCp0HEgJ1pyYERpnzVJx8UOEJJQzplKbPDEDpYyQZtCBy9UqrAqxZlKWsP/EjFHcfYalATcvUClIWJJxJNdiaZgcnUeOQct7toY0Ar9tiaZLQomqHaTio5snoi4AuUXs98+UNCI+X84MTjkO2L2XCbaYYTrgWkIa8KcSPzF3ltgbw7BDAL2py4UUoJNj3vlk5Bhgbt/QyZaCRWN3dupJQRmlpoAAvYh+psYwzGxmbWYzxqyZIDLv9x0mXQMzKOvdr16CQIj+cAYpCnXfzoSpAjr4rUPjUghFSq1WUqRQImT9yI0dm7GNjc08zWCuc59GeyiX422nvXoWSUUAM4Xf/V3WqDQqa361HksOsts45lU3DQogfmKDpkWEgooUpRK69EOzY9hmHnt4PIY5l2lej9EwGeavYkfXq1uBlDAQpvZde3PJLQYIpTB4v4Q0CCAk1ned3QU/MWih5WxyDRMSIUnJKulHZH+6bRgWT2ter2nu81pMqBRM0LDt1Iu3QUBJ1Uzh4N4/jpBzsSAYqC+H3k2PwySVyqAw9f4jHkww0ORsmvZhOq75dJBCpS7//0h8e94ZljXfdbdzl2OKIZYZedmT8piJkKaZwlz/5YfnsjlAwRCYXbP2gmbSN1Ns5LbfT4QSYhwz72aNXPOdW8uZj9Dx/4/D8y2MbTJt0Ys1rR0dY4m9sWi5/QxiVVI1Uxi9Yv9IyEaAiAkI5p6wKQ9mmo6ZYruuuW8oqxzTlq1Xzct1jNZ3QLvwoYj+/YGY22PIat5sWeu4RoMOExNMMC03NQeUFC2oULr2gQcnMlkxEIRFSx3vBAwV0rTgKO38xf1eoxBMQAyRWGvtwFrDjvu0T412iw7/98Pweo5I7k1rWu65dhkTTAJiYGJ1EQaYmNgxrEIWUdj5l5sfcjmHIYAgBEHKO/AqQppmKIduu26n5bCAGWIIMJo152ituQ5rWcfI2miWWco9P6RFoiJZao3ElhjZBzEWN4F4Lh/aSfHovX+8xkvBzAQxAQTEQLeZYKl4Bwd/+OsplxWPGYYJYoLNOZj7sJjMfQceLY+xrfkhDkKhkhRpfaxFyAwwwRCzaPL9w9RqqF0fxHpzIdtr4tfVmNU0BIvkxz+amq0XDBAA4dhWXyuAiQWQUCGAAAJBhZnf3HLVYL1aAKNCTExMpB3vzn0WyzZjM2Z+9HOP4IOkJAIMMzHDsLEyyebWestzqDZSryYsLiZLyNUHIRJESbb4ta/dlcnkYgwMMDBBTLAxjDFsxphfgSKLSIWYAFIRAkAUDOBYSw5Nm73YxqzPbgTfWwO1az3aqSHfFvTmn1zzIJlgxjGNE79SYSxrMWSthGyTyf2gBE6siwACCCBA8CzVBePEvwCymBn/3/9f/vc+VlA4IOhMAABQCgGdASqQAXECPj0ejESiIaER+dzEIAPEsrdwuvcQDOUzF/XdmnI/nn9D+a/s78c9nvuv7x5pesLqX/ree35Z+p/7b+4fvN/lvnp/sfVT/Xf9d/4f8B8A39O/u3/H/xHrg/sj7nv3J9QX9M/yX/d/y3um/5X/s/473OfsZ/xv8N/m//Z9AH8q/tHq+f8T2Lf7j/sv/t7g38m/rX/B/PX40P28+DH+uf7n9t/gV/on+F/8/58f/H6AP/j6gH/E///sAeov1k/l34J/rn80vi/69/ePx5/cz1l/GfnP7t/eP2q/wn/w+eb7oy/9h+qz8g+6/6H++fkR76f9Pw1+QX+X6gv5R/NP8R+af+F/d/3X/8zwIt//2n/P9RT2G+nf6T+9/vD/kfcD+K/4f+U9Vv0D+6f833Af4//VP8x/g/3u/zXzv/yvDK+s/6H/v/6r4B/4n/XP9V/lP8X/4/8b///tj/rv+3/tv9T/6v977ifzr/G/9H/S/vR/o//////0H/kP9I/1v9//zP/s/zP///9/3e+yr9uf/R7i/6u/eqOj4LrZUMhASodbKhkICVDrZUMhASodbKhkICVDrV4tJTSAKxIkCjzvsfSzmcCKXadlUMhASodbKhE4REBpif2D3RUeZ3qosNe8T8Q5fKDoaKWcD9wXbHCAlQ6nnR7YpJET3X7VdfBFzebcJ/Md/sznMLJ63BoqHWyoZCAlQ61jvAiH2uYSquepNIYc6xOOODn+jA7EDW1J87gvpML4H7gu2OEBKLNCPi7ymg0ryHWZwk0GeZaMa9WdxFF1sqGQgIqePBvTUlcyoQElcVI/O57sAlnr0VNWl5tJkJDIQEqHWyKqd4ZbLjCxazkte8jB9bzGdzYqnXdADfC7CD/4hJz6jxapzdM0k/V+eXTEQCD02S63UvbwXoWMLJk8lCh+p8D9wR/Oiq3DfaRQ52SPNgJEkkbUMPxGk9YjqodT+wMdyhZxIzt63RTL+uZhzFcMwTDfGUV58fNhAkWzyNvVZsnq5WklK/mpo1yiHmObzjLrZUMg7HSfb3eTk+yp5IxW/ql73cr7TFMXKdiAlImEaQYDDeW3mG35qH4aYUIPdJbdELepgWY38QxGXf87FAOIPHyfhM577L/IGrvtZlg0dqHWyQ388Dp4w5fbjLd4gU7EXMTxGz9lRAOvEDqR5gRBj6ZlyYZECSPYuNCJu9gcrL6/s42zSdoVQlB73jPGUJ4qMy+Ib4eNtQDacGjtQ62U1a1iQZUxhAm/2JQ4nEj0GZl53ekGu79zSYgYxt+52WSEglzw8AFhy/V1wNAnvfReWDhkx8yhyJi3QisfAyFaAjjTpp+4NMSeuPCkdlUMg/+zEasEsvkNQpikD5dW+Cl0mPEIyvj8sqqUUuL8SWEZtfjFMk3jYtwAR9lqwJE2KwTLuQ/ydamS1FdjhASodbJDuz7V2KVYpDveJwF3+1CqNXVAo7UER+foU99T3VziSw0IYmRHg9byxr7TjObsmS3Bm0LtjhASodT3rvMzwaJ0CoMkKeI2OzNuWAQ3vAEW8X3pshow3ETZzmx81YflMd3MiXIYsQ1A9qMD2mF8D9wXbGj660Mb9rD1OVb5gXc6Fi6xEBVbo+WJcpAyf7TkjjLXDxjsKDHSW7zZkiLqEgZbsnmrJ3KhkICVDrVymrAfl5PayVHI555kAkgNRZwQT+0BkjWpcnHwlf9iEMD8ZXgAutlQyEBKNLCVQDgtMxXzJybllZVA2q3ZGucM6f7fF6KUNqs9DMc4xXj8nuSq486ShaE4fuC7Y4QEo36lZ/F6Ta0y5ZljJ6yS1hX22nx8GmoNcWjzhQ/BZBaU66FTng4EmSiyDSBn6zktPSIpLQQhniqi69yZwgJUOtlQxBfVu6YZ2gxjGbXA+zZv1nP0KNvEeN34d0FYXvqMSSTnkyKeDjcICVDrZUMf7A4/olYcY2SZCDXdgeJI9bMHlu5rtwjY9dMs/TaXmu/nsL4H7gu2OD/5b/4HklF+gkPJ0OKRfDeMQeFXk8J8qT+mLpmB593MkbY4QEqHWyoYh1pX1cY0fjNZAgZCCAxd0DboxJifg+A2i25bIy62VDIQEqHWqrjuVK2fvWmgHcTMeEkAsru6dybwjWaDif+x7M5cXGESOyqGQgJUOtVNRh9pMfdDN2LHr1CsOgSzUPfPTbNYn0Wz4JMQyN5CpwP3BdscICVATpLcxzJGIAqmZUIOzZ+vUfJNEijW59ufI9jALO7bUWGice2C62VDIQEqG/z+FhQfOT7DiLEjZRXv+7YquiFiF+1Kzx87/EOP30LC+kbBkZpscICVDrZUMfwaDPkMfwd0h7AFlzeX3c+t6lENYlU7HK9kqO5Kn+urBj5Z0jamF8D9wXbHB/9pPDHkV2DzG52UGXnH5FiLUIJn9wXbHCAlQ6quVGmzgGfJ4xVVYhbX2CG4NHHCAlQ62VDIO+4ToNFyv7331rL2ttC7Y4QEqHWymn8LqrNTlp1UGD80t96tqNh0KlzglglQ62VDIQEo12hB6sI3fc25CkQGfiHzlEGrbGkZHjWhhsvwBsD9wXbHCAlQNKUgsStzJ6Tn8odGaehzbXyH6bLBEYwLrLY7BcI20ctcifBdbKhkICVA0kdJXCcB2ivQ96BH3kTcme+HCgknLg3MWSl1e5FCcVq1R5vc9xUk8D9wXbHCAlQFV8Kzklnbw010bd3VjyI/Gv+tyEFZXz1DN06KVwD991WKFBzd7Hq9eHWyoZCAlQ3+y0BZsD5mpd2Ups3u/+EfPT2djL9ITUcy/HnWKNY5sLvgk1lXr3VRZOgJUOtlQyEBGX0QrjftphfA/cF2xwgJUOtlQyEBKGAA/v6y1AAAHH+ScklXD8Pb2fnkmJB/U/2sL0VTnN8yfNfUFDl5D0hMDX0Qln5wxaGHvNZiOFZF3+037aF6tdsBE79K+UP/sa75kDmn/bHhgb0fP1IuLAKxqJV5Gf+ehBLSf5K2ta0Op0misHg6Xt1VqKOCspF7gpQSWty4nRxfAk3/DwKO8kk+BTDlNalD3URxwoJ1bgl6Xl7OCtW9GLXDyj3h0XEIO23irlVqzxqNRIHRZJSnZ95JENJSCEhj+LdamLk+U2l7CIt/Pu7XGXw48SiGfyZDLnHlTIHoykErn52A+nYTNAFdiDwsuuDyg6nLDX7qD3PTrFPKXipKAiPrko50S+frGDxyhw/nTov61EKykIpni/17AeIc9Dbx3L480rM+pW97pylIT40/e+Y9qnIUIwixZZEzX1OGwXH57AdyMr/t+WMsx9gZVYuD8MYKqUoX6qOtwMNnP0RCl4pXorehKpteWOUERxBCIAeW9S8YB4zkyPyD1cMDOALZvHmo8rU7IIfS1/uQVnoMGZ8oN3kg557CF20+JkvITtIG4/V/+JwuTON3GcAOoTQe3zH19bRu+nym3bwt979YvA8gmn9KovEAoNMFI5Y8qYQcUgHLza8abS8r/jC3GO0otcw9cqMYU9fwVfr26qHtuvOXRrILi1zMTDVIx1iztvnT+5uq6YXJVeYig2W8hVfNPo+NvpN56xtHZ8juaEo3vqTIqUXqPXyG/Qza2R+Ka/40DvVZdyRpWBlFkJup3y+bsVeZrUsr8lXAgEHBfW5gzfqDd1sT33Nr7PijusoEIMnjU7ci6qtdGQQX+zq/kTtYkBHc4EYVsDFpwcs/3hdfhhQiP+ZTebqP1k5cSrPvR7Aa38sBhXGz9r9umBr0OlNTs3O/gFcHzakPW9EpX/T4kBdzq5BvSmaxcfjVfLmggEoBKVQt/my+In5X2rnlszO34coYduxgzKdp4j45y3vEJiBSpybp6yOAgtOSK5laWKnTYbKt1vjJ6GsRiVsPIq5lkfisIaK6emH4EvcxaPb+AT95RsN8cvA9wjG+6Ui34te+tC/kjJiZG9fPpHtqb/eT6Dd3iXwbqE0TbQ/tUCrQhn5GKeqZbV9VysKI6fe7LpnPYK1ZERWRfJ3pj+mz1yFghk+swG2rUe38G1QcnIxffw9M9Yfoir4oZmijktMZ/AJToSxas0ie51dPDx50DRpd4VqEtKNRdUJwOuPL9GHb33+XC3/72JPCJaERlBWhS0OLKuoV0EOuau6VvxZndYt3cuIA6bo81QtUjw27mUorhHFNg5o+Evv2lRtCSHRCmPbOjJsvANhQBFCDbNu5eKN8uG/vV0dxolvCrJqS1w7PS0CJ1iGpgY8cX89FMY7zpHXmfwPEDSGpZyjJDKve+07IYipT0ljI3mTqNVj66UDIBa2tkEEpHcC60FkULJk/DRhlrt7qju7OQTK15hW1pyJ8lcTf4TMKJ/PycfSz4h4b0G6/NM1hM6RFW4bT/R8Wp/pB4AB27eiWnUSj3XGIfBeIN5vPvuR0Q77XKOgVlvkZY6TITfmQ23pAhEZ/L9pqwyK8boCMb8lm78ZiTomDTJyAHFOOBYkCosM8NZgglZlmb71ddsH40NI1VSFwAuYAJdw0wBMgt4zWrEXwiZD796cQQjdWPnJ92iSz32WocC1OgFIvwEYMQSHMCEfVZPgv6kwZ9xN6hPvkk6GWgqPeXD3fwMs1/yxbwTYP4kMrRbsPLO3M63rq8eyhH79ZjbISUixybdu7193eM4EKo/EwUUqCNgjyRsGir8Goyab2siu44r30Q1poUrn1tuFb07nDWw1b57j0Aiv78VbTY5uZLu/yDXWGM6BLJJxXlDBAAe3nB9j8iWyWugtAosZbVfE6D8odtw9tbBwO4MSjcrF54m+IODEo/y3So/xdK2EGLeRpP4OdjcYGXBcQGVTUdn7rrY9TZShgN1Zq/PZtrbvDBmtVW6D55S4+qGo3Fv88GIvJVVaBkAC4+/4CXe9dSkUf+yKPNu7LLq+fPA0FA0l3AR3e/J+ScNcg68oIf+JE19ElKcLL4hA9Lxalrpd4JQexsiN9SVgbfsc7+u2L2gQjbiSKwkvoLU3NLs8tAD70JfiJt6l1mwLiyvJ8pAd2aJZif/9VA//1XX//9VFZ2/A2SkUScYVZCIgeMjLlcIls4UJYPkR48D2VItbinCNfJTXT4grAq/oBooCRO2LmffmYBKrlC31cLJS6oee98doX7Bf3EKVCfjLGiKWErPpKbH2HPh8oniiIjMSrlfwc7NQvBOfQA1OIhSP44331+LX9PQy24gZLIVC7lXYpokXBeXP8kk3FAoblh8SgM01A4NvVWZ/L5FyBmjmVUdPrv0It1j6KzC7ug0H/XO0ucx4dPoWjH4teNUGZSzfYvaW449C5QOOVQqRvevPGryO73aSrw5gs0mbNXjlTnHP4C0speeOX+xZpniu1cVzpqatE/s1Tyy36Ohruk5E+0Cnfz7KLnX3uw7Yf15bPG9hLk2czMSu+bVxPEcuVbRaaut/YErNU8TxJ8GEdZtb5dzwvwH5Q5zRrfypkHqsM+dMAhRDWYQPXtzX0D4tSJ+zWXizn6bOhsZb+C7uEbuQA2FeG8LtZeNN4qAu+s5AhIA0DAOwxgA/vG3uOqjWegEHCSuKWdLfX3FZPYg08If5uEsYzJDRyaa3K9fpf05w/hhxLauJp49izZmAF4z4ycEYkOfkaBx+blKhio78+2084QJe+rmrSY4UKaIxFj0zmZ9jdmboOKJ6A6rD4oZbG+KQ4uGg8q9Mh/pCPI9VILjG0ffRTDHNLl7xHS3A8gV4UYb0/n8N+GndY3w3dnKz2Zvzf6/nQk5HjJvWTGUYvLvZG70q80/beH266gDWQaRv2G0Px/4pnr4Z6Spw0FAEc+mOrFhifLSkSFP6+DbPRPuFQ7X5Hndz1Gt3yr4BeIjR4q471Io2Zviwi1+08rJsSw84ytGIR6m/YI03VESqWCcoHIm7LpHdpj6dMhSQdVw45v/QAX+rvykPiEFC7kawIpZpll1dXPMCgX3wBKVH8N7QtJLrI+xYHGOLsRX5ciDqUtnxvIDuagLnVW439kpRCkPW8++ndOlRSrC991qLXNqTNDPoejxaZRFuzzVhKjLExLvd8E2s5gUOsOd6I/KhJArgDIsYSM9QMB1hml2EUrIRW4MVTDliViN+p3NyGMGylP6llmAv0rZnHReKYir38Kb2brn8gD394E6zSLd/nqTXqCHjQOlj7+Zpdsy2G6lL3NAPT3ds9FpToAyYkFHN64DfX28jhfqcWvf1Gl5A25bTBzET/6QnhXehBRBQ8XZruBdPyhS3iMzxX8PcTEU3phDteMGqn7Rp0Lra9SBkkqP83NWyDhry5RpzSWyUaTsAyP6ZMt8sWA1bSoOuJ8I+R2Wmn3HBmh5g1EwlacxO/Snzf82ZNk+L1+MBObfbbEz0FD+OtrYO6lb1gJluml48Q9E0COaKILkQEMS7BtUqEtCHOhFs+jNx2K//OoNX/L+fs9Ldm2zf+DKuxr584tAHzYeqIHijVrG+ZXPUOD0vGulcRf6cFkyaSGRwkcTcbwtII7lkVoPRRmHd6kUT1p7NBd/1arzd4B3RDpvOD7yfeZIQUVkzIh5pGrKsRLgxovcJ+MVaCa24Y/DWF5uJg1zE95LE21VtZptCVbCyyKgaG30QlAgikdVPsuHsbM4QnFScpBbH/kuGK2/UdHQ9S4Eot6t0vJPrMaBnCEUOZ+sGj4wgSPdn4oVxq8bmwtULekTfxySVO18Anst1fyzktOWKyMl5CIgvlgiaby+VHAikRHn+D9XcmgxQ4JyGcsWCvqAQWMKvu7o1IkLsrmY7gtBPfx0nXtbT1bJRCwWzic0TX9LnEJV/HD6MxSw8Br7Das+NHPRIlQorOhV4DMSt0lTSbX504hiDFbIuSrYkIm6+DV92f/F7ExsvzAy1i+Gii0EsrprltHjRwaFmR8RyeDvm3pqgrIhYRY8ScgT0cjw8yu8JUT2uFry1vUTlGGXQXB1VKALE443BWSLhmjDvL7HIo6By2yPgr/qMfIthsgA+d7BcFLn6PCqGpnNN/4fjulfvNjZKVsiw4aJyR7HkUV+026n6BlLln52t18AMDy8p6gnyPtbsMx1zF0aef4JSd23YwXMjMKyj2XC1xVLuIAm6pHg2tSq6k+judIgj5sUtjGyItuRAJT/hL1hn80xk47bS29nXjh1eoHUZduqCrRAp49IWZaU57eare9XHTLdHWehkN+Jv3MFzVsOd3mJyoVRuiP2YA5e27cGz38b6BM6GOEjg43PX3iWtbK+BqOxRQ0xjmUAwc89xe9GPdYpq1nmGEoDOuVlICNXsh3GRnAioqnYiCf2iCIQ3odAoC3b1crK+mRm2dIkJDnvBae/NXxb/JwDpmCPL6W2Bb418r7ozObrT8Eu8IjLYkPtXo8FGZh/R4Hb5pR+4nFlQm5TjCc6emEwZD5YRgBAf0eeYsNVv+1EI36bdYGsswGllitPgZcOEZ+Im0vjdPnQDKXjwluc3tZe9HFyVI0Oscf4u1Bxm+8c/DkndJIOpW4IXbl+/efv/ZEA76wbaHf6Ed+VGRPg48OMdq6CDB0xZ59GsT4jIyZm84PSCCRSgBzVLUzkBf7c5LB+1rRtFCsMKtFKledo2tNFxz+Oyj5/wdzynj8zneGlBa+Cz/nb/uPp3dCGXTRsX+F08iTMAu2ASqdB6WMohINAVLaEj76uCT5/IJCkBH9pAePLOWb7LLp6HHf5DNJKoNgG4sJ5nWLwTKE8O6y6TTR1+noyIpKqhEZwXGQMbYIk8gj3Q09EbSMn2I27c9YZazNLzPOmDT6ztZVyqcst8IrM9jd1DUxv2ucaSo0VpLzJs51jm8TBuOfAcjTb0scetmXcUOEqvPvyXOegMRRqvOxrgAS56uT/lWam8c4/MrWTg842mPLnxcknl+7a2/sH2AkIwLzQZCxXl5t4i7OH+zSfvBvCGeNC/jx/elTUTO2VxZu9XlKBB6n1cYSY1OBcCnnrufEkonIGazdsce7JHzeXQp/X4hj49TPzxOM7mEUIvW+FA64XhAQGXiLUFNtWcr9VeQTyINMNdPquSGSQsxYJLrBs1VlP++aEsTyfnkVy7TfNKMwJtvoIo27x2arQ+Ah0xkUet5DXR9Ts8z3WgrU24eb+depCyAXPkw9TTkSB0Om6KlOHSmLtb3rSlJyZD8Ebx3PNvF+o7grDfePatv1IOgfYAfSxEkueRf13K1s6M4707GJejCLYem14lsR9dsHd9dVgeX8uemgKn3yQPZccCDg9K+9FGzKnY/g+z4MnTfdNfVAv/PEw5w3O9vJVa1B98kPVMxxxOnsyV+q5u95xtuX0bjfWKqNoClkXqDkKZtqmi55n/8NUtr2H1gChOutNED5b8bAf0if+CyPOdlRqxP5V5nm1hFnRM1q3JDPIIIXWAX1wAjsrzO+8nVi+pPTB9IW3U2KdUPIIsVXpWzq0aQL37reF1Fxli7ic6SlE+treVHDpiNw1gXIKvuVhlolDTAYrlCYEpxrvTo+h5ORGIXbG8f0u9PL2KitqzwPq36PHYOZr1WeRezi1hlkWkVxW9wpQzlZTqtJ5uhP2Ilws5Kel82UHeeBmatAHeb7YbyJ0nyjUHs4MBlHvNJiumvVnlHp7gwao7RzXnsqcnvMyl/WwTUBbYu5+lbkE7SYv6n5TisDR9o7d6sPeaU8ksZ11mIf83Wl6aDOKoz/c5ky7kp0eV/7/yBr/8WplfE3XsHauZGDwITO3/k8LQ0VfKr22OCC3QIjmz2HG198Do9Or4TQOYyTvBaJfsu5CJ7uNFHh2gLtcLJlWT7SNL0pvqZwlCDNviEUr/hzj37c0fUmRv6/HNCcl0yTfmwrVgyv1mNnPXXxf/MCd+L8F8aj7QKtLFvLq3JluEUsSMqrLoH+R8AakRtDQxSY4sfb0Ex5I5CuBjbM64LLGZrtVigBYpwE3B1nq7/++4bh0gtZyrxt3Bb8Wa2RHN9u/mQxKlBpZOM723F6uY0ntLxRtEhnrYESu8ipxNaAN3v4ibBaz1yxsJ+cQpbuMB1Crwzk/VNOptlxSOiDHKAhgQBHHdXoSp0cQBPOqFoxZJIsCn+ZtR9RnIWgDtpngQs0J5Bv8I42sWRWrNJX4eAb8PrJqUUJCxTPYHnNFuCtVrAheinVDWpd5Bme37vlyffRatTEAb8KbEJCuj7ZJBLkYc/Zggf6r23NLKAw9WrQwSLxjCdZbFztt5iOmW3YIYhsP0+1R3Ne0X9t6F5cQS24EWlXMdsC8ZvsB6L8nFq8BjHWBCiXuud78zqpJqOFDWreX0zkDehXn8WXHE5gzoFhsHMBwriufcoGDsWjA/vkyhnbJTJTRGPKG2o7ABhRa8/iNKexcjMVDLaT0OVL7USbCooWnaXTCANwneEnkvrTdvnHVtxnrun00wC98fMiP6Oh1qFHw9bBqucBnGgG0hc5lPkjoRYenCs/7a/8zDP9diIE5A4ZjIZbjxyUGLMeOdKfXAO/kDXJke/7kMWIeisYnDyTCxE+sBqAL3ZHd/lzmy8AT37cc9+5c3FHGD+ZAQX6qDKrDan7vG2Faq/MqeriOYJPBCdHkkXZnmwuKx72MV29Liw6o3o32kgsexfFs2pupKmAjE1sfW/PJq0wS47V6aXorjSl/nt8E6BSciJz1hvJ8sYj3igS0vPE3tQwzOnw2w8YDAMNMDlMPejwUdIdQnAUp6TxOOvCeRaMplcOLqiPhQmp4qC+u2pCG12Y/rnyTZQ5UUebyvpaC6Aj/proUrKLLMFo5kuVsKwMJ9/3rMiSZ0/4jNqiH6vMHHEkEtfk3DTbt4Bsv1tPyuQfEqRlUZNSxFt/2h92oXmBj7yImLPkn1kK2FoAwPSkwvRQKCfgY2C2FmUa3VyEu+WAj7/ZvsYPt/3tGJ5ReTJR3nnevU/DRvXyAKV07THhRtdPGf3za70LVwHzD7Kvep0GrNU64Mj/LevQAA3pP+jYz2Mb0Zs/xngmx6osibwlGQfRVnuceqTcmy1KsO+r9w4fXS8JwNm3WQKrN+qnUhuxzHiQo8O0fKw4IsoeTQNsuvASV/nusI/TqG2YNnW8WYMLNSmrJp9h1UTDIfBCf5gjDQ9orl93pgJWTFQ1ZjkmfcCfzDfoSC+eN2g/FyOQxauo73Q3D6jdqYDU3mq3ZgLKEf0b2WT437aXDc3b+HtrpiWYUZijZeLN4Mol38FoBDVs0q2+RlwFP25SRdTFvwAYgxCDCZ3nAKeeH5tJPPgb05v60LdMOD/u1Wtrr8Vx7hjM0G2s1QQvsDhpSJVvIMVe2fAjXqFtkxRN9PuOn/jVceonHc9YtQSQTae0R1G4nrW6UutqXXgKcvpuItv6dbHTcfC3fyAeloQ7btNERgHKqDEPf0QQSfJ7iNt8WpwszThrg9O+pJRFHvgKTcukDlYb1T9AaM4DcWvVVByfQD0F3iqGSIVZqlUb4bD8+BqwJlALgRIbp9caCREVb1dEolOBAf+OWdT276UjAXwP6BMcKsOpXcTPvfk2vKSJLOrSw96rQh1wIKPUgIq2WOk64PVVDZ8yi6vh79fH/nuZ1i/Na7Sfo1wfXiNVo2AuU2VWlitFpgTQ4yDfjVOusmiGD5spoozlkZt7ZXM++64aHN8FmowbOYveaQUP2kftCZemBQBZI5lBWJDzwqoXMrxA2M5urJSxCv9LG4HLtH/fItSfH4DUZQoZP8oSOFTIUXD3+Ez+kWuTur44ARN1OZutoca4o/eqXr3PJOJJAEFfdImASLCa6/iCgDDw3KXoYrWhh+BbMkp9b+NeXeH7MnqXFgaCP34EV2b6uiWcahH7BVq8gw56/7mGqcHkBF22Gk1j/EjvjufiTDnl8uaefL7Px4PvIL/esg4/NVsUwhgTctpHkBL1ZKqa8sqCV8IWrJOd+HIT70YexAgeC+ZTpwtZSNy/2lRvPsNbwX4JmfqMPKaueSBV/j9wlvfvHmrUg52YQd5x6CaidJKDFNY1CR+dBUryik8v7dBDVcbMRtRarDWc5u4V+mAmdPcsl+4jQ2YgEcmhG6HkvcFPHU4mxceNzXL/JXhpEjiRUsJA47GCmNt5hncZXNC0KKbAl7IGriqUCYTnGNa9vif/K7JFYI1UR+8pdOSjucC3IXFryYaeQmn5BvKDmcyryCD5L0OfL7G8kp3YaYOj8l+W3MYt9vLoNgzqOfxtXL2nOBh4s51+ki+JBm3TakusJMvj+OVtJD8tS738sBd3daKbsae4zNz2FLnueptt8fcfuKAyI+SLv6PVYEj7vqotfbAHTFHunc79fhfqF8CkE+3xOXZKqhEDDpXPdf9nH7SZirZo2QsNdtd0UIP1633Z0foYs00sN6lyGSt3UDrmQzoCxvAvpy7qu7YnO90yZP3Hod6WedvWB7YamBUp2jVD2msSs+627Y4uHWi9bNoGPTqiRH3jWimRgQvUPt+ZfHAERQigGnU7NhSDavt/4gsYMVqPI6cNl4awqeHAO2scyu///OcRqgLsBgFif2E8EYxgQHIpQqooy1V2fpNhHuzmReU2ywa5Y9GOlrn/e7UAd0bYAOEQqgIIGIBHsK9mO5X6GmacgoCCvcrQmzxo9u5dhl2yhShBSJu4Otc6H2/NcrXdHuOcslnrYHv6efOkluu7h6cAf7TcqMM3+1rTx5icg0pDpyjEqinUADCldLreveZ1DRjNf6xLbUx2Hy9O9GOFojJ5Pa3R25bWQ3w8JvV1I7Ge/BW/0ngE+D+66sGN4xoEKuC0xJ2BKG9VLdGQ+B2g8SpSIB5B2Tf8AlI85pvO5bV6UgXDL0bZJJqSMFYTWkm6IvtqnM1he+viEe/ySntNWggemmTKV9ErIg8rNf0wa/anpKHqUdfCbSMbWwKCpN08pjqllPu2jobjOJICc9G0LSNgb+EnEEnl1PXZZW12ksztsTa0bcNaHrIn4mV046dmUrNB/qQqKsVwDEPxmZQc+0/YTKW5NPPf1Zm+f3u0WKjaA639LfL/fL2VxBUhhOpyip2O1oBQ/+pQNRXtJryEZxViLwe11qJxmrGcbw/cs1475i12voXV3tc7sT/LIdMPfI+O+nqWsq/vUM2tn98XCcUcKooc8Mxro6Ax08PxzvV29+nOEQG71BbpeN+MILOUALrZjfG4bdf9ICgN0FLPC2vLPKKM2B9UIXiEotI7xP53mjQit//HPvusgo+uFdEcU4ofd0/LS5ndNL8NG1DTH5XXJ+YSAUAOQ/UNc24iI4JTFed/htEsfkCwEaqb6d5vMLOVvXZ0b3wg5ofBpC9AGztMR1i/NY0h9EEt9BUSgo/eEuB1gLqVweykmPANGkVQyznY2XpfXe/42DABNKa+I7Zm9MNoZxXPgDREilN7Yu/QKwn1CzB+yx+/3XbnSmQdyBHKGQhN/w2igCV4noj5c73u/BozsnfZhaIi9cQrfhwvPQsL+if0x6i/GS5jXFnYpvDYMzAojYK9ZefqqQfHdZeI0jmjDbUUjcay5K+0rdz5jSNRP0B/mbM1qGst3tN7V8B7/kUfCIAEUU0AacNsyuU1LI4PQTo/3SIhk+gsfb7IL0jUkSvwfe+KfxaBTQNCsboSbjYWNLlYep/6xCQ/v2vgQv7LZZj7R/o1mEtQueLyDzHXrSQ/c0iaS9svSkKYzS42JfA3RaNPnCnx3pe8LpwzeTHyDc+CFTf6Lj/bcdoDQxDqp/G57k/mpV3HMNfd3+3lPPo3y8FG8u2S0fYKNzWdHa4eyEqeD3lYm/cffCh5oZ7RcMJDW+lWurxyTpZow4JpCppjaxryHFgfPvHfo9482J0NquFFZMGO8+jgnOn9Hqrve4UDR2qpjmR9UC8SW/AWskw1/lq661NACnWjN2sd8g6BL2WOv4w3coM+xJad5WWnNEE4OsEteZte6rXee38lA8b77FIALad7rjOq2FKYdFfL92f/nTq208XGl0M2HgKiJJfq3dtb7GGQ+JOBtyxIpsExQZUvtP5ZkxAl+7AHezZgavr6W8ZoIaAfb0HJQAZW19N68NGj2BAezhTP4VJZJjoup2Q1Sf49rbuUja0+wpyFJSeerlxY1+xwzTFEbvmdKmT+Cz9ppZnwx2SC22L4L7MxAcL0V9dcTlgmcWqRk9h06wusB2pyrUHbz1zxtzybSfCRQ1z3dakIzaXgrE54crYCr3QTKXMoK2nci8Me2Nc7uOS20hsgbFwOvgw9i35TMk4ZgUv3huNSvS85iWFI9ZVOWqeSVNIgpvR9yrgmuE4pXPJFs23g+fYLMmw128LPdZTfWfNqmu+bHGDarIHsH8fqXID/4EOpaQmaqkPCI+nFP/Vz9bXDprY5iUtePrXbv+CQ1ipyjaQnUhxbEcqoR6ZfYfeErfOHsZvGK3DOYqyk3BE0LW+GHLxAowArdSlv9sGhFXfM9L5y5vNdSDFuE0lb9T8/pAmgM2ZYO1NLrLDzINIxz1o0ITHzQDm1gJ/lN4X8x8MbLxfEc+drUe2rD1OYQAZHVgJgEgG1tL6vV/VGeySfWaB7f8O3i+4uha/f+scyrhajU5GBMRfj0PBDXWmSLA713zaFlKZPF2Izezgbb1fPFITtw68hLQpNbpxGSs47LrbLDh+/XKyuPatXQAYtgfP6vVU/+he4Y5KkFOvba3ZzdtOzEdJkrAO6D/mpZggyQAzgCUU5KMBVrOh8Djc+O2SDqT1plD/HgzC6LU5QsCmiY5tvNenJKmsAvVYqVUD744uuPOSKNVOpro5CjR/K+obYxmMmsMHFyFsfreNkQ7iizA2po46/Gj8JNjqN95IUtjM/9zp0MthmoQLco2GwJh89e28daFbjGSjTf7v8UfAed4X8g316jGG5+RdOP0tJA/8wYMi4JU7jR8ikX+0RD87dbSSrUYneioslcZVPS4mEh+QCXS3cnAcnnhVF63ietLMeJoH0E1Gh/RoVzcTAXSLNGXUEuBABKbTnrgrg9Wn0sDgiJLFRvpN1buj9kLas+3q3ZQddfWu1znPPr8CRO/gw5eUp0Beh63scO3oRzV+TqC1fkOdYvsGqH/E31ap4xII9wG5OJczgMDw63h9V+MS7OZqLWTjL92LWBKFIwIO6Id9kh72v5GnJXeSzwIKsORytT2eWlFcOmg2V9JbvfozSYodr8K1KKpQxphXigORPCbRxzbPDKI1cumH/AAhDqHzMzHpcOrk3eJyxL3E/5hhgnKvrpk27k0GKJTqeucFn5ILBBtBsTubk8d5aiJ5ZGe04CoDeBkLDVz7rHfWJD/clQ6nCclhBnXeqF07WE+aMmrdsy/xIsqU3mxfcx08ja23lgU/elhnwES0g7pedgoU7c2DLMUnRfMJyvno/bjBGutzZ/8gKl/r0tKS5BAnktSAjoVF8sZ/tm0IBqCbMiR6pnkBWISdLJnkT5vP1GSAoiyjqk0knzqSAzSCHP8mN/UIixpkehb+F4k7puO65WoFANLQutlUIJj+U2aGcAiNEw9qYCGIsdMWe8ewVKGOHcYZ6UkcpYoD/NNT34znQ8sfSRJBDEiD0mAaQV0kfK2YXpuQIFujNgo5FVPWfFPzEEj1FpKi4SQS4eRwi6gBVp0tB1mteNOE9RoypxOX8TumromokbB60t7kvuLtAoSOzKOO12HlGo0uO+hT35T/QlvthozHSbALF5z9x8s0JM6bplXEsK+Xi3xJyY5z3G7dveOfMXtniRjarMa1JjvFNU6MyyF1T9PdH1y+UcIX2cH9kMu0EKVLuKK6sin9WkK1uQt+Fb8ncA1Pr4UmFbgaGeQvdFui5P4kjJgm2efavyW58K+s/toTwGkSDpuzH1Sf+hxZv2MTeTqNNhB6jYhKi04jIDh72l6semm3MpbaQ528JwFaV+zZ4S3Ru5b33z68IaREaR791pbuH86uN9NT9lDjiBRQGtnsKVTUR1OFSAKQgNFKgRjTUD7Y1tDF8YPRcXSYhEte/QcThzF/7+HnCzdhy8wXAJQ66WO1m4KEtgpPRhWSIqke7muCuD4WcRj9UtZDwwgAPx10tIXJqhL6wzV1/l7QkOv8Cu3XKQIDdKx3lV8KAxUE9KyonBbAew3gXRgSdma8GECA9W3mKoBnn9zBMIPbfFMoxmxkuh1E+YRLG5WUjIfqUnCw6o8zoa8EiANF9NFXS8JJzR96qq78GOd1qRnY0AJXVggDyeLDn3a654ud1TA+XfqDhR/ilsB4m26odiQgS9NnJBOvaFnkV+DkRyZjR1PaRFQnpm5DzAqihFrLrruUnEmIfBulfebOe3MoSjhjdY9qe7ugAMD4IRN+AzQmeptqnS4JfHm1tNJnWTb5tJEgWBdkCbSh+1oDY6Gk4qqjDne9VYn/8rbfjif9s3zYyOIrV3juShjfo1CaFgspE9cbXXMP9ERJLD6ciWN1uCkPC0BHc8wjlNqjDvZ8rGskcy5mYaIDYQKDZDV+P7wT5Q1vT4GTsWO/SRtdVwRijCebqvh73iNPnKiW3/ulBdwtp/O9dMPiRpEWsheVwSxbWwL6LVPNByDoJBjWreEp1N1V8R4lXmSOEnWwUpk82B/l9SsH4dCKE7Eo3YXg0ENGxvq3QvWmxgpu9gEQ3hcBGhY5tSuJf/a3OG32IzFjit9tjY89Nhorbl8IYv2+st3y6t7Q1wGm8+x/iOlDbdYi91z6atAskqJQvOQ7LOC9Nh9Q4HVChZLZXmO+gTZ2T2BIkFS1W5AL642u54UDW16DH+Tc4VwO1ZtIekEotcQzUHNqmpd+4GWpW5pr1pw9hMA3wu24SR0+7zSJCdwTecwpTJSH7M/UH27I+WcH47je1WV+GZ38ocN4ceuwFUDZ/XfgJldXM39IUzXQHeFwdd/tntYR160XCC35KvNtInlM1lNqXjQsK9RoJoPP5kT7zHe5KlMoAd2PzGb3MFQ6zBrXYlYH+Mb6HRlj4xmj5XIv2wLrnJ+x+Wj2f9Q95ypi5ClfdNQ99iVbIA2KWYG/x7icXp82s1dQy7odkOLQRiOVgs7DL33tpKT6bn7j9EhTt5TJnC7NHpMXRmrqkeHNB/O6gkSFva9MkcvucVBeJkkm3Z9LekCRAQgw/bYEl5lzImxbov9IzLFVS79mC+sTz5J2YB2nbRvkGjSIa1judQmnIZvH8cTC4CbxohH1EiGFfmgaEzOTsLRIzLtRvitkY59bhndV16p3AW61YBR+jC0jjNkQswZ4tX9FP0hoRtnDPM64/FPqMJrHYr7kXPlKc/rrPtPxKWwkE+G73YzbN7lKljfEdfwaUEADxb0NKIU62m5ByqhIBe3HibBlP7ZSCIWwBCMboPcgeTG4oKymalI9JUEUVLAlphHz1r9e5VpZJRvNWowj2Wxn7POJsHr5NiHVIoOOENZLF8AVlU6fRD690AvdhOo8Up5cNMXKkYO2BbpoJCbQgUdB1FMgWIc6Fs4ttT1AVom8FIXyno44lIcic2nCoQ6eb5UND1FoL4E7i90aY72C88Nr/g6umxc8VnGagUzFpd8nssj99zgrQRAI3oGZPM0LQgN9OjS0M9cPI+Uis1gV8tSxDE2FNzK7fYxqsnYpdm6FhzuTzV8kdOqV1qwDXWSr2YFDya3l/T6AYAO45jeGlItLAW7zgXR5l9+b5NYx1wY99Q2FNri8FuT4NE9SM8lGv9GH5O4PiEfU7r2AjpvQu/cIdl8EPR+DRCbNLcqPngOzgairI4ioyBVUaF11/X9lD1nNxLlEoyRVjxJzIjB8PEcepu6RfAvccAHa4Sg4vZXsYjxHg30SNGRq2i7WSunH+XRUevc0nk6b25vkoLyrKvbkVTES0va1Ts1P9iTNjMaJeJSo9AWV3EZtusnDOAt5nKz68YGqjKtcALxETl2dW+VsKSmAH2xnm0/S5erb8JLTLrSm5CM3LoSxk/mmF3zMjLjuHSqij9n62Z3YIzsD2lJtxQStLag6rJMTXOZM8BzIrGSzI/sBQza7tFkipLODelabkqABKo30hAst3V0o+6RRbfdYcIejc4A/fYQ7XoOttn0nr5MTdKh4NbS+3blF9DIWyPQAAAKpFnC9YhtUZwrjZ9jBlhbdDARjjRNQHd7EpKAfsIXnod6R2INb2okdEqX1DTX/cP2ndtU55BEMU5q3cNb5vBlb+UK8On3tzHydET2K72OLdxAxcoJogto+QB6twmy9Rngw6PWxTVRfua0nJWPnomdb+24BZA4y/WOzJNbu4yRnnWysdbptGE2oDUCoP2dkvdq28HgJuXEXKgGtK5UsaoJYa2mmM0bY4lPPaiBHV6hLly4OU0afrJgZp+gdIzHVvyeVXiCzpL9CkWwXkcn3d9AAwdhntSgrI7dtZ6mc1HQ3o0pb7EwyLdM8fDzZfrHn1V/Kp5ba1DTaFYJbNt6UbjoGXQdsA94RQ5mhw14OAjoz6rU0QQp+oAGv/LQKEcQRk9fOlhU0fSP4gA7KHouDCE6ZuLwTxRddnUeG8e3sLR3kMo8bWgk+0GqrLsRAS0TGZV9g+9fLCNGkLnY14qVK5OfXvlcH1Cq5m0HsOSplWq4ifpiXQuKbJA3FQx3WHSorPK6Cv+1VwyOGFH4wAUW5ODmoLdafwQgYP22YOY23yu78FHpu4qjWyJKvJAT5JN64ZNhTBDslBpj9vEscVdVBAPpLZBT2VNfk3bJP5PY3eaKd/LUj+pmbd4XS02lu5mwA007+SwffW7cXEACfM/tklD+qlckVp/q4ANKpmGJu5zzZUI4Ewfy34fgN63Y6KG06JXtONbIBySLiXqBdZIs5/QZaXSeKjETSNgoBNIpG/HPybKLsqENdJqyn3qD6dfY9/CHRWpZhw6GJkSltu2yktlKoUZRW62Zy5wy7ob56aa9tSYQ/Y5CUOgUWuEB4D4/7eapYewYgi2frRvd1GL0BSM8nEc+CsHn9fqZOYhItJ2GvCTaC52mz72EDQwkg8KgCbcm78MYBji6kwdU0LuZTIV+MIw5x4ETw5YSyEcrM6CeIsoYL+FTV/jL1T7Mr41vzD/WwOnMqsDlRnlTVZeAolUynRI0z0JEcmR1/uAfA5Bsp1wC9CFUfnHOv/Qy58CQKHkb3zdEG2XJtiz0m+j7pj+j/YyAD+FVwHDlKLelMXp08+jUxHnF56+XjNkomGjpp4dsufTed4hnozpR2VpThi675hSMLJk4yVbB5sxw6sxPQC66B0IO+a6QIKxKyVT+9tqAGE3K4VyPH56HXtKY5oVTNjwy/S2c/V4xjwRm26N5qhvlxEX2NxguFczx5Ea/LdOTPnEe16V3p8HpbxgjzpsPndexw1wVGPPC3it8EwyX7AG08JydYrQfRyANu1R0ZAMkuk9vudLk4IZe+1zJLmHw3+I3zv47s0cDCPcPydPP//6tCMF5ywxwWWtxXo7RXaX/s+wJEDHaYIys7JoXtqGLReRGHfXTFToPYp456vEIDt8wcTuKbaCc3vc7cAsj8AHsOwccfVNgxsUQzaKqrZSt1jCat0EEp8mKRNa2WqLTSeKGIAn1OaJMbO5R6/oyQ/pDWBbES5OLTCwJ3ps0NVAe40Qdz0r5bFzQ6MIMz3e41jaKb58BSoY1TihiO7rpFWmy4YFfSuvp4fVxNuOTrCX0w+/0HxWZO4zUEXj9z2dIEcSrrCxKID3cbaYzAwcBhNuTY8FZGqKFlHC4rSu5n+0Y+eddJAmpAA5SY8T0NwbaWU7efqo/qVmtwji/9JAmWH+glhDiVFQTe4k3wEg0Y0ePf4stefjW3eW+NGGzk1caowHDngzdOHhd4LfgXTjwB05EoOJ9BiUVlwSYnckXduxiu4dtiqKr58yImP12RFjJuVcLLzRJMtd4icvwB0lJDBg7+eiyz//tw+2DJ12iufkYu5PE0s7FWhUR8kpv/7GVt9ecUzjS3lDKCcHSEe0ANlX45oynAktgGwyfboJQ2zJq/Nx7yzMjyIk2cm9ILlkUont1TCZbhdfvgNlekrR9Zk12p7r8R50z/lxRjuAU8EhtfNzQRYhxvPI2256Ilqfv7IspjJX5gTya0HhouhPQjRT7TR9ML2XoV2BljHawRStwNZDLMT2pINnVTLMfMiKYQcb8k2kj6mybxT4NvJiilWOurG5R3ROt7XhBGe00lRCy3rXlh/ZOCeClkfbG7Jb+AYYfzAuzKsDRYyhJWSoo12+I3TYR7/6jM7keAnS6kUcFuAHEnOnHxApsItfPr1W5RlIYb57jIRQrZ1OdKWfg8JrOm3+7CkQzAhqLfSr4fj+8No1KaTksO2/F9qko5R1qyia3UwGQi9wtvcSbWPNAh4oSiCfnRL5sKquSjzND0MWQt7VC3QcdkSodZAiNOWF+wSvvyGFVy8whobRjuDl0UpSmaGcYKOmMYq+p/jX8Y1u8yUY3c6HViwharIuzhxXHh8VsxAaAAnUUi3e7uJntQhUV1XDnSdOqQZy+ccnL/aE+pN7Wfjha+M04L0XCDjxKsdJ+KG6OGH25k+ht8EkbPNZmbGYntGc2VxLmYl5zw9Wkd0P227xUHDabKJBaEcF5IMgl9lwe2TVu3qY8jmpHINGUVTpnVTTet51TRq5yG5/cW//TJJwETMU3x6oS7D5AddbQWLtQemtU4nxRvJEIGqzkbaoup83LUZtt9xkzXvAYGF36jwgRh1zLva+USX9bwe1hCeutOafAM83+4qG/GCl4YwihAqOx4c3ij7QDyjV4R5a0Rl76i98fp3F7ezHT9twUIq9Rl3p0u+Qo1tYz2dxFGEZ/ZGML6Zd6ynVtBROZZulJ9x3WT8UUqy8ggMaUY8U4hV3Il39Sq1yH16xgBncmHX0dB1fam4BxbQU9E+1iA/OBex315NDciiWq4C7Ohfz64UOmUt6rY5ZBifHC2n9yBHmSkfSqTcBrpWby7RngtGPmzMuWIKTtQMfQo9MTYsODnuG0WKsCxkdXqgrkPh+2pWVGY0z/ICc1znreKMAVZVHxS+78Vj9i6si4gXfBz03dmt+u1gZ8X1ISH+lLnK65gbgPlOK/vGgV5Nnjbows/2Rm1cUyrBI0xmbgjbrshv5PFUIW6CNd5GoUKGisI89nHL3dRgOGuNY292h4JJlPvMFx6/9zrU0d/qtQth4m6UumwzAoRQkIr8kvOhEFsoONJhdHCkLXMHDon/s5Yp4rg46YwyiY9db32njSZ3CqSTHozywsqlG4bcnNhAt3I9Hz5x8w99rpd0zdNQ04DUpPjM9QEHNfMSy3n0QTDD04kGkF7InD19N0gNNhaLEA9icAkrvFwFw8RUTibWLrKBbQRYhAXhLkVSw7zl8AmB0VazuNubLmY/sE/DyAJwDmfQQSX7lxZDa3ioxBDD1356xQuEzLTN+62KZqbXCndb2uHyuRX9f6n7U4iijUJEETcGt8sighdkttDtUZsDOyNDa+CW9LRgAqqq09A3e3hWnW0mllGLGUvmfeZ/LlPchk8nzTH4dLwiY22Tc4BiA3Clb6YXtuVjHtnZyTttiAgxpPf94TBMbQ6olr2+vL26nUwNgMo7SC6MrKeKZPgZqUI7kTgVlkpBjwntSZiznVMFyUPTE+oHdlXEd/4ywL3hIj48KOcdMxSUgO8lLasRCnLcbHymSECpnBpSn79qpMhz4lrQcHTF2Sv95h+l89od1x0UBIYGqS/E0CTUGLDa7VR1Xgde6sRUPYZUoCn+KFG7whhJ33StqFxjRn6T0/0cB3t8KZUgTWuqmLSkitalfHLLpQXtPoNWHwYxysDkF+zn1Vf+UYJzqHZNf/m63x0yLKgUdLefSgMGqy8oyDgSjs/OnmbBmzBvdj9dLDy6g9azMPyGDnnqzNLrPgXQ449wwTgRx0TUh7E3vt+sRvWM8gTCO0FfKj6qi/lsH0y5qC8uOVgT7tGcWmJBnYn4MYr4NxBgN1PRFJjZzmnIjDg2avJJsQX2p+VuIYPJN8MPGmPsoEBLpSsrBI0HhGcKj+B2S3ymzhn+uwt1LIbvXpMVIT2RIEq4pPQuiKOoGo3vpoBysB15dAe/uA0Fk9cc/bMvTEP2Jvl20ne2L1OZu4xNCEqj8j8fyQOl9Gu4HhzLBuXnTb9WisAWVDrCq6VPvqgd38coYlIw2olvqwCOOAyFHFDkV4z/Kc+UgZoUmKb92Huu6yWZttVwEbCbELnKbbtDIaNDS55c6O1I/V+4sZTsEXSFr+4hEvY8VjZ8ST/JWBuGqslR3u2zSrxaZvS3QP9LN2TfTLnhtAZukbxsq90bRkP0Kdiy0j8sHKh71HP32L9S4F+AKEq14LYjUb9G1Xm0vmdGE8fZs4lF8X2yF79I2vKisk8iLAN/w5CrL56grtibmRQ1r4XY5d7I6WHR47E6Dvo9KoF8liguNDw+KadnKyjPUWhb3K2meqdOspsw3bBO2ARKZDLhpiRZvtDJstvtfDgjHBZYxIF1mlmCOQZTeRkXi4NMrffG397KmAcmraEWQKwA/YZNtRsd2eBoKxugoZiGWlqkR0Q2oQwGZt1Z3IpDEtG3whq6wMBkMWBe964VVEnq8qGc8kaP/vvyve1gsQQWwWalGoaMKcabqrvy1djy5YPU52nIQE7fl3yRev/ORNPcNdvwQiDLnUvA+ni//kJHD/mV5do274hixpZQi2y9H9OQ5lpBh4tr4dYkshJkvrAxvwrk5K2Y4KAow8f5yJpuaIyh+I3xgzz56JP2tAZfBAbOzBiXhcFyqLG3v+auig5ftSs+MugGQMsHY35K2vxOUTV0Sw8qxVGyVajfw8k6bhTXv63OlT2YA8XHvSFx4volOiJCLj2aVeQeXEIlNGxcD6JZZE+NsaUX84dVJz7zl9I5x4qmweIdtF2Peb08z9VGLOJau3bbEDU8YiL4KgezBosUGJ+VQgCIS3k7epsdGC1Oa0IYYSdFTVZwjhh0wEfxxcp4MW7eJ+0HHC3qnibRxoqpSo0uo2lzvTjog/3EKuypJh4sHZct3A5hZ9dfe6r4FLtRip6KjZoROvHyyo6Jn/M3svgKjvGKwztCyzGGYWbaydoNyBNfSrtcIS+W3rWxGH0l3UlprpY0VpwKEyQo+XqQehKiRfxuVK1ydaaBNzEqCkxsIPuO6ype40ZRD70fvznd9Lmh5Nppmra6o+XpGuBR/UJ3DGOdTJUhmq/chWEuGu9ZYNzLZyEJXdK4It0r1EgPzsjw9G3wiXloTmFTcEyZDwcvXjgjw9PejhwQGXrCfLT3B4s7C47Y5/MyUTRx45DL77k0Majg6uttmlp8x0Dh/Faw9la/t7+zi/crtHoyEPDrItErePFz8IVP6fnWOEJ5JyKDIQ6SMTnZcyIiV59qkB8pWh/3M10e0ESYHo1vWGMA6Vx5oZgag9IjJUrgLoC3J/3KV2pVUQnW+9Q/LO6PG9uMFtkH/M9Z3yzNQZGJMaav2Y8+lySvJBc3CRlay7eqT4pf0/6t/xfeREaqSdR4bjWq2Jo8DTegZNdmtp2E/pigB5qAwj4INnOHCWkVzFeyxx69wIFLwKlMbPnK0Fu+cxEkBuZcwv9YY9JibF1p9sa97EA8KFy2Lz0VY+OV8bdUujrWvHl9c41yGxiAEwPbzSBRARCMdfr+35efyqJwl4imTJU8MY+/f/QSLS6UZYU7cWvZN5g1w753ED/b2YwILfdEEl8y2HQgRviRaY5WzsZ8faOSQZbK/UpSvjxD2+ZPM5pQI+dhE3mp5Jk1qJ5VRGBKR9X6JmdSGDCR/hC8KAiuqMZYIXcR/cBUF3RdJe3l6oSpscd1Kr5lRDsQktvXng/uzVR1im7wd+77j1aRxSN1/zvbBBwotM7k5duHjtgJngxr5zhrRZo5pQ5mrYVyVX1yoxdRkaX1SikuYP+CWqCtQUIFj8w51LkFhlbnWotYC2cAbSYnj+vc/clYepNvXVWF2jD8YYHkV9VBoNXYKq++um1MkwqT9eCJRns93HnrGsdK4nZStmjwsiSk6tD25jrlvf04p+pY9rPoFAWT/KXYFDxifFd9MVNFmLHrMqzQtsZhPDbfYU8WvtbRU3J8ZgyWkd0Go5u3FLD3lMlAGYLaghqM6TMisJqXquiOn5ChBd6VkQZR/ku9LQk/MDyoeHDUbWCS7CpGp4fLU5bW4u8yVdG9qOqMS3e151303/izaCvm9m9Z9jajo3Wd20pLtC/xZa6pMvrfKX5IoJYEobDBcux238z/n4mMfSsdI+d7jI1P+ekwUYRg3vNeI5lKOohBMf98WLv5A+KGKouxHkJC8fPb3BjkfEJXAdodiZ40sdcG7/jW4STUYGZ9gs13w+oZQk3sKwZQV1ZoQz57Q7+oUQV5y3otsAWnmsORZqDaZPca+azfzT4HL6/qan1HeJzF8wom0Katp8nOFyKoHuto0DKo6CdhXSvaPFtD7noAbpTfXZgiowSjRcHTFz342wzoneZnvhThCEb8zwPCSkm7e+9zzZQIeJ1dYXUqidNQxvh2TMyQOW9yYaymx4Mt7W76amupjfyAQcnRrek70YLW0aMkBu2e7uJedQdfa1lZKVguaduL1UaqY7BY4ERE2la/6seInXILFr3jTcerTZ5lyNrz0VhkBu/gIN14UEch06CSSlpnSWURxWXGI6FsxjFAF7gAi6xN8v2Pmf4IpWtTGOU/zrFffa6HkjhqII1N3zYiA+tFdWzS9tFYiddcuHm7X/YWKI7nVZFjBQpelK01Uvq1f5/uIbqLrfZuQgkGIC8u8pisgIkHXTtpZJhQioml6WttZMhLZ4pcixl0ZyAQYavetzuOATUVCAow+iyAuOfPzZoJyGK5j9HXOv7JPu4WdJItrykuUEjjVoDr+pVnkTmv4ZTlzVCR4DyvQ00SCFe+ac4d5q1IlUXbG844LElGhBDlgyScwZxlY0EFWhoKMq21/C2FYUl4RzTxTNkIaRavcHVYqCla9pa32DsvOvLboyqqoL3inFqc7UaETEXT2xT4QCVTVBJMvfkMncHR6AA5Ol4b7u/4FK0U0KViBimZ82ciTIybztdZq312vyQGm9hfrYG4maDObbVNZohg3/ufEBQXBFDpM4pbYvw1SEgajOWDy83ugfY5K0LhjYmK4lxzSvwdJKIyZr3x4VGQEqV0FgBPbetfQTqsXoXqf/BkESkkOarEj2np23qGSpqgTSRzVjZX0wICEpyb8KhEK4O83W/x8WTucEuyBg2SNeVbLwikZDYzhW0A57rblVaeuf4nea9DQLeHNjwLJs9/z1xhKN/VXzSoPS3qWlUiKqbAtPgwCJNHyCGn7J9GDESTnVOoPKUiwOU8W67X4+MgtL/QBcJug5tjbQdRfO/W6h0eaaJLoc22OiOdqgr52eUzrcU2y2SxdbyONsHae3725cigcUa3ocRJHtU0uxQPD5gDJADq/vuMB2kOAt7Al2EIYtUNTd9QqXP+2EBnqUJg9nGCjVXko0seDBUbFRZTH+w4wlnXqE0aFY+rHM367GW3yXs7g8W+6FmBLB4WZw3wkC5fV2IAnyP2XGVIf643TuK6EBBQSlJwTmm29lHRGnEwIM3RH+B3Gk93o9U+7TP4arE2wcrE3NzSx2kN4IFF/e0u1ehCb6N994jqcm9HZu+dAekMr8enHulX91BfoRm/8LRRossbi0XirU1+kWI9ltbcSX1FfAi+/rAxzji3ZmKPSgKo5B8l216g5DujBdpKuqfYezG3qR0rU/KmyDyAOO4ahpaec4JvGxBHHqcrmnaM93iNDg+mIEfBJiwuCvel+cZJgN+BaS/IiFmrSvQ+xnSrCHPU1+spyJu/UswgXuVXoDM0mOFLVKSY/BuHjNr9Fds2Q6OlDiPXZVvWApELQScrFP9i9UfQpOmc3ytzAvfKpWlXwkmNtP6Yu4L8TUeSmAiKBbRD7nHhnGOQjPYbrRWSHsB7hwXxxvDSUXOx8YvxQZQNvTbVjppeELdXSFcaqtAbiLifJTPrzr0JUOA171654dLlmJB1t7KLfa8WHbe+qMhy1w+E6EvVbFzuP26RBnlq4xmMUbugdJOmDFxs6LGMmM8DV1VFkd8ofPiRjbN8k4eMcxCMbxnmHqdjXK48bXjVSMdsOkVLrCHVq0Y03H8k2c1WAT3IBpkhOKsZS/t/8arYcfXMKe7KNPQchQCXXC/+CQ4VmVehsZe49B0S5ovar2yUNkBLkvFTtrYtKesk0YkoLTcFDLNdVHuGFN2qNVHfaCNx+WJnQe78gOh919JwTMNi2Sa9UjwNdL4JJgfaWmVD4561l/Fw1JmxPmQ2AiycWqzU+8TaVAqiIBPQRp+BUVnFDDcbzGWLtJS7aN/kJqhfni/j3uQD8BG4GghLYSVE1+7KWCxtQsKQXPhbQd5KeF2LOSlyiMFyyo0cB1OArJvSfkYlf/9CdajTfYMyb4pgTmfRVPgdgn6Wqds48dR+satXjVUOWj0/D3tsntcbTEn0D56+DDqNSZmNxHwFQWCC9bscUa1quCOgI6487xMY6oYxJLM3JiZmxrVKjxMrmw0NBUbG8q8xKtwwgo2TvGkkcbRl9PpJSymsFcpqnehGUcE1WFoaJscuuutkxw7fOUSYKANHUqe/9FB/DSkaVsFHhEn3dHXQSyqmWXwBjMCXb+zO24N5WO74fts4JJ29hYMQpWqGaED8OD0fnyneyaby5ZpA9XjP3pyk3BlyEt969BV0RNXxahyeLahjIBHx//csKqq21Hd25BjraPmYQ+8mv8ldmvsucJrQ81POfwH+AMy3Kk3zHuDcMzlhwhXjMOYn9inAySqQcb8ZhCv3NUZi+LN9G3SMyMBhtaRpVf1xxAPnC7mSmAsza8uWCMKzoGLvjA4uKBkUswbi07jiqz3iMcIx0gpn436lhoVfKVhI/cvbPrjEmWqjKQ03fRh4xPeeCQC9+j0ADJeXVttNJirB+hd7WUxcpaU2TE6SNtH02tRZOTtXPQsBdhlOd1d6SoGdN0o31AGTmwgXJTAoxJr+SqzUnFgXuWmYkQG6MpDSD1B1+951irfDUTEKaVNvb/XplpI6HHnzaqFUE8+LoQvF2fqFOV10+UNSk+78bZ1ODbHTBKyS5JJBz2d3QRFOEGpnavoF1mY6/XVZjjjxRZp5Iw9PH1rkjlQlmZ/SdpysAxDvnlQJhhj38O2RrSBRqLCQx2/uJkJvZeXVOjq//zAL87ZntUrMDDYz8YQ+I91s4JNOR+JepNXQ/DF/8uOQx2DdBWH2OLXIZcaqxsxJoRDF2EUBcHw2C8Gpk+ty0XTQZvmxCdR9VagKHFMdrHnA5Hxr1+O9oj/WuTtm1+aszBeI3Ks7UFdkQn+HD8TT2hrE2QOZ5Hnc6ie/I9/T4ePSmrFBZd4zpuH46Eve1lqSfCND8cLTU6ZQ+xlY8AAAAAAAAAAAA==";
