"use client";

import { useEffect } from "react";
import { SiteShell, usePrefs, type Lang } from "./chrome";

export type PillarId = "cybersecurite" | "cloud" | "data" | "formation";
const ORDER: PillarId[] = ["cybersecurite", "cloud", "data", "formation"];

type Pillar = { name: string; title: string; kicker: string; h1a: string; h1b: string; lead: string; short: string; items: [string, string][]; ctaTitle: string; ctaText: string };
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
        items: [["🔍", "Audit et diagnostic de sécurité"], ["🎯", "Tests d’intrusion (Pentest)"], ["📡", "SOC / SIEM et surveillance"], ["🛠", "Gestion des vulnérabilités"], ["🌐", "Sécurité réseau et Microsoft 365"], ["🛡", "Protection contre les cyberattaques"]],
        ctaTitle: "Parlons de votre sécurité", ctaText: "Décrivez-nous votre situation : nous revenons vers vous avec les priorités à traiter.",
      },
      cloud: {
        name: "Cloud", title: "Cloud | Horizon Cyber Defense", kicker: "CLOUD",
        h1a: "Des infrastructures cloud ", h1b: "solides et maîtrisées.",
        lead: "Cloud public, serveurs locaux ou les deux : nous concevons, sécurisons et administrons votre infrastructure pour qu’elle reste disponible.",
        short: "Azure, hybride, Kubernetes…",
        items: [["☁️", "Microsoft Azure et Azure Arc"], ["🔗", "Infrastructures hybrides"], ["🖥", "Virtualisation VMware et Hyper-V"], ["📦", "Kubernetes et conteneurisation"], ["⚙️", "Administration Linux et Windows Server"], ["💾", "Sauvegarde et continuité d’activité"]],
        ctaTitle: "Parlons de votre infrastructure", ctaText: "Décrivez-nous votre environnement : nous revenons vers vous avec des pistes concrètes.",
      },
      data: {
        name: "Data", title: "Data | Horizon Cyber Defense", kicker: "DATA",
        h1a: "Donnez de la valeur à vos données, ", h1b: "en toute sécurité.",
        lead: "Analyse, automatisation, intelligence artificielle et récupération : nous exploitons et protégeons vos données.",
        short: "Analyse, IA, logs de sécurité…",
        items: [["📊", "Analyse et traitement des données"], ["🗄", "Big Data et automatisation"], ["🤖", "Intelligence artificielle"], ["🧾", "Analyse des logs de sécurité"], ["♻️", "Récupération de données"], ["📈", "Tableaux de bord et visualisation"]],
        ctaTitle: "Parlons de vos données", ctaText: "Décrivez-nous votre besoin : nous revenons vers vous avec une première approche.",
      },
      formation: {
        name: "Formation", title: "Formation | Horizon Cyber Defense", kicker: "FORMATION",
        h1a: "Des équipes formées, ", h1b: "une entreprise mieux protégée.",
        lead: "Sensibilisation, ateliers pratiques et exercices concrets : nous aidons vos collaborateurs à reconnaître les risques et à bien réagir.",
        short: "Phishing, PME, ateliers…",
        items: [["🎓", "Sensibilisation à la cybersécurité"], ["🎣", "Formation contre le phishing"], ["🏢", "Sécurité informatique pour les PME"], ["🧪", "Ateliers pratiques"], ["☁️", "Formation Cloud et virtualisation"], ["✅", "Quiz interactifs et exercices"]],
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
        items: [["🔍", "Security audit and assessment"], ["🎯", "Penetration testing (pentest)"], ["📡", "SOC / SIEM and monitoring"], ["🛠", "Vulnerability management"], ["🌐", "Network and Microsoft 365 security"], ["🛡", "Protection against cyberattacks"]],
        ctaTitle: "Let’s talk about your security", ctaText: "Tell us about your situation: we will get back to you with the priorities to address.",
      },
      cloud: {
        name: "Cloud", title: "Cloud | Horizon Cyber Defense", kicker: "CLOUD",
        h1a: "Cloud infrastructure ", h1b: "that is solid and under control.",
        lead: "Public cloud, on-premises servers or both: we design, secure and administer your infrastructure so it stays available.",
        short: "Azure, hybrid, Kubernetes…",
        items: [["☁️", "Microsoft Azure and Azure Arc"], ["🔗", "Hybrid infrastructure"], ["🖥", "VMware and Hyper-V virtualization"], ["📦", "Kubernetes and containers"], ["⚙️", "Linux and Windows Server administration"], ["💾", "Backup and business continuity"]],
        ctaTitle: "Let’s talk about your infrastructure", ctaText: "Describe your environment: we will get back to you with practical options.",
      },
      data: {
        name: "Data", title: "Data | Horizon Cyber Defense", kicker: "DATA",
        h1a: "Get value from your data, ", h1b: "securely.",
        lead: "Analysis, automation, artificial intelligence and recovery: we put your data to work and keep it protected.",
        short: "Analysis, AI, security logs…",
        items: [["📊", "Data analysis and processing"], ["🗄", "Big Data and automation"], ["🤖", "Artificial intelligence"], ["🧾", "Security log analysis"], ["♻️", "Data recovery"], ["📈", "Dashboards and visualization"]],
        ctaTitle: "Let’s talk about your data", ctaText: "Describe your need: we will get back to you with a first approach.",
      },
      formation: {
        name: "Training", title: "Training | Horizon Cyber Defense", kicker: "TRAINING",
        h1a: "Trained teams, ", h1b: "a better protected business.",
        lead: "Awareness sessions, hands-on workshops and practical exercises: we help your people spot risks and react well.",
        short: "Phishing, small business, workshops…",
        items: [["🎓", "Cybersecurity awareness"], ["🎣", "Anti-phishing training"], ["🏢", "IT security for small businesses"], ["🧪", "Hands-on workshops"], ["☁️", "Cloud and virtualization training"], ["✅", "Interactive quizzes and exercises"]],
        ctaTitle: "Let’s talk about your training", ctaText: "Tell us who to train and on which topics: we will propose a suitable programme.",
      },
    },
  },
};

const EXTRA_CSS = `
.pl-ch{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 22px}
.pl-ch a{padding:7px 16px;border-radius:999px;border:1px solid var(--line);background:var(--chip);color:var(--fg);font-size:.82rem;text-decoration:none;font-weight:600}
.pl-ch a:hover{border-color:var(--acc)}.pl-ch a[aria-current="page"]{background:var(--acc);border-color:var(--acc);color:#04142a}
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
          </div>
          <h1>{p.h1a}<em>{p.h1b}</em></h1>
          <p className="st-lead">{p.lead}</p>
          <a className="st-btn" href="/#contact">{d.cta}</a>
        </section>
        <section className="st-sec" aria-labelledby="pl-what">
          <h2 id="pl-what">{d.what}</h2>
          <div className="st-grid">
            {p.items.map(([ic, label]) => (
              <article className="st-card" key={label}>
                <div className="st-ic" aria-hidden="true">{ic}</div>
                <h3>{label}</h3>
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
