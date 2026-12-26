"use client";

import { useEffect } from "react";
import { SiteShell, usePrefs, type Lang } from "./chrome";

export type PillarId = "cybersecurite" | "cloud" | "data" | "formation";
const ORDER: PillarId[] = ["cybersecurite", "cloud", "data", "formation"];

type Pillar = { name: string; title: string; kicker: string; h1a: string; h1b: string; lead: string; short: string; items: [string, string, string?][]; ctaTitle: string; ctaText: string };
type Dict = { cta: string; what: string; others: string; services: string; servicesText: string; contact: string; pillars: Record<PillarId, Pillar> };

const T: Record<Lang, Dict> = {
  FR: {
    cta: "Demander un diagnostic", what: "Ce que nous faisons pour vous", others: "Nos autres expertises",
    services: "Services", servicesText: "Voir tous nos services", contact: "Nous contacter",
    pillars: {
      cybersecurite: {
        name: "Cybersécurité", title: "Cybersécurité | Horizon Cyber Defense", kicker: "CYBERSÉCURITÉ",
        h1a: "Protégez votre activité ", h1b: "contre les cyberattaques.",
        lead: "Audit, tests d’intrusion, surveillance continue : nous repérons les failles avant les attaquants et nous vous aidons à les corriger.",
        short: "Audit, pentest, SOC / SIEM…",
        items: [
          ["🔍", "Audit et diagnostic de sécurité", "Nous analysons votre infrastructure informatique afin d’identifier les risques et les faiblesses de sécurité. Nous évaluons vos systèmes, réseaux, accès et configurations pour détecter les points sensibles. Chaque diagnostic permet de mieux comprendre votre niveau de protection face aux cybermenaces. Vous recevez des recommandations concrètes et un plan d’action hiérarchisé pour renforcer durablement votre sécurité."],
          ["🎯", "Tests d’intrusion (Pentest)", "Nous évaluons la résistance de vos systèmes face aux tentatives d’intrusion grâce à des tests de sécurité réalisés dans un cadre autorisé. Ces simulations permettent d’identifier les failles susceptibles d’être exploitées par des attaquants. Nous analysons les vulnérabilités découvertes et leurs conséquences potentielles sur votre activité. Un rapport détaillé vous aide à prioriser les corrections et à améliorer votre niveau de protection."],
          ["📡", "SOC / SIEM et surveillance", "Nous vous accompagnons dans la surveillance et l’analyse des événements de sécurité de votre infrastructure. La centralisation des journaux permet d’identifier les comportements suspects et les anomalies. Nous contribuons à améliorer la détection des incidents et la compréhension des alertes. Notre approche vise à renforcer votre capacité de réaction et à limiter les conséquences des cyberattaques."],
          ["🛠", "Gestion des vulnérabilités", "Nous identifions les vulnérabilités présentes dans vos systèmes, applications et équipements réseau. Chaque faiblesse est évaluée selon sa criticité et son impact potentiel sur votre organisation. Nous définissons les actions correctives prioritaires pour réduire votre exposition aux risques. Un suivi régulier contribue à maintenir un environnement informatique plus fiable et sécurisé."],
          ["🌐", "Sécurité réseau et Microsoft 365", "Nous renforçons la sécurité de vos réseaux et de vos environnements Microsoft 365. Nous analysons les accès, les identités, les configurations et les mécanismes de protection de vos données. Nous vous accompagnons dans la mise en place de mesures adaptées, notamment l’authentification multifacteur et la sécurisation des échanges. Notre objectif est de protéger vos communications, vos collaborateurs et vos ressources professionnelles."],
          ["🛡", "Protection contre les cyberattaques", "Nous vous accompagnons dans la prévention des cyberattaques et la protection de vos ressources numériques. Nous proposons des mesures adaptées pour réduire les risques liés aux rançongiciels, à l’hameçonnage et aux accès non autorisés. Nous renforçons les dispositifs de sécurité afin de mieux protéger vos systèmes et vos données sensibles. Notre approche associe prévention, sensibilisation et amélioration continue pour renforcer la résilience de votre organisation."],
        ],
        ctaTitle: "Parlons de votre sécurité", ctaText: "Décrivez-nous votre situation : nous revenons vers vous avec les priorités à traiter.",
      },
      cloud: {
        name: "Cloud", title: "Cloud | Horizon Cyber Defense", kicker: "CLOUD",
        h1a: "Des infrastructures cloud ", h1b: "solides et maîtrisées.",
        lead: "Cloud public, serveurs locaux ou les deux : nous concevons, sécurisons et administrons votre infrastructure pour qu’elle reste disponible.",
        short: "Azure, hybride, Kubernetes…",
        items: [
          ["☁️", "Microsoft Azure et Azure Arc", "Nous vous accompagnons dans le déploiement, la gestion et la sécurisation de vos environnements Microsoft Azure. Grâce à Azure Arc, nous facilitons l’administration de vos ressources hébergées dans le cloud et sur vos infrastructures locales. Nous optimisons la configuration, la supervision et la gouvernance de vos systèmes pour améliorer leur fiabilité. Notre objectif est de vous offrir une infrastructure cloud sécurisée, évolutive et adaptée aux besoins de votre organisation."],
          ["🔗", "Infrastructures hybrides", "Nous vous accompagnons dans l’intégration de vos infrastructures locales avec les services cloud. Cette approche permet de combiner les avantages de vos équipements existants avec la flexibilité des environnements hébergés. Nous veillons à améliorer la connectivité, la sécurité et la gestion de vos ressources informatiques. Vous bénéficiez d’une infrastructure cohérente, évolutive et adaptée aux exigences de votre activité."],
          ["🖥", "Virtualisation VMware et Hyper-V", "Nous vous accompagnons dans la conception, le déploiement et l’administration de vos environnements virtualisés VMware et Hyper-V. La virtualisation permet de mieux exploiter vos ressources matérielles et de simplifier la gestion de vos serveurs. Nous intervenons sur la configuration, la maintenance et l’optimisation de vos machines virtuelles. Notre approche vise à améliorer la disponibilité, les performances et la sécurité de votre infrastructure informatique."],
          ["📦", "Kubernetes et conteneurisation", "Nous vous accompagnons dans la mise en place et la gestion d’environnements basés sur les conteneurs et Kubernetes. Ces technologies facilitent le déploiement, l’organisation et l’évolution de vos applications. Nous vous aidons à structurer vos environnements pour améliorer leur fiabilité, leur sécurité et leur maintenance. Notre objectif est de vous permettre d’adopter des solutions modernes, flexibles et adaptées à vos projets numériques."],
          ["⚙️", "Administration Linux et Windows Server", "Nous assurons l’installation, la configuration et l’administration de vos serveurs Linux et Windows Server. Nous intervenons sur la gestion des utilisateurs, des services, des accès et des paramètres de sécurité. Nous vous accompagnons dans les opérations de maintenance, de mise à jour et d’optimisation de vos systèmes. Notre objectif est de garantir des environnements stables, sécurisés et adaptés aux besoins de votre organisation."],
          ["💾", "Sauvegarde et continuité d’activité", "Nous vous accompagnons dans la mise en place de stratégies de sauvegarde adaptées à vos données et à vos infrastructures. Nous analysons les risques de perte de données et définissons des solutions pour faciliter leur restauration. Nous contribuons à préparer votre organisation aux incidents informatiques grâce à des procédures de reprise adaptées. Notre approche vise à limiter les interruptions de service et à préserver la continuité de vos activités."],
        ],
        ctaTitle: "Parlons de votre infrastructure", ctaText: "Décrivez-nous votre environnement : nous revenons vers vous avec des pistes concrètes.",
      },
      data: {
        name: "Data", title: "Data | Horizon Cyber Defense", kicker: "DATA",
        h1a: "Donnez de la valeur à vos données, ", h1b: "en toute sécurité.",
        lead: "Analyse, automatisation, intelligence artificielle et récupération : nous exploitons et protégeons vos données.",
        short: "Analyse, IA, logs de sécurité…",
        items: [
          ["📊", "Analyse et traitement des données", "Nous vous accompagnons dans la collecte, l’organisation et l’analyse de vos données pour en exploiter pleinement le potentiel. Nous transformons les informations brutes en indicateurs pertinents pour faciliter vos prises de décision. Nous veillons à améliorer la qualité, la cohérence et la fiabilité de vos données. Notre objectif est de vous aider à mieux comprendre votre activité et à identifier de nouvelles opportunités d’amélioration."],
          ["🗄", "Big Data et automatisation", "Nous vous accompagnons dans la gestion et le traitement de volumes importants de données grâce à des solutions adaptées à votre infrastructure. Nous mettons en place des processus automatisés pour simplifier les tâches répétitives et améliorer l’efficacité de vos opérations. Nous facilitons l’intégration, l’organisation et l’exploitation des données issues de différentes sources. Notre approche vise à optimiser vos ressources, réduire les interventions manuelles et accélérer vos traitements."],
          ["🤖", "Intelligence artificielle", "Nous vous accompagnons dans l’intégration de solutions d’intelligence artificielle adaptées à vos besoins professionnels. Nous explorons les possibilités d’automatisation, d’analyse intelligente et d’assistance à la décision pour améliorer vos processus. Nous vous aidons à identifier les applications concrètes de l’IA tout en tenant compte de la sécurité et de la confidentialité de vos données. Notre objectif est de rendre l’intelligence artificielle accessible, utile et créatrice de valeur pour votre organisation."],
          ["📋", "Analyse des logs de sécurité", "Nous analysons les journaux d’événements de vos systèmes, serveurs, applications et équipements réseau afin d’identifier les activités inhabituelles. La centralisation et la corrélation des informations permettent de mieux comprendre les événements de sécurité. Nous vous accompagnons dans la détection des anomalies, l’investigation des incidents et l’amélioration de votre visibilité sur l’infrastructure. Notre approche contribue à renforcer votre capacité de surveillance et à anticiper les risques informatiques."],
          ["♻️", "Récupération de données", "Nous vous accompagnons dans l’évaluation des possibilités de récupération de données perdues, supprimées ou devenues inaccessibles. Nous étudions les situations rencontrées sur différents supports, notamment les ordinateurs, disques de stockage et appareils mobiles. Nous privilégions une approche méthodique afin de limiter les risques d’aggravation de la perte de données. Notre objectif est de rechercher les solutions de récupération les plus adaptées, dans le respect de la confidentialité et de l’intégrité de vos informations."],
          ["📈", "Tableaux de bord et visualisation", "Nous concevons des tableaux de bord permettant de visualiser clairement les informations essentielles à votre activité. Nous transformons vos données en graphiques, indicateurs et rapports faciles à comprendre et à exploiter. Nous vous accompagnons dans le suivi des performances, l’identification des tendances et la surveillance de vos indicateurs clés. Notre objectif est de vous offrir une vision synthétique et actualisée pour faciliter vos décisions stratégiques et opérationnelles."],
        ],
        ctaTitle: "Parlons de vos données", ctaText: "Décrivez-nous votre besoin : nous revenons vers vous avec une première approche.",
      },
      formation: {
        name: "Formation", title: "Formation | Horizon Cyber Defense", kicker: "FORMATION",
        h1a: "Des équipes formées, ", h1b: "une entreprise mieux protégée.",
        lead: "Sensibilisation, ateliers pratiques et exercices concrets : nous aidons vos collaborateurs à reconnaître les risques et à bien réagir.",
        short: "Phishing, PME, ateliers…",
        items: [
          ["🎓", "Sensibilisation à la cybersécurité", "Nous vous accompagnons dans la compréhension des risques numériques et l’adoption des bonnes pratiques de cybersécurité. Nos formations permettent d’identifier les principales menaces, notamment les cyberattaques, les logiciels malveillants et les tentatives de fraude. Nous privilégions une approche pédagogique accessible, illustrée par des situations concrètes et des exemples du quotidien. Notre objectif est de développer les bons réflexes pour protéger vos informations, vos équipements et votre environnement numérique."],
          ["🔐", "Formation contre le phishing", "Nous vous formons à reconnaître les tentatives d’hameçonnage par e-mail, SMS et autres moyens de communication numérique. À travers des exemples réalistes, nous expliquons comment identifier les messages frauduleux, les liens suspects et les demandes inhabituelles. Nos ateliers permettent d’apprendre à vérifier les informations avant de communiquer des données sensibles ou d’effectuer une action. Notre objectif est de renforcer votre vigilance et de réduire les risques liés aux fraudes numériques."],
          ["🏢", "Sécurité informatique pour les PME", "Nous proposons des formations adaptées aux petites et moyennes entreprises afin de renforcer la sécurité de leur environnement informatique. Nous abordons les bonnes pratiques concernant les mots de passe, les sauvegardes, la messagerie professionnelle et la protection des données. Nos interventions tiennent compte des contraintes opérationnelles et des ressources disponibles dans chaque organisation. Notre objectif est de permettre aux dirigeants et collaborateurs d’adopter des mesures simples, efficaces et durables."],
          ["🧪", "Ateliers pratiques", "Nous organisons des ateliers interactifs permettant de découvrir et d’appliquer les principes essentiels de la cybersécurité. Les participants travaillent sur des situations concrètes, des démonstrations techniques et des exercices adaptés à leur niveau. Nous privilégions l’apprentissage par la pratique pour faciliter la compréhension des risques et des solutions de protection. Notre objectif est de développer des compétences directement applicables dans un environnement personnel ou professionnel."],
          ["☁️", "Formation Cloud et virtualisation", "Nous vous accompagnons dans la découverte et la maîtrise des technologies cloud et des environnements virtualisés. Nos formations abordent notamment Microsoft Azure, Azure Arc, VMware, Hyper-V et les principes de gestion des infrastructures hybrides. Nous associons les explications théoriques à des démonstrations et des exercices pratiques pour faciliter l’apprentissage. Notre objectif est de vous aider à développer des compétences techniques en administration, déploiement et sécurisation des infrastructures modernes."],
          ["✅", "Quiz interactifs et exercices", "Nous proposons des quiz interactifs et des exercices pédagogiques pour évaluer et renforcer les connaissances en cybersécurité. Les participants peuvent tester leurs réflexes face à différentes situations, notamment les tentatives de phishing, les risques numériques et les incidents de sécurité. Chaque activité favorise la compréhension des bonnes pratiques grâce à des explications claires et des corrections adaptées. Notre objectif est de rendre l’apprentissage plus dynamique, participatif et efficace, tout en permettant de mesurer les progrès réalisés."],
        ],
        ctaTitle: "Parlons de votre formation", ctaText: "Dites-nous qui former et sur quels sujets : nous vous proposons un programme adapté.",
      },
    },
  },
  EN: {
    cta: "Request a diagnosis", what: "What we do for you", others: "Our other areas of expertise",
    services: "Services", servicesText: "See all our services", contact: "Contact us",
    pillars: {
      cybersecurite: {
        name: "Cybersecurity", title: "Cybersecurity | Horizon Cyber Defense", kicker: "CYBERSECURITY",
        h1a: "Protect your business ", h1b: "from cyberattacks.",
        lead: "Audits, penetration tests, continuous monitoring: we find weaknesses before attackers do and help you fix them.",
        short: "Audit, pentest, SOC / SIEM…",
        items: [
          ["🔍", "Security audit and assessment", "We analyze your IT infrastructure to identify security risks and weaknesses. We assess your systems, networks, access and configurations to find the sensitive points. Each assessment gives you a clearer view of your level of protection against cyber threats. You receive practical recommendations and a prioritized action plan to strengthen your security for the long term."],
          ["🎯", "Penetration testing (pentest)", "We assess how well your systems resist intrusion attempts through security tests carried out within an authorized framework. These simulations reveal the weaknesses an attacker could exploit. We analyze the vulnerabilities found and their potential impact on your business. A detailed report helps you prioritize fixes and improve your level of protection."],
          ["📡", "SOC / SIEM and monitoring", "We support you in monitoring and analyzing the security events of your infrastructure. Centralizing logs makes it possible to spot suspicious behavior and anomalies. We help improve incident detection and the understanding of alerts. Our approach aims to strengthen your ability to react and to limit the consequences of cyberattacks."],
          ["🛠", "Vulnerability management", "We identify the vulnerabilities in your systems, applications and network equipment. Each weakness is rated by its criticality and its potential impact on your organization. We define the priority corrective actions to reduce your exposure to risk. Regular follow-up helps keep your IT environment more reliable and secure."],
          ["🌐", "Network and Microsoft 365 security", "We strengthen the security of your networks and Microsoft 365 environments. We review access, identities, configurations and the mechanisms that protect your data. We help you put suitable measures in place, including multi-factor authentication and secure exchanges. Our goal is to protect your communications, your people and your business resources."],
          ["🛡", "Protection against cyberattacks", "We support you in preventing cyberattacks and protecting your digital assets. We propose suitable measures to reduce the risks linked to ransomware, phishing and unauthorized access. We reinforce your security controls to better protect your systems and sensitive data. Our approach combines prevention, awareness and continuous improvement to strengthen your organization’s resilience."],
        ],
        ctaTitle: "Let’s talk about your security", ctaText: "Tell us about your situation: we will get back to you with the priorities to address.",
      },
      cloud: {
        name: "Cloud", title: "Cloud | Horizon Cyber Defense", kicker: "CLOUD",
        h1a: "Cloud infrastructure ", h1b: "that is solid and under control.",
        lead: "Public cloud, on-premises servers or both: we design, secure and administer your infrastructure so it stays available.",
        short: "Azure, hybrid, Kubernetes…",
        items: [
          ["☁️", "Microsoft Azure and Azure Arc", "We support you in deploying, managing and securing your Microsoft Azure environments. With Azure Arc, we make it easier to administer resources hosted in the cloud and on your local infrastructure. We optimize the configuration, monitoring and governance of your systems to improve their reliability. Our goal is to give you a secure, scalable cloud infrastructure suited to your organization’s needs."],
          ["🔗", "Hybrid infrastructure", "We support you in integrating your on-premises infrastructure with cloud services. This approach combines the strengths of your existing equipment with the flexibility of hosted environments. We work to improve the connectivity, security and management of your IT resources. You get a consistent, scalable infrastructure that fits the demands of your business."],
          ["🖥", "VMware and Hyper-V virtualization", "We support you in designing, deploying and administering your VMware and Hyper-V virtualized environments. Virtualization makes better use of your hardware and simplifies server management. We handle the configuration, maintenance and optimization of your virtual machines. Our approach aims to improve the availability, performance and security of your IT infrastructure."],
          ["📦", "Kubernetes and containers", "We support you in setting up and managing environments based on containers and Kubernetes. These technologies make it easier to deploy, organize and evolve your applications. We help you structure your environments to improve their reliability, security and maintenance. Our goal is to let you adopt modern, flexible solutions suited to your digital projects."],
          ["⚙️", "Linux and Windows Server administration", "We handle the installation, configuration and administration of your Linux and Windows Server machines. We take care of user management, services, access and security settings. We support you with maintenance, updates and optimization of your systems. Our goal is to ensure stable, secure environments suited to your organization’s needs."],
          ["💾", "Backup and business continuity", "We support you in putting backup strategies in place that fit your data and infrastructure. We analyze the risks of data loss and define solutions that make restoration easier. We help prepare your organization for IT incidents with suitable recovery procedures. Our approach aims to limit service interruptions and protect the continuity of your activities."],
        ],
        ctaTitle: "Let’s talk about your infrastructure", ctaText: "Describe your environment: we will get back to you with practical options.",
      },
      data: {
        name: "Data", title: "Data | Horizon Cyber Defense", kicker: "DATA",
        h1a: "Get value from your data, ", h1b: "securely.",
        lead: "Analysis, automation, artificial intelligence and recovery: we put your data to work and keep it protected.",
        short: "Analysis, AI, security logs…",
        items: [
          ["📊", "Data analysis and processing", "We support you in collecting, organizing and analyzing your data to make the most of its potential. We turn raw information into meaningful indicators that make decisions easier. We work to improve the quality, consistency and reliability of your data. Our goal is to help you better understand your business and spot new opportunities for improvement."],
          ["🗄", "Big Data and automation", "We support you in managing and processing large volumes of data with solutions suited to your infrastructure. We set up automated processes to simplify repetitive tasks and make your operations more efficient. We make it easier to integrate, organize and use data coming from different sources. Our approach aims to optimize your resources, reduce manual work and speed up your processing."],
          ["🤖", "Artificial intelligence", "We support you in integrating artificial intelligence solutions suited to your business needs. We explore the possibilities of automation, intelligent analysis and decision support to improve your processes. We help you identify concrete uses of AI while taking the security and confidentiality of your data into account. Our goal is to make artificial intelligence accessible, useful and valuable for your organization."],
          ["📋", "Security log analysis", "We analyze the event logs of your systems, servers, applications and network equipment to spot unusual activity. Centralizing and correlating the information gives a better understanding of security events. We support you in detecting anomalies, investigating incidents and improving your visibility into the infrastructure. Our approach helps strengthen your monitoring capability and anticipate IT risks."],
          ["♻️", "Data recovery", "We support you in assessing the options for recovering data that is lost, deleted or no longer accessible. We look at situations on different media, including computers, storage drives and mobile devices. We favor a methodical approach to limit the risk of making the data loss worse. Our goal is to find the most suitable recovery solutions, while respecting the confidentiality and integrity of your information."],
          ["📈", "Dashboards and visualization", "We design dashboards that clearly show the information that matters to your business. We turn your data into charts, indicators and reports that are easy to understand and use. We support you in tracking performance, spotting trends and monitoring your key indicators. Our goal is to give you a concise, up-to-date view to support your strategic and operational decisions."],
        ],
        ctaTitle: "Let’s talk about your data", ctaText: "Describe your need: we will get back to you with a first approach.",
      },
      formation: {
        name: "Training", title: "Training | Horizon Cyber Defense", kicker: "TRAINING",
        h1a: "Trained teams, ", h1b: "a better protected business.",
        lead: "Awareness sessions, hands-on workshops and practical exercises: we help your people spot risks and react well.",
        short: "Phishing, small business, workshops…",
        items: [
          ["🎓", "Cybersecurity awareness", "We support you in understanding digital risks and adopting good cybersecurity practices. Our training helps you recognize the main threats, including cyberattacks, malware and fraud attempts. We favor an accessible teaching approach, illustrated with real situations and everyday examples. Our goal is to build the right reflexes to protect your information, your equipment and your digital environment."],
          ["🔐", "Anti-phishing training", "We train you to recognize phishing attempts by e-mail, text message and other digital channels. Through realistic examples, we explain how to spot fraudulent messages, suspicious links and unusual requests. Our workshops teach you to verify information before sharing sensitive data or taking an action. Our goal is to strengthen your vigilance and reduce the risks of digital fraud."],
          ["🏢", "IT security for small businesses", "We offer training tailored to small and medium-sized businesses to strengthen the security of their IT environment. We cover good practices for passwords, backups, business e-mail and data protection. Our sessions take into account the operational constraints and resources of each organization. Our goal is to let managers and staff adopt simple, effective and lasting measures."],
          ["🧪", "Hands-on workshops", "We run interactive workshops to discover and apply the essential principles of cybersecurity. Participants work on real situations, technical demonstrations and exercises suited to their level. We favor learning by doing to make risks and protective solutions easier to understand. Our goal is to build skills that can be applied directly in a personal or professional setting."],
          ["☁️", "Cloud and virtualization training", "We support you in discovering and mastering cloud technologies and virtualized environments. Our training covers Microsoft Azure, Azure Arc, VMware, Hyper-V and the principles of hybrid infrastructure management. We combine theory with demonstrations and hands-on exercises to make learning easier. Our goal is to help you develop technical skills in administering, deploying and securing modern infrastructure."],
          ["✅", "Interactive quizzes and exercises", "We offer interactive quizzes and educational exercises to assess and strengthen cybersecurity knowledge. Participants can test their reflexes in different situations, including phishing attempts, digital risks and security incidents. Each activity builds understanding of good practices through clear explanations and tailored feedback. Our goal is to make learning more dynamic, participatory and effective, while letting you measure the progress made."],
        ],
        ctaTitle: "Let’s talk about your training", ctaText: "Tell us who to train and on which topics: we will propose a suitable programme.",
      },
    },
  },
};

