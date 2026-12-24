"use client";

import { useEffect, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

type Cat = "ANSSI" | "RGPD" | "CYBER";
type Article = { id: string; cat: Cat; title: string; excerpt: string; read: string; body: string[]; points: string[]; sources: { label: string; url: string }[] };

const CSS = `
.bl-filters{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 22px}
.bl-filters button{border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:999px;padding:7px 15px;font-size:.8rem;font-weight:600;cursor:pointer}
.bl-filters button[aria-pressed="true"]{background:var(--acc);color:#04142a;border-color:var(--acc)}
.bl-list{display:grid;gap:18px}
.bl-art{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:24px 26px}
.bl-meta{display:flex;gap:12px;align-items:center;font-size:.72rem;color:var(--mut);margin-bottom:10px}
.bl-tag{background:var(--chip);color:var(--acc);border-radius:999px;padding:3px 10px;font-weight:700;letter-spacing:.08em}
.bl-art h2{font-family:Georgia,serif;font-size:1.35rem;line-height:1.25;margin:0 0 8px}
.bl-art p{margin:0 0 12px;color:var(--mut)}
.bl-more{border:1px solid var(--acc);background:transparent;color:var(--acc);border-radius:8px;padding:8px 14px;font-size:.82rem;font-weight:700;cursor:pointer}
.bl-body{margin-top:16px;border-top:1px solid var(--line);padding-top:16px}
.bl-body h3{font-size:.95rem;margin:16px 0 8px}
.bl-src{font-size:.78rem;color:var(--mut)}
.bl-src a{color:var(--acc)}
.bl-note{font-size:.8rem;color:var(--mut);border-left:3px solid var(--acc);padding:4px 0 4px 12px;margin:0 0 22px}
`;

const T: Record<Lang, { title: string; kicker: string; h1a: string; h1b: string; lead: string; note: string; filters: Record<"ALL" | Cat, string>; open: string; close: string; keyTitle: string; srcTitle: string; ctaTitle: string; ctaText: string; cta: string; articles: Article[] }> = {
  FR: {
    title: "Blog cybersécurité, ANSSI et RGPD | Horizon Cyber Defense",
    kicker: "BLOG", h1a: "ANSSI, RGPD, cybersécurité : ", h1b: "l'essentiel, sans jargon.",
    lead: "Des repères concrets pour les dirigeants de PME et les collectivités : ce qu'il faut savoir, ce qu'il faut faire, et les sources officielles pour aller plus loin.",
    note: "Articles d'information générale, établis à partir de sources publiques citées en fin d'article. Ils ne constituent pas un conseil juridique.",
    filters: { ALL: "Tous", ANSSI: "ANSSI", RGPD: "RGPD", CYBER: "Cybersécurité" },
    open: "Lire l'article", close: "Réduire", keyTitle: "À retenir", srcTitle: "Sources",
    ctaTitle: "Besoin d'un regard extérieur ?", ctaText: "Un diagnostic permet de savoir par où commencer.", cta: "Demander un diagnostic",
    articles: [
      {
        id: "anssi-hygiene", cat: "ANSSI", read: "4 min",
        title: "Le guide d'hygiène de l'ANSSI : 42 mesures pour commencer",
        excerpt: "Le point de départ de référence pour sécuriser un système d'information, publié par l'agence nationale de cybersécurité.",
        body: [
          "Le « Guide d'hygiène informatique » de l'ANSSI est un document de référence qui propose 42 mesures pour renforcer la sécurité d'un système d'information. Sa première version date de 2013 ; il est conçu pour être appliqué sans être spécialiste.",
          "Il couvre notamment la sensibilisation des utilisateurs, la maîtrise du réseau, la réaction en cas d'incident et le recours à l'audit. C'est une bonne grille pour situer votre organisation : chaque mesure peut être cochée « en place », « partiel » ou « à faire ».",
          "L'ANSSI propose aussi des guides adaptés aux petites structures, dont un guide pour les TPE/PME sous forme de questions-réponses, et des documents sur la sauvegarde des systèmes d'information.",
        ],
        points: ["Commencez par un état des lieux mesure par mesure.", "Traitez d'abord ce qui protège les accès (mots de passe, comptes à privilèges) et les sauvegardes.", "Refaites le point au moins une fois par an."],
        sources: [{ label: "ANSSI – Guide d'hygiène informatique", url: "https://cyber.gouv.fr/publications/guide-dhygiene-informatique" }],
      },
      {
        id: "rgpd-72h", cat: "RGPD", read: "4 min",
        title: "Violation de données : la règle des 72 heures",
        excerpt: "Que faire quand des données personnelles sont perdues, volées ou exposées ? Le RGPD fixe un délai.",
        body: [
          "Selon l'article 33 du RGPD, une violation de données personnelles doit être notifiée à la CNIL dans les 72 heures après en avoir pris connaissance, sauf si elle n'est pas susceptible d'engendrer un risque pour les droits et libertés des personnes. La notification se fait en ligne, sur le téléservice de la CNIL, et peut être complétée en deux temps si toutes les informations ne sont pas disponibles tout de suite.",
          "Même lorsque la notification n'est pas nécessaire, la violation doit être consignée dans un registre interne. Si le risque pour les personnes est élevé, celles-ci doivent aussi être informées (article 34).",
          "Une proposition européenne en discussion (le « Digital Omnibus ») envisage de passer à 96 heures et de ne notifier que les risques élevés. À ce stade, il s'agit d'un projet : la règle applicable reste celle des 72 heures.",
        ],
        points: ["Désignez qui décide, et qui prévient, avant l'incident.", "Tenez un registre des violations, même mineures.", "Conservez les traces techniques : elles serviront à évaluer le risque."],
        sources: [{ label: "CNIL – Notifier une violation de données personnelles", url: "https://www.cnil.fr/fr/notifier-une-violation-de-donnees-personnelles" }],
      },
      {
        id: "cyber-3-2-1", cat: "CYBER", read: "3 min",
        title: "Sauvegardes : la règle 3-2-1 expliquée simplement",
        excerpt: "Face aux rançongiciels, une sauvegarde testée et isolée reste la meilleure assurance.",
        body: [
          "La règle 3-2-1 consiste à conserver trois copies de vos données, sur deux supports différents, dont une hors ligne ou hors site. La CNIL recommande d'isoler au moins une sauvegarde du réseau et de tester régulièrement les restaurations.",
          "Une sauvegarde jamais restaurée est une hypothèse, pas une garantie : un test de restauration annuel (idéalement trimestriel pour les données critiques) révèle les oublis avant qu'il ne soit trop tard.",
          "L'ANSSI publie des documents dédiés, « Sauvegarde des systèmes d'information : les fondamentaux » et une fiche « Les essentiels », qui détaillent la démarche.",
        ],
        points: ["Au moins une copie déconnectée du réseau.", "Un test de restauration planifié, avec une date au calendrier.", "Une fiche qui dit qui fait quoi le jour où ça arrive."],
        sources: [{ label: "CNIL – Sécurité : sauvegarder", url: "https://www.cnil.fr/fr/securite-sauvegarder" }, { label: "ANSSI – Sauvegarde des SI", url: "https://cyber.gouv.fr/publications" }],
      },
      {
        id: "cyber-panorama", cat: "CYBER", read: "3 min",
        title: "Panorama 2025 : ce que disent les chiffres de la menace",
        excerpt: "L'ANSSI et Cybermalveillance.gouv.fr publient chaque année un état des lieux. Voici les repères à garder en tête.",
        body: [
          "Dans son Panorama de la cybermenace 2025 (publié en mars 2026), l'ANSSI indique avoir traité 3 586 événements de sécurité, soit 18 % de moins qu'en 2024, et 1 366 incidents, un niveau stable. Les vols de données progressent : 196 incidents contre 130 l'année précédente.",
          "Du côté de Cybermalveillance.gouv.fr, le rapport d'activité 2025 fait état de 504 810 demandes d'assistance, en hausse de 20 %. L'hameçonnage est la première menace tous publics. Pour les entreprises, les principales causes sont le piratage de compte (21 %), l'hameçonnage (16 %) et les faux ordres de virement (13,5 %).",
          "Enseignement pratique : la majorité des cas passent par l'humain et les accès. Formation, double authentification et procédure de vérification des virements sont les premiers leviers.",
        ],
        points: ["Activez la double authentification partout où c'est possible.", "Mettez en place une vérification par un second canal pour tout changement de coordonnées bancaires.", "Sensibilisez les équipes régulièrement, par petites sessions."],
        sources: [{ label: "ANSSI – Panorama de la cybermenace 2025", url: "https://cyber.gouv.fr/publications" }, { label: "Cybermalveillance.gouv.fr – Rapport d'activité 2025", url: "https://www.cybermalveillance.gouv.fr" }],
      },
    ],
  },
  EN: {
    title: "Cybersecurity, ANSSI and GDPR blog | Horizon Cyber Defense",
    kicker: "BLOG", h1a: "ANSSI, GDPR, cybersecurity: ", h1b: "the essentials, no jargon.",
    lead: "Practical landmarks for small-business owners and local authorities: what to know, what to do, and the official sources to go further.",
    note: "General information based on the public sources cited at the end of each article. It is not legal advice.",
    filters: { ALL: "All", ANSSI: "ANSSI", RGPD: "GDPR", CYBER: "Cybersecurity" },
    open: "Read the article", close: "Collapse", keyTitle: "Key takeaways", srcTitle: "Sources",
    ctaTitle: "Need an outside view?", ctaText: "A diagnosis shows where to start.", cta: "Request a diagnosis",
    articles: [
      {
        id: "anssi-hygiene", cat: "ANSSI", read: "4 min",
        title: "ANSSI's hygiene guide: 42 measures to get started",
        excerpt: "The reference starting point for securing an information system, published by the French national cybersecurity agency.",
        body: [
          "ANSSI's \"Guide d'hygiène informatique\" is a reference document proposing 42 measures to strengthen the security of an information system. Its first version dates from 2013; it is designed to be applied without being a specialist.",
          "It covers user awareness, network control, incident response and the use of audits, among other topics. It is a good grid to place your organisation: each measure can be marked \"in place\", \"partial\" or \"to do\".",
          "ANSSI also publishes guides for small organisations, including a Q&A guide for very small and small businesses, and documents on backing up information systems.",
        ],
        points: ["Start with a measure-by-measure review.", "Handle access protection (passwords, privileged accounts) and backups first.", "Review it again at least once a year."],
        sources: [{ label: "ANSSI – Guide d'hygiène informatique", url: "https://cyber.gouv.fr/publications/guide-dhygiene-informatique" }],
      },
      {
        id: "rgpd-72h", cat: "RGPD", read: "4 min",
        title: "Data breach: the 72-hour rule",
        excerpt: "What to do when personal data is lost, stolen or exposed? The GDPR sets a deadline.",
        body: [
          "Under Article 33 of the GDPR, a personal data breach must be notified to the CNIL within 72 hours of becoming aware of it, unless it is unlikely to result in a risk to people's rights and freedoms. Notification is made online through the CNIL's service and can be completed in two stages if all the information is not yet available.",
          "Even when notification is not required, the breach must be recorded in an internal register. If the risk to individuals is high, they must also be informed (Article 34).",
          "A European proposal under discussion (the \"Digital Omnibus\") considers moving to 96 hours and notifying only high-risk breaches. At this stage it is a draft: the rule that applies remains 72 hours.",
        ],
        points: ["Decide who decides, and who informs, before an incident.", "Keep a breach register, even for minor events.", "Keep technical traces: they will be needed to assess the risk."],
        sources: [{ label: "CNIL – Notify a personal data breach", url: "https://www.cnil.fr/fr/notifier-une-violation-de-donnees-personnelles" }],
      },
      {
        id: "cyber-3-2-1", cat: "CYBER", read: "3 min",
        title: "Backups: the 3-2-1 rule, simply explained",
        excerpt: "Against ransomware, a tested and isolated backup remains the best insurance.",
        body: [
          "The 3-2-1 rule means keeping three copies of your data, on two different media, with one offline or off-site. The CNIL recommends isolating at least one backup from the network and testing restores regularly.",
          "A backup that has never been restored is a hypothesis, not a guarantee: an annual restore test (quarterly for critical data, ideally) reveals gaps before it is too late.",
          "ANSSI publishes dedicated documents, \"Sauvegarde des systèmes d'information: les fondamentaux\" and an \"essentials\" sheet, detailing the approach.",
        ],
        points: ["At least one copy disconnected from the network.", "A scheduled restore test, with a date in the calendar.", "A sheet saying who does what on the day it happens."],
        sources: [{ label: "CNIL – Security: back up", url: "https://www.cnil.fr/fr/securite-sauvegarder" }, { label: "ANSSI – Backups of information systems", url: "https://cyber.gouv.fr/publications" }],
      },
      {
        id: "cyber-panorama", cat: "CYBER", read: "3 min",
        title: "2025 Panorama: what the threat figures say",
        excerpt: "ANSSI and Cybermalveillance.gouv.fr publish a yearly overview. Here are the landmarks to keep in mind.",
        body: [
          "In its 2025 Cyber Threat Overview (published March 2026), ANSSI reports 3,586 security events handled, 18% fewer than in 2024, and 1,366 incidents, a stable level. Data theft is rising: 196 incidents versus 130 the year before.",
          "Cybermalveillance.gouv.fr's 2025 activity report records 504,810 assistance requests, up 20%. Phishing is the top threat for all audiences. For businesses, the main causes are account takeover (21%), phishing (16%) and fake transfer orders (13.5%).",
          "Practical lesson: most cases go through people and access. Training, two-factor authentication and a payment-verification procedure are the first levers.",
        ],
        points: ["Enable two-factor authentication wherever possible.", "Verify any change of bank details through a second channel.", "Train teams regularly, in short sessions."],
        sources: [{ label: "ANSSI – 2025 Cyber Threat Overview", url: "https://cyber.gouv.fr/publications" }, { label: "Cybermalveillance.gouv.fr – 2025 activity report", url: "https://www.cybermalveillance.gouv.fr" }],
      },
    ],
  },
};

export default function BlogPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = T[lang];
  const [filter, setFilter] = useState<"ALL" | Cat>("ALL");
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => { document.title = t.title; }, [t.title]);
  const list = t.articles.filter((a) => filter === "ALL" || a.cat === filter);
  return (
    <SiteShell active="blog" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <p className="bl-note">{t.note}</p>
        <div className="bl-filters" role="group" aria-label="Filtre">
          {(["ALL", "ANSSI", "RGPD", "CYBER"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>{t.filters[k]}</button>
          ))}
        </div>
        <div className="bl-list">
          {list.map((a) => {
            const isOpen = open === a.id;
            return (
              <article className="bl-art" key={a.id}>
                <div className="bl-meta"><span className="bl-tag">{t.filters[a.cat]}</span><span>{a.read}</span></div>
                <h2>{a.title}</h2>
                <p>{a.excerpt}</p>
                <button type="button" className="bl-more" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : a.id)}>{isOpen ? t.close : t.open}</button>
                {isOpen && (
                  <div className="bl-body">
                    {a.body.map((p) => <p key={p}>{p}</p>)}
                    <h3>{t.keyTitle}</h3>
                    <ul className="st-list">{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    <h3>{t.srcTitle}</h3>
                    <ul className="bl-src">{a.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
        <section className="st-cta">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <a className="st-btn" href="/#contact">{t.cta}</a>
        </section>
      </main>
    </SiteShell>
  );
}
