"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SiteShell, usePrefs } from "../_site/chrome";

// ============ A COMPLETER PAR L'EDITEUR ============
// Une ligne laissee vide n'est pas affichee sur le site public.
// Les mentions d'identite (nom, adresse) sont obligatoires pour un site professionnel :
// remplissez-les avant de communiquer largement sur le site.
const E = {
  nom: "", // Nom, prenom + "entrepreneur individuel", ou denomination sociale
  forme: "", // ex. "Entreprise individuelle", "SASU"
  adresse: "", // Adresse professionnelle ou siege social
  siren: "", // SIREN / RCS / RNE (vide = "immatriculation en cours" affiche)
  capital: "", // Si societe
  tva: "", // Si applicable
  tel: "", // Telephone
  directeur: "", // Directeur ou directrice de la publication
  hebergeurAdresse: "", // Adresse et telephone de Vercel Inc. (voir vercel.com/legal)
  mediateur: "", // Mediateur de la consommation, si vente a des consommateurs
};
const EMAIL = "contact@horizoncyberdefense.fr";
const MAJ = "1 janvier 2027";
// =====================================================

type Tab = "legal" | "privacy" | "cookies";
const TABS: { id: Tab; label: string }[] = [
  { id: "legal", label: "Mentions légales" },
  { id: "privacy", label: "Confidentialité" },
  { id: "cookies", label: "Cookies" },
];

function Card({ h, children }: { h: string; children: ReactNode }) {
  return (
    <article className="st-card">
      <h3>{h}</h3>
      <div className="jr-b">{children}</div>
    </article>
  );
}
const Mail = () => <a href={"mailto:" + EMAIL}>{EMAIL}</a>;

function Legal() {
  const rows: [string, string][] = [
    ["Éditeur", E.nom], ["Forme juridique", E.forme], ["Adresse", E.adresse], ["SIREN / RCS / RNE", E.siren || "immatriculation en cours"],
    ["Capital social", E.capital], ["TVA intracommunautaire", E.tva], ["Téléphone", E.tel],
  ];
  return (
    <>
      <Card h="1. Éditeur du site">
        <p>Le présent site est publié sous le nom commercial <b>Horizon Cyber Defense (HCD)</b>.</p>
        <ul className="st-list">
          {rows.filter(([, v]) => v).map(([k, v]) => <li key={k}>{k} : {v}</li>)}
          <li>Courriel : <Mail /></li>
        </ul>
      </Card>
      {E.directeur && <Card h="2. Direction de la publication"><p>Directeur ou directrice de la publication : {E.directeur}.</p></Card>}
      <Card h="3. Hébergement et prestataires techniques">
        <p>Hébergement du site : <b>Vercel Inc.</b>{E.hebergeurAdresse ? ", " + E.hebergeurAdresse : " (États-Unis)"}.</p>
        <p>Nom de domaine et messagerie : <b>OVHcloud</b>.</p><p>Vérification anti-robot des formulaires : <b>Cloudflare</b> (Turnstile).</p>
      </Card>
      <Card h="4. Objet du site">
        <p>HCD présente des contenus et activités relatifs à la cybersécurité, au cloud, aux systèmes et réseaux, à la sensibilisation et à la formation. Les services annoncés sur le site ne constituent pas, à eux seuls, un engagement contractuel : les modalités d'une prestation sont définies par les documents contractuels applicables.</p>
      </Card>
      <Card h="5. Propriété intellectuelle">
        <p>Les éléments originaux du site (textes, graphismes, identité visuelle, créations et logiciels) sont protégés par les droits de propriété intellectuelle de leurs titulaires. Toute réutilisation doit respecter les droits applicables et les éventuelles licences des contenus tiers. La voix de synthèse de l'assistant est utilisée sous licence CC BY-SA 4.0 (UPMC Pierre).</p>
      </Card>
      <Card h="6. Liens externes et informations publiées">
        <p>Le site peut renvoyer vers des ressources externes, dont le contenu et la disponibilité relèvent de leurs éditeurs. Les informations de cybersécurité et les réponses automatisées de l'assistant sont fournies à titre informatif et doivent être vérifiées avant toute décision technique ou juridique.</p>
      </Card>
      <Card h="7. Données personnelles et cookies">
        <p>Les modalités de traitement des données et de gestion des traceurs figurent dans les rubriques « Confidentialité » et « Cookies » de cette page.</p>
      </Card>
      <Card h="8. Contact et réclamations">
        <p>Pour toute question relative au site : <Mail />.</p>
        {E.mediateur && <p>Médiateur de la consommation : {E.mediateur}.</p>}
      </Card>
    </>
  );
}