const EXTRA_CSS = `
.pl-ch{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 22px}
.pl-ch a{padding:7px 16px;border-radius:999px;border:1px solid var(--line);background:var(--chip);color:var(--fg);font-size:.82rem;text-decoration:none;font-weight:600}
.pl-ch a.pl-quiz{border:1px dashed #22d3ee;color:#7fefff;background:rgba(34,211,238,.08);box-shadow:0 0 14px rgba(34,211,238,.35)}
.pl-ch a.pl-quiz:hover{background:rgba(34,211,238,.18)}
.pl-ch a:hover{border-color:var(--acc)}.pl-ch a[aria-current="page"]{background:var(--acc);border-color:var(--acc);color:#04142a}
.pl-d{color:var(--mut);font-size:.88rem;line-height:1.6;margin:10px 0 0}
.pl-o{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.pl-o a{display:block;padding:16px;border-radius:12px;border:1px solid var(--line);background:var(--card);text-decoration:none;font-size:.88rem;color:var(--mut)}
.pl-o a:hover{border-color:var(--acc)}.pl-o b{display:block;color:var(--acc);margin-bottom:2px;font-size:.95rem}
@media (max-width:900px){.pl-o{grid-template-columns:1fr 1fr}}
@media (max-width:620px){.pl-o{grid-template-columns:1fr}}
`;

