"use client";

import { useEffect } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Service = { n: string; title: string; lead: string; points: string[]; icon: string };
type Step = { n: string; sub: string; points: string[] };

const T: Record<Lang, { title: string; kicker: string; h1a: string; h1b: string; lead: string; cta: string; all: string; methodTitle: string; methodLead: string; ctaTitle: string; ctaText: string; services: Service[]; steps: Step[] }> = {
  FR: {
    title: "Nos services de cybersécurité | Horizon Cyber Defense",
    kicker: "NOS SERVICES", h1a: "Une protection complète, ", h1b: "du réseau au cloud.",
    lead: "Horizon Cyber Defense accompagne les PME et les collectivités : diagnostic, protection, surveillance et formation, avec une approche simple et sans jargon.",
    cta: "Demander un diagnostic", all: "Ce que nous faisons pour vous",
    methodTitle: "Notre méthode en 3 étapes", methodLead: "On regarde, on protège, puis on vous rend autonome.",
    ctaTitle: "Parlons de votre sécurité", ctaText: "Décrivez-nous votre situation : nous revenons vers vous avec les priorités à traiter.",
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
    steps: [
      { n: "01", sub: "Diagnostic & Audit de Cybersécurité", points: ["Nous évaluons la sécurité de votre infrastructure informatique.", "Nous analysons vos réseaux, systèmes, accès et solutions cloud.", "Nous identifions les vulnérabilités et les risques prioritaires.", "Vous recevez des recommandations concrètes et un plan d’action adapté."] },
      { n: "02", sub: "Protection adaptée aux PME", points: ["Nous renforçons la sécurité de votre infrastructure informatique.", "Protection de vos réseaux, serveurs et environnements cloud.", "Sécurisation des accès, messageries et données sensibles.", "Mise en place de sauvegardes et de mesures de protection adaptées.", "Vérification et tests pour garantir une configuration fiable."] },
      { n: "03", sub: "Autonomie & Accompagnement", points: ["Nous formons vos collaborateurs aux enjeux de la cybersécurité.", "Identification du phishing, des cyberattaques et des comportements à risque.", "Apprentissage des bons réflexes face aux incidents informatiques.", "Mise à disposition de guides pratiques et de procédures d'urgence.", "Accompagnement et suivi pour une sécurité durable."] },
    ],
  },
  EN: {
    title: "Our cybersecurity services | Horizon Cyber Defense",
    kicker: "OUR SERVICES", h1a: "Complete protection, ", h1b: "from network to cloud.",
    lead: "Horizon Cyber Defense supports small businesses and local authorities: assessment, protection, monitoring and training, with a simple, jargon-free approach.",
    cta: "Request a diagnosis", all: "What we do for you",
    methodTitle: "Our method in 3 steps", methodLead: "We look, we protect, then we make you independent.",
    ctaTitle: "Let's talk about your security", ctaText: "Tell us about your situation: we will get back to you with the priorities to address.",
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
    steps: [
      { n: "01", sub: "Cybersecurity Assessment & Audit", points: ["We assess the security of your IT infrastructure.", "We analyze your networks, systems, access and cloud solutions.", "We identify vulnerabilities and priority risks.", "You receive concrete recommendations and a tailored action plan."] },
      { n: "02", sub: "Protection tailored to SMEs", points: ["We strengthen the security of your IT infrastructure.", "Protection of your networks, servers and cloud environments.", "Securing access, email and sensitive data.", "Setting up backups and suitable protection measures.", "Verification and testing to guarantee a reliable configuration."] },
      { n: "03", sub: "Independence & Support", points: ["We train your employees on cybersecurity challenges.", "Identifying phishing, cyberattacks and risky behavior.", "Learning the right reflexes when facing IT incidents.", "Practical guides and emergency procedures provided.", "Support and follow-up for lasting security."] },
    ],
  },
};

export default function ServicesPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = T[lang];
  useEffect(() => { document.title = t.title; }, [t.title]);
  return (
    <SiteShell active="services" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <main>
        <section className="st-hero">
          <p className="st-kick">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
          <a className="st-btn" href="/#contact">{t.cta}</a>
        </section>
        <section className="st-sec" aria-labelledby="svc-h">
          <h2 id="svc-h">{t.all}</h2>
          <div className="st-grid">
            {t.services.map((s) => (
              <article className="st-card" key={s.n}>
                <div className="st-ic" aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p className="lead">{s.lead}</p>
                <ul className="st-list">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section className="st-sec" aria-labelledby="mth-h">
          <h2 id="mth-h">{t.methodTitle}</h2>
          <p className="st-lead" style={{ marginBottom: 18 }}>{t.methodLead}</p>
          <div className="st-steps">
            {t.steps.map((s) => (
              <article className="st-card" key={s.n}>
                <div className="st-num">{s.n}</div>
                <h3>{s.sub}</h3>
                <ul className="st-list" style={{ marginTop: 10 }}>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section className="st-cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <a className="st-btn" href="/#contact">{t.cta}</a>
        </section>
      </main>
    </SiteShell>
  );
}