function Privacy() {
  return (
    <>
      <Card h="1. Responsable du traitement">
        <p>Le responsable du traitement est {E.nom || "Horizon Cyber Defense (HCD)"}, joignable à <Mail />.{E.adresse ? " Adresse : " + E.adresse + "." : ""}</p>
      </Card>
      <Card h="2. Données collectées et finalités">
        <ul className="st-list">
          <li><b>Formulaire de contact :</b> nom, adresse e-mail, sujet, message et, si vous la renseignez, votre préoccupation principale, pour répondre à votre demande.</li>
          <li><b>Espace membres du quiz :</b> votre adresse e-mail pour demander l'accès (validé manuellement) et un cookie de session pour rester connecté.</li>
          <li><b>Quiz HCD Skill Arena :</b> les réponses et les scores sont calculés dans votre navigateur ; nous ne les enregistrons pas sur nos serveurs.</li>
          <li><b>Assistant HCD AI :</b> les questions que vous saisissez sont transmises à nos serveurs et à un prestataire d'intelligence artificielle pour produire la réponse. Pas de compte requis.</li>
          <li><b>Sécurité :</b> notre hébergeur enregistre des journaux techniques (adresse IP, date, pages demandées).</li>
          <li><b>Préférences :</b> la langue et le thème choisis sont mémorisés dans votre navigateur.</li>
          <li><b>Mesure d'audience :</b> pages consultées, provenance de la visite, type d'appareil et de navigateur, sous forme de statistiques de fréquentation, avec l'outil Vercel Web Analytics.</li>
          <li><b>Prise de rendez-vous :</b> l'agenda en ligne est fourni par Cal.com ; les informations que vous y saisissez (nom, adresse e-mail, créneau) sont traitées par ce prestataire pour organiser le rendez-vous.</li>
          <li><b>Devis en ligne :</b> le formulaire de devis recueille les mêmes types de données que le formulaire de contact, ainsi que le type de prestation, la taille de l'organisation et le délai souhaité.</li><li><b>Vérification « je suis un humain » :</b> avant l'envoi d'un formulaire ou l'affichage des liens Teams et Slack, une vérification anti-robot est demandée. Elle combine une opération simple et le service Cloudflare Turnstile, chargé seulement après votre clic sur la case ; Cloudflare reçoit des informations techniques sur votre navigateur et votre adresse IP pour déterminer si vous êtes un humain. Un laissez-passer technique est conservé dans votre navigateur le temps de la session.</li>
        </ul>
        <p>Les champs du formulaire marqués comme obligatoires sont nécessaires pour traiter votre demande ; sans eux, nous ne pouvons pas vous répondre.</p>
      </Card>
      <Card h="3. Bases juridiques">
        <ul className="st-list">
          <li>Demande de contact : mesures précontractuelles et intérêt légitime à répondre.</li>
          <li>Espace membres : exécution de votre demande d'accès.</li>
          <li>Assistant IA : votre démarche volontaire d'utiliser l'assistant, et notre intérêt légitime à le sécuriser.</li>
          <li>Journaux techniques : intérêt légitime de sécurité du service.</li>
          <li>Mesure d'audience : intérêt légitime à connaître la fréquentation du site et à l'améliorer.</li>
          <li>Prise de rendez-vous et devis : mesures précontractuelles prises à votre demande.</li><li>Vérification « je suis un humain » : intérêt légitime à protéger les formulaires et les messages contre le spam et les abus.</li>
          <li>Préférences d'affichage et session : éléments strictement nécessaires, sans consentement requis.</li>
        </ul>
      </Card>
      <Card h="4. Durées de conservation">
        <ul className="st-list">
          <li>Messages de contact : le temps de traiter la demande, puis 3 ans au maximum après le dernier échange.</li>
          <li>Accès membres : tant que l'accès est actif ; le cookie de session dure 12 mois au plus.</li>
          <li>Questions posées à l'assistant : non conservées par HCD ; leur traitement par le prestataire d'IA suit ses propres règles.</li>
          <li>Journaux techniques : selon la politique de notre hébergeur.</li>
          <li>Mesure d'audience : historique consultable pendant 30 jours.</li>
          <li>Rendez-vous : selon les règles de Cal.com ; les demandes de devis suivent la durée des messages de contact.</li><li>Vérification « je suis un humain » : laissez-passer technique valable 10 minutes au plus, conservé dans votre navigateur le temps de la session ; les données traitées par Cloudflare suivent ses propres règles.</li>
        </ul>
      </Card>
      <Card h="5. Destinataires et transferts">
        <p>Vos données ne sont ni vendues ni louées. Elles sont accessibles aux personnes autorisées de HCD et à nos prestataires techniques, uniquement pour fournir le service : Vercel (hébergement et mesure d'audience), OVHcloud (messagerie et domaine), Mistral AI (assistant IA), Cal.com (prise de rendez-vous), Cloudflare (vérification « je suis un humain ») et Neon (base de données des accès membres).</p>
        <p>Vercel, Cal.com et Cloudflare peuvent traiter des données hors de l'Union européenne, notamment aux États-Unis. Ces transferts reposent sur les mécanismes du chapitre V du RGPD (clauses contractuelles types ou cadre de protection des données UE-États-Unis).</p>
        <p>Assistant IA : il est fourni par Mistral AI, société française, qui indique traiter les requêtes en Europe. Les messages saisis dans l'assistant sont transmis à Mistral AI uniquement pour générer la réponse ; HCD a désactivé leur utilisation pour entraîner les modèles de Mistral AI. Merci de ne saisir aucune donnée personnelle ou confidentielle dans l'assistant.</p>
        <p>Chat d'échange (adhérents et clients) : lorsqu'il est activé, il est fourni par le prestataire Crisp. Il n'est chargé qu'après validation de votre accès, et les messages que vous y écrivez sont traités par ce prestataire pour permettre l'échange. N'y saisissez ni mot de passe ni donnée bancaire.</p>
        <p>Liens Microsoft Teams et Slack : ces boutons ouvrent le service correspondant dans un nouvel onglet. Les échanges que vous y engagez sont soumis à la politique de confidentialité de chaque prestataire.</p>
      </Card>
      <Card h="6. Vos droits">
        <p>Vous disposez des droits d'accès (art. 15), de rectification (art. 16), d'effacement (art. 17), de limitation (art. 18), de portabilité (art. 20) et d'opposition (art. 21). Vous pouvez retirer votre consentement à tout moment lorsqu'il fonde un traitement.</p>
        <p>Écrivez à <Mail /> : nous répondons sous un mois, sous réserve des prolongations légales. Vous pouvez aussi déposer une réclamation auprès de la <a href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
      </Card>
      <Card h="7. Sécurité et incidents">
        <p>Nous appliquons des mesures proportionnées aux risques : connexion chiffrée (HTTPS), accès limités, secrets techniques stockés hors du code et mises à jour régulières. Les violations de données sont évaluées, documentées et, lorsque les articles 33 et 34 du RGPD l'exigent, notifiées à la CNIL et aux personnes concernées.</p>
      </Card>
      <Card h="8. Assistant IA">
        <p>N'y saisissez pas de mots de passe, de clés d'accès, de données de santé, de documents confidentiels ni de données de tiers non nécessaires. Les réponses automatiques peuvent être inexactes et ne remplacent pas un avis professionnel. Si vous utilisez le micro, la reconnaissance vocale est assurée par votre navigateur.</p>
      </Card>
      <Card h="9. Mineurs et application Android">
        <p>Le site s'adresse principalement aux professionnels. Les ateliers destinés aux mineurs, lorsqu'ils seront ouverts, se feront avec l'accord de leurs parents ou responsables légaux. L'application Android est une version installable du site : les mêmes règles s'appliquent, et le micro n'est utilisé que si vous lancez l'assistant vocal et l'autorisez.</p>
      </Card>
      <Card h="10. Évolution de cette politique">
        <p>Cette politique peut être mise à jour pour refléter l'évolution des traitements ou des règles applicables. La date de dernière mise à jour figure en haut de la page.</p>
      </Card>
    </>
  );
}

function Cookies() {
  return (
    <>
      <Card h="1. Qu'est-ce qu'un traceur ?">
        <p>Les cookies et technologies similaires (stockage local du navigateur, identifiants techniques) permettent de lire ou d'écrire des informations sur votre appareil. Leur régime dépend de leur finalité et de leur caractère indispensable au service.</p>
      </Card>
      <Card h="2. Ce que HCD utilise">
        <ul className="st-list">
          <li><b>hcd_member</b> (cookie, espace membres) : maintient votre session de membre. Sécurisé, inaccessible aux scripts, 12 mois au plus. Strictement nécessaire.</li>
          <li><b>hcd-lang</b> et <b>hcd-theme</b> (stockage local) : mémorisent votre langue et votre thème. Strictement nécessaires au confort d'utilisation.</li>
          <li><b>Chat d'échange</b> (adhérents et clients, lorsqu'il est activé) : le service de chat peut utiliser des traceurs nécessaires à son fonctionnement, par exemple pour retrouver votre conversation. Il n'est chargé qu'après validation de votre accès adhérent.</li>
          <li><b>Application installable</b> : un petit programme technique rend le site installable sur votre téléphone ; il ne stocke aucune donnée personnelle.</li>
          <li><b>Mesure d'audience</b> (Vercel Web Analytics) : statistiques de fréquentation anonymisées. Selon l'éditeur, l'outil n'utilise pas de cookie.</li>
          <li><b>Agenda de rendez-vous</b> (page Devis) : fourni par Cal.com, contenu tiers chargé seulement après votre clic sur « Afficher l'agenda » et soumis à ses propres règles.</li><li><b>Vérification « je suis un humain »</b> (formulaires, liens Teams et Slack) : un laissez-passer technique est conservé dans le stockage de session de votre navigateur (clé <b>hcd-human</b>, 10 minutes au plus) ; le service Cloudflare Turnstile n'est chargé qu'après votre clic sur la case et suit ses propres règles. Strictement nécessaire à la sécurité des formulaires.</li>
        </ul>
      </Card>
      <Card h="3. Consentement">
        <p>HCD n'utilise ni publicité ni outil de suivi publicitaire. Selon son éditeur, la mesure d'audience fonctionne sans cookie. L'agenda de la page Devis est un contenu fourni par Cal.com, chargé seulement après votre clic. Si un outil non strictement nécessaire devait déposer un traceur, votre accord serait demandé avant tout dépôt, avec un refus aussi simple que l'acceptation.</p>
      </Card>
      <Card h="4. Gérer vos choix">
        <p>Vous pouvez à tout moment supprimer les cookies et le stockage local depuis les réglages de votre navigateur ; la session membre et vos préférences seront alors réinitialisées.</p>
      </Card>
      <Card h="5. Informations complémentaires">
        <p>Pour toute question : <Mail />. Pour connaître les règles applicables, consultez les <a href="https://www.cnil.fr/fr/cookies-et-autres-traceurs" target="_blank" rel="noopener noreferrer">recommandations de la CNIL</a>.</p>
      </Card>
    </>
  );
}

