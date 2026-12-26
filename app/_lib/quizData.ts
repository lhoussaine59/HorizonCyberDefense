export type CategoryId = "cyber" | "cloud" | "data" | "awareness";

export type Level = "intermediaire" | "difficile";

export type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type QuizData = Record<CategoryId, Record<Level, Question[]>>;

function q(
  question: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  wrong3: string,
  explanation: string
): Question {
  return {
    question,
    options: [correct, wrong1, wrong2, wrong3],
    answer: 0,
    explanation,
  };
}

export const quizData: QuizData = {
  cyber: {
    intermediaire: [
      q("Quel principe limite les droits d'un utilisateur ?", "Moindre privilège", "Accès universel", "Partage des comptes", "Confiance implicite", "Chaque utilisateur dispose uniquement des droits nécessaires."),
      q("Quel outil analyse les paquets réseau ?", "Wireshark", "Excel", "Terraform", "PowerPoint", "Wireshark permet d'examiner les communications réseau."),
      q("Quel est le rôle d'un SIEM ?", "Centraliser et corréler les événements", "Créer des VLAN", "Remplacer les sauvegardes", "Chiffrer les disques", "Un SIEM facilite la détection et l'analyse des événements."),
      q("Que représente une CVE ?", "Une vulnérabilité identifiée publiquement", "Un protocole réseau", "Un pare-feu", "Une méthode de sauvegarde", "Les CVE sont des identifiants de vulnérabilités connues."),
      q("Quelle mesure limite le mouvement latéral ?", "Segmentation réseau", "Ouverture de tous les ports", "Compte administrateur partagé", "Suppression des journaux", "La segmentation limite les communications entre zones."),
      q("Quel est le rôle d'un IDS ?", "Détecter les activités suspectes", "Créer des sauvegardes", "Gérer les utilisateurs", "Certifier le câblage", "Un IDS surveille les événements potentiellement malveillants."),
      q("Quelle mesure renforce l'authentification ?", "MFA", "Mot de passe partagé", "Compte générique", "Désactivation des alertes", "La MFA ajoute une vérification supplémentaire."),
      q("Qu'est-ce qu'un faux positif ?", "Une alerte sans menace réelle", "Une attaque confirmée", "Une sauvegarde corrompue", "Un serveur indisponible", "Une activité légitime peut déclencher une alerte."),
      q("Quel protocole sécurise HTTPS ?", "TLS", "FTP", "Telnet", "ARP", "TLS protège les communications HTTPS."),
      q("Pourquoi appliquer les correctifs de sécurité ?", "Réduire les vulnérabilités exploitables", "Supprimer tous les journaux", "Augmenter la RAM", "Remplacer le pare-feu", "Les correctifs réduisent les risques associés aux failles connues."),
    ],

    difficile: [
      q("Une alerte EDR apparaît. Quelle analyse privilégier ?", "Corréler processus, utilisateur et réseau", "Supprimer les traces", "Ignorer l'alerte", "Désactiver l'EDR", "La corrélation permet de contextualiser l'activité."),
      q("Des connexions proviennent de pays éloignés. Quelle précaution prendre ?", "Vérifier les VPN, IP et sessions", "Conclure immédiatement à une intrusion", "Supprimer tous les comptes", "Ignorer les alertes", "La géolocalisation ne suffit pas à confirmer une compromission."),
      q("Quel indice peut signaler une exfiltration ?", "Un transfert sortant inhabituel", "Un écran éteint", "Une souris débranchée", "Une mise à jour graphique", "Les flux sortants anormaux peuvent révéler une fuite."),
      q("Quelle approche améliore la détection avancée ?", "Corrélation de plusieurs sources", "Analyse d'un seul événement", "Désactivation des alertes", "Suppression des horodatages", "Plusieurs sources permettent une analyse contextualisée."),
      q("Quel principe caractérise Zero Trust ?", "Vérification explicite des accès", "Confiance automatique au réseau interne", "Suppression de la MFA", "Ouverture de tous les ports", "Zero Trust évite d'accorder la confiance uniquement selon l'emplacement."),
      q("Pourquoi préserver les journaux après une intrusion ?", "Reconstituer les événements", "Accélérer le réseau", "Libérer la RAM", "Masquer les erreurs", "Les journaux sont essentiels à l'investigation."),
      q("Quel risque présente un service inutilement exposé ?", "Augmentation de la surface d'attaque", "Amélioration des sauvegardes", "Réduction des vulnérabilités", "Chiffrement automatique", "Les services exposés peuvent introduire des risques supplémentaires."),
      q("Comment protéger les secrets applicatifs ?", "Utiliser un coffre de secrets", "Les publier dans Git", "Les enregistrer dans les logs", "Les partager par email", "Un coffre de secrets contrôle leur stockage et leur utilisation."),
      q("Quelle mesure améliore la résilience face aux ransomwares ?", "Sauvegardes isolées et testées", "Réplication seule", "Compte administrateur partagé", "Suppression des correctifs", "Des sauvegardes restaurables et isolées limitent les conséquences."),
      q("Pourquoi qualifier la criticité des alertes ?", "Prioriser les interventions", "Augmenter le nombre de logs", "Supprimer les preuves", "Désactiver les contrôles", "La priorisation facilite le traitement des risques."),
    ],
  },

  cloud: {
    intermediaire: [
      q("Que signifie IaaS ?", "Infrastructure as a Service", "Internet as a Server", "Identity as a Service", "Internal Access System", "L'IaaS fournit des ressources d'infrastructure."),
      q("Qui gère généralement les comptes utilisateurs du tenant cloud ?", "Le client", "Le fournisseur électrique", "Le navigateur", "Le fabricant du PC", "Le client reste généralement responsable de ses identités."),
      q("Quel service Microsoft gère les identités cloud ?", "Microsoft Entra ID", "Microsoft Paint", "Microsoft Word", "DHCP", "Entra ID fournit des services de gestion des identités."),
      q("Pourquoi activer la MFA ?", "Renforcer l'authentification", "Augmenter le stockage", "Supprimer les sauvegardes", "Réduire la latence", "La MFA ajoute une protection aux comptes."),
      q("Quel modèle fournit une application prête à l'emploi ?", "SaaS", "IaaS", "LAN", "VLAN", "Le SaaS fournit des applications gérées par un fournisseur."),
      q("Quel outil permet l'Infrastructure as Code ?", "Terraform", "Wireshark", "Excel", "Paint", "Terraform permet de définir une infrastructure dans des fichiers."),
      q("Quel mécanisme attribue des permissions selon les rôles ?", "RBAC", "NAT", "ARP", "DNS", "RBAC signifie Role-Based Access Control."),
      q("Pourquoi surveiller les coûts cloud ?", "Identifier les dépenses anormales", "Augmenter le ping", "Désactiver le DNS", "Supprimer les alertes", "La surveillance des coûts aide à maîtriser la consommation."),
      q("Quel est l'intérêt des zones de disponibilité ?", "Améliorer la résilience", "Supprimer les mots de passe", "Remplacer le DNS", "Éviter toute sauvegarde", "Les zones permettent de répartir des ressources."),
      q("Pourquoi chiffrer le stockage cloud ?", "Protéger la confidentialité", "Supprimer tous les risques", "Augmenter la RAM", "Éliminer les sauvegardes", "Le chiffrement protège les données stockées."),
    ],

    difficile: [
      q("Comment réduire les privilèges excessifs dans le cloud ?", "Droits minimaux et accès temporaires", "Administrateur permanent", "Compte partagé", "Suppression des journaux", "Les privilèges doivent être limités."),
      q("Quel risque présente une clé API publiée sur Git ?", "Divulgation d'un secret", "Compression excessive", "Erreur DNS obligatoire", "Perte de résolution", "Une clé exposée peut permettre des accès non autorisés."),
      q("Quel mécanisme limite les communications entre pods Kubernetes ?", "NetworkPolicy", "ConfigMap uniquement", "Image latest", "Dashboard public", "Les NetworkPolicies contrôlent les flux lorsqu'elles sont prises en charge."),
      q("À quoi sert un KMS ?", "Gérer les clés cryptographiques", "Effectuer le routage", "Certifier les câbles", "Remplacer le DNS", "Un KMS facilite la gestion des clés de chiffrement."),
      q("Une VM cloud est compromise. Quelle priorité ?", "Contenir l'incident en préservant les preuves", "Effacer immédiatement tous les journaux", "Publier les secrets", "Désactiver la supervision", "Le confinement doit être coordonné avec l'investigation."),
      q("Quel est l'intérêt du refus par défaut ?", "Bloquer les accès non autorisés explicitement", "Supprimer les sauvegardes", "Désactiver la journalisation", "Augmenter les privilèges", "Seuls les accès prévus sont autorisés."),
      q("Quel risque présente une image conteneur obsolète ?", "Vulnérabilités non corrigées", "MFA automatique", "Segmentation renforcée", "Chiffrement garanti", "Les composants anciens peuvent contenir des failles."),
      q("Pourquoi déployer une application sur plusieurs zones ?", "Améliorer la tolérance aux pannes", "Éliminer toutes les pannes", "Supprimer les sauvegardes", "Éviter les contrôles IAM", "La redondance améliore la disponibilité."),
      q("Pourquoi centraliser les logs cloud ?", "Faciliter la corrélation et l'investigation", "Supprimer le chiffrement", "Accélérer les CPU", "Éviter toute alerte", "Les journaux centralisés améliorent la visibilité."),
      q("Dans un modèle IAM où le refus explicite prévaut, quel est son effet ?", "L'accès est refusé", "L'accès est accordé", "Le compte est supprimé", "Le résultat est aléatoire", "Un refus explicite applicable l'emporte dans ce modèle."),
    ],
  },

  data: {
    intermediaire: [
      q("À quoi sert une empreinte SHA-256 ?", "Contrôler l'intégrité", "Chiffrer automatiquement", "Identifier l'auteur", "Garantir la disponibilité", "Une empreinte permet de détecter une modification."),
      q("Que signifie RPO ?", "Perte maximale de données acceptable exprimée en temps", "Durée de réparation réseau", "Puissance du serveur", "Nombre de sauvegardes", "Le RPO définit l'objectif de point de reprise."),
      q("Quel principe limite les données collectées ?", "Minimisation", "Duplication", "Publication", "Conservation illimitée", "La minimisation réduit les données aux besoins."),
      q("Pourquoi classifier les données ?", "Adapter leur protection", "Augmenter leur taille", "Supprimer les accès", "Éviter les sauvegardes", "La classification guide les mesures de sécurité."),
      q("Comment vérifier une sauvegarde ?", "Effectuer un test de restauration", "Renommer les fichiers", "Vérifier uniquement le nom", "Copier un raccourci", "Un test de restauration vérifie son exploitabilité."),
      q("Quel risque présente un partage public mal configuré ?", "Exposition de données", "Compression automatique", "Hausse du CPU", "Perte de VLAN", "Les permissions excessives exposent les informations."),
      q("Que signifie chiffrement au repos ?", "Protection des données stockées", "Protection de l'écran", "Contrôle DNS", "Réduction du stockage", "Le chiffrement au repos protège les supports."),
      q("Quel mécanisme retrace les consultations de données ?", "Journal d'accès", "Compte anonyme", "Partage public", "Désactivation des logs", "Les journaux permettent d'auditer les accès."),
      q("Quel mécanisme encadre la durée de conservation ?", "Politique de rétention", "NAT", "DHCP", "ARP", "La rétention définit les règles de conservation."),
      q("Pourquoi conserver une sauvegarde hors ligne ?", "Réduire son exposition aux attaques réseau", "Augmenter la RAM", "Améliorer le Wi-Fi", "Supprimer les erreurs humaines", "L'isolement protège certaines copies."),
    ],

    difficile: [
      q("Pourquoi la réplication ne remplace-t-elle pas une sauvegarde ?", "Elle peut propager les suppressions", "Elle garantit toujours l'historique", "Elle empêche les erreurs", "Elle élimine les ransomwares", "La réplication peut reproduire les incidents."),
      q("Que documente une chaîne de conservation forensic ?", "Les transferts et manipulations des éléments", "Les préférences d'écran", "Les prix des licences", "La bande passante", "La traçabilité documente le traitement des preuves."),
      q("Pourquoi un hash ne prouve-t-il pas l'auteur d'un fichier ?", "Il contrôle le contenu, pas l'identité", "Il chiffre le fichier", "Il supprime les métadonnées", "Il certifie une signature", "L'intégrité ne prouve pas automatiquement l'authenticité."),
      q("Quelle mesure protège contre une suppression accidentelle ?", "Sauvegardes versionnées", "Réplication seule", "Partage public", "Suppression des logs", "Les versions permettent de revenir à un état antérieur."),
      q("Que signifie pseudonymisation ?", "Remplacement d'identifiants par des pseudonymes", "Anonymisation toujours irréversible", "Suppression des sauvegardes", "Chiffrement des câbles", "La pseudonymisation n'est pas nécessairement irréversible."),
      q("Pourquoi séparer les clés des données chiffrées ?", "Réduire leur exposition simultanée", "Augmenter la latence", "Éviter le RBAC", "Supprimer les sauvegardes", "La séparation renforce la protection."),
      q("Quel contrôle limite les extractions massives non autorisées ?", "Droits minimaux et surveillance", "Compte partagé", "Accès public", "Logs désactivés", "Les contrôles d'accès et la surveillance réduisent les abus."),
      q("À quoi sert une analyse d'impact RGPD ?", "Évaluer les risques pour les personnes", "Certifier le câblage", "Mesurer la RAM", "Installer un hyperviseur", "Une AIPD examine les risques pour les droits et libertés."),
      q("Quel est le rôle d'un catalogue de données ?", "Documenter les jeux de données", "Remplacer le chiffrement", "Supprimer les responsables", "Ouvrir tous les accès", "Le catalogue facilite la gouvernance."),
      q("Pourquoi utiliser des sauvegardes immuables ?", "Limiter les modifications et suppressions", "Augmenter la vitesse réseau", "Désactiver la MFA", "Simplifier les attaques", "L'immutabilité renforce la résilience."),
    ],
  },

  awareness: {
    intermediaire: [
      q("Un email demande une connexion urgente. Que faire ?", "Vérifier par un canal officiel", "Cliquer immédiatement", "Envoyer son mot de passe", "Désactiver la MFA", "Une demande inhabituelle doit être vérifiée."),
      q("Que signifie quishing ?", "Phishing par QR code", "Chiffrement des disques", "Panne cloud", "Mise à jour système", "Un QR code peut conduire vers un site frauduleux."),
      q("Pourquoi utiliser un gestionnaire de mots de passe ?", "Créer et conserver des mots de passe uniques", "Partager un mot de passe", "Désactiver les contrôles", "Publier les accès", "Il facilite l'utilisation de mots de passe distincts."),
      q("Un appelant réclame un code MFA. Que faire ?", "Refuser et vérifier son identité", "Communiquer le code", "Publier le code", "Désactiver le compte", "Un code MFA ne doit pas être transmis."),
      q("Que faire d'une clé USB inconnue ?", "La remettre au service compétent sans la brancher", "La tester sur son PC", "La prêter", "Copier son contenu", "Un périphérique inconnu peut présenter des risques."),
      q("Pourquoi verrouiller sa session ?", "Empêcher les accès non autorisés", "Augmenter la RAM", "Accélérer Internet", "Sauvegarder le cloud", "Le verrouillage protège l'accès au poste."),
      q("Quel indice peut révéler un faux site ?", "Un domaine inhabituel", "La présence d'un logo", "Une couleur bleue", "Une page rapide", "Le domaine doit être vérifié attentivement."),
      q("Après un clic suspect, que faire ?", "Signaler rapidement", "Effacer les preuves", "Attendre plusieurs semaines", "Ignorer", "Un signalement rapide facilite la réponse."),
      q("Comment protéger les documents professionnels ?", "Utiliser les outils approuvés", "Les envoyer sur son email personnel", "Les partager publiquement", "Utiliser un compte commun", "Les outils autorisés permettent de mieux contrôler les données."),
      q("Pourquoi mettre à jour ses appareils ?", "Corriger des vulnérabilités", "Supprimer tous les risques", "Éviter la MFA", "Garantir zéro phishing", "Les mises à jour corrigent notamment des failles."),
    ],

    difficile: [
      q("Une demande urgente provient d'un dirigeant. Que faire ?", "Vérifier par un canal indépendant", "Exécuter sans contrôle", "Partager tous les accès", "Supprimer le message", "La fraude au président exploite l'urgence et l'autorité."),
      q("Un email réussit SPF. Est-il forcément légitime ?", "Non, SPF seul ne garantit pas sa légitimité", "Oui, toujours", "Oui, avec un logo", "Oui, s'il est court", "SPF ne suffit pas à établir la confiance."),
      q("Une notification MFA inconnue apparaît. Que faire ?", "Refuser et signaler", "Accepter", "Partager son code", "Désactiver les journaux", "Cela peut signaler une tentative d'accès."),
      q("Un collègue demande des données sensibles sur une messagerie personnelle. Que faire ?", "Utiliser un canal autorisé après vérification", "Tout transmettre", "Publier un lien ouvert", "Supprimer la classification", "Les données sensibles exigent des canaux approuvés."),
      q("Pourquoi expliquer les résultats des simulations de phishing ?", "Renforcer les apprentissages", "Humilier les participants", "Éviter les signalements", "Remplacer les contrôles", "Le retour pédagogique développe les bons réflexes."),
      q("Une voix imite un dirigeant et demande un virement. Que faire ?", "Confirmer par un canal indépendant", "Se fier à la voix", "Transférer immédiatement", "Désactiver les validations", "Une voix peut être imitée artificiellement."),
      q("Quel risque présente une autorisation OAuth inconnue ?", "Accès excessif aux données ou services", "Amélioration du chiffrement", "Suppression des logs", "Réduction du phishing", "Les autorisations déléguées peuvent exposer des ressources."),
      q("Un document demande d'activer des macros. Que faire ?", "Vérifier la source et appliquer la politique interne", "Activer systématiquement", "Désactiver l'antivirus", "Publier le document", "Les macros peuvent exécuter du code."),
      q("Pourquoi signaler un phishing même sans avoir cliqué ?", "Aider à détecter une campagne", "Parce que tous les messages sont sûrs", "Pour supprimer les sauvegardes", "Pour éviter les mises à jour", "Le signalement peut protéger d'autres utilisateurs."),
      q("Un utilisateur a divulgué son mot de passe. Quelle priorité ?", "Alerter et sécuriser le compte", "Attendre la prochaine rotation", "Partager le mot de passe", "Supprimer les journaux", "Une réponse rapide limite les conséquences."),
    ],
  },
};