export default function PillarPage({ id }: { id: PillarId }) {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const d = T[lang];
  const p = d.pillars[id];
  useEffect(() => { document.title = p.title; }, [p.title]);
  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: EXTRA_CSS }} />
      <main id="contenu">
        <section className="st-hero">
          <p className="st-kick">{p.kicker}</p>
          <div className="pl-ch">
            {ORDER.map((k) => <a key={k} href={"/" + k} aria-current={k === id ? "page" : undefined}>{d.pillars[k].name}</a>)}
            {id === "formation" && <a className="pl-quiz" href="/academy">🧠 Quiz</a>}
          </div>
          <h1>{p.h1a}<em>{p.h1b}</em></h1>
          <p className="st-lead">{p.lead}</p>
          <a className="st-btn" href="/#contact">{d.cta}</a>
        </section>
        <section className="st-sec" aria-labelledby="pl-what">
          <h2 id="pl-what">{d.what}</h2>
          <div className="st-grid">
            {p.items.map(([ic, label, desc]) => (
              <article className="st-card" key={label}>
                <div className="st-ic" aria-hidden="true">{ic}</div>
                <h3>{label}</h3>
                {desc && <p className="pl-d">{desc}</p>}
              </article>
            ))}
          </div>
        </section>
        <section className="st-sec" aria-labelledby="pl-other">
          <h2 id="pl-other">{d.others}</h2>
          <div className="pl-o">
            {ORDER.filter((k) => k !== id).map((k) => <a key={k} href={"/" + k}><b>{d.pillars[k].name}</b>{d.pillars[k].short}</a>)}
            <a href="/services"><b>{d.services}</b>{d.servicesText}</a>
          </div>
        </section>
        <section className="st-cta">
          <h2>{p.ctaTitle}</h2>
          <p>{p.ctaText}</p>
          <a className="st-btn" href="/#contact">{d.contact}</a>
        </section>
      </main>
    </SiteShell>
  );
}