export default function JuridiquePage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const [tab, setTab] = useState<Tab>("legal");
  useEffect(() => {
    document.title = "Informations juridiques | Horizon Cyber Defense";
    const read = () => { const h = window.location.hash.slice(1) as Tab; if (TABS.some((x) => x.id === h)) setTab(h); };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  function pick(id: Tab) { setTab(id); try { history.replaceState(null, "", "#" + id); } catch { /* facultatif */ } }
  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: ".jr-tabs{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 22px}.jr-tabs button{border:1px solid var(--line);background:var(--card);color:var(--fg);border-radius:9px;padding:11px 16px;font:inherit;font-weight:650;cursor:pointer}.jr-tabs button[aria-selected=true]{background:var(--acc);color:#04142a;border-color:var(--acc)}.jr-b p{margin:0 0 10px;line-height:1.6;font-size:.92rem}.jr-b a{color:var(--acc)}.jr-b ul{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:10px}" }} />
      <main>
        <section className="st-hero">
          <p className="st-kick">INFORMATIONS JURIDIQUES</p>
          <h1>Transparence, <em>confiance et protection.</em></h1>
          <p className="st-lead">Les informations relatives à l'éditeur du site, au traitement de vos données personnelles et aux technologies de stockage utilisées.</p>
          <p style={{ opacity: 0.7, fontSize: ".85rem", margin: 0 }}>Dernière mise à jour : {MAJ}</p>
        </section>
        <section className="st-sec" style={{ display: "grid", gap: 16 }}>
          <nav className="jr-tabs" role="tablist" aria-label="Rubriques juridiques">
            {TABS.map((x) => <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} onClick={() => pick(x.id)}>{x.label}</button>)}
          </nav>
          {tab === "legal" && <Legal />}
          {tab === "privacy" && <Privacy />}
          {tab === "cookies" && <Cookies />}
          <p style={{ margin: "6px 0 0" }}><a className="st-btn o" href="/">Retour à l'accueil</a></p>
        </section>
      </main>
    </SiteShell>
  );
}
