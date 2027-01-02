"use client";

import { useEffect, useRef, useState } from "react";
import { Orbitron } from "next/font/google";
import FiberProgress from "../_site/fiber";
import { SiteTopBar, usePrefs } from "../_site/chrome";

const orbitron = Orbitron({ subsets: ["latin"], weight: ["800"], display: "swap" });

type Question = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Category = {
  title: string;
  icon: string;
  description: string;
  questions: Question[];
};

const categories: Category[] = [
  {
    title: "Cybersécurité",
    icon: "🔐",
    description: "Apprenez à protéger vos comptes et appareils.",
    questions: [
      {
        question: "Qu'est-ce que la cybersécurité ?",
        options: [
          "La protection des systèmes et données numériques",
          "La réparation des écrans",
          "La création de jeux vidéo",
        ],
        answer: 0,
        explanation:
          "La cybersécurité protège les appareils, les réseaux et les informations contre les menaces numériques.",
      },
      {
        question: "Quel mot de passe est le plus sécurisé ?",
        options: [
          "123456",
          "Une longue phrase de passe unique",
          "Votre prénom",
        ],
        answer: 1,
        explanation:
          "Un mot de passe long et unique est plus difficile à deviner.",
      },
      {
        question: "À quoi sert un antivirus ?",
        options: [
          "À détecter et bloquer certaines menaces",
          "À accélérer Internet",
          "À augmenter la mémoire",
        ],
        answer: 0,
        explanation:
          "Un antivirus aide à détecter et bloquer les logiciels malveillants.",
      },
      {
        question: "Pourquoi mettre à jour son ordinateur ?",
        options: [
          "Pour changer sa couleur",
          "Pour corriger des failles de sécurité",
          "Pour supprimer Internet",
        ],
        answer: 1,
        explanation:
          "Les mises à jour corrigent notamment des vulnérabilités.",
      },
      {
        question: "Qu'est-ce qu'un rançongiciel ?",
        options: [
          "Un logiciel de dessin",
          "Un logiciel malveillant qui bloque des données et réclame une rançon",
          "Un navigateur Internet",
        ],
        answer: 1,
        explanation:
          "Un rançongiciel peut rendre les données inaccessibles et demander un paiement.",
      },
      {
        question: "À quoi sert la double authentification ?",
        options: [
          "À renforcer la sécurité des connexions",
          "À doubler la vitesse du Wi-Fi",
          "À supprimer les fichiers",
        ],
        answer: 0,
        explanation:
          "Elle ajoute une vérification supplémentaire lors de la connexion.",
      },
      {
        question: "Que faire si un site demande votre mot de passe de manière suspecte ?",
        options: [
          "Le communiquer immédiatement",
          "Vérifier l'adresse et passer par le site officiel",
          "Envoyer le mot de passe par e-mail",
        ],
        answer: 1,
        explanation:
          "Il faut vérifier l'authenticité du site avant toute connexion.",
      },
      {
        question: "Pourquoi verrouiller son ordinateur ?",
        options: [
          "Pour empêcher les accès non autorisés",
          "Pour économiser Internet",
          "Pour augmenter le stockage",
        ],
        answer: 0,
        explanation:
          "Le verrouillage protège votre session lorsque vous vous absentez.",
      },
      {
        question: "Que signifie une faille de sécurité ?",
        options: [
          "Une faiblesse pouvant être exploitée",
          "Un problème de luminosité",
          "Une panne de clavier",
        ],
        answer: 0,
        explanation:
          "Une faille est une faiblesse qui peut compromettre la sécurité.",
      },
      {
        question: "Quel est le meilleur réflexe face à une cybermenace ?",
        options: [
          "Ignorer le problème",
          "Agir prudemment et signaler l'incident",
          "Partager ses identifiants",
        ],
        answer: 1,
        explanation:
          "La vigilance et le signalement permettent de mieux réagir.",
      },
    ],
  },

  {
    title: "Cloud",
    icon: "☁️",
    description: "Découvrez le stockage et les services en ligne.",
    questions: [
      {
        question: "Qu'est-ce que le cloud ?",
        options: [
          "Des services informatiques accessibles via Internet",
          "Un câble informatique",
          "Un antivirus",
        ],
        answer: 0,
        explanation:
          "Le cloud permet d'utiliser des ressources et services informatiques à distance.",
      },
      {
        question: "Quel service permet de stocker des fichiers en ligne ?",
        options: ["OneDrive", "Calculatrice", "Bloc-notes"],
        answer: 0,
        explanation:
          "OneDrive est un service de stockage et de partage de fichiers.",
      },
      {
        question: "Quel avantage offre le cloud ?",
        options: [
          "Accéder à ses fichiers depuis plusieurs appareils autorisés",
          "Supprimer tous les virus",
          "Ne jamais avoir besoin d'Internet",
        ],
        answer: 0,
        explanation:
          "Les fichiers peuvent être accessibles depuis différents appareils connectés.",
      },
      {
        question: "Le cloud est-il automatiquement sécurisé ?",
        options: [
          "Oui, toujours",
          "Non, il faut aussi protéger les comptes et les accès",
          "Il n'existe aucun risque",
        ],
        answer: 1,
        explanation:
          "La sécurité dépend notamment des configurations et des utilisateurs.",
      },
      {
        question: "Que faut-il protéger pour accéder au cloud ?",
        options: ["Ses identifiants", "Son fond d'écran", "Sa souris"],
        answer: 0,
        explanation:
          "Les identifiants donnent accès aux ressources et doivent rester confidentiels.",
      },
      {
        question: "Qu'est-ce qu'une synchronisation ?",
        options: [
          "La mise à jour de fichiers entre plusieurs emplacements",
          "La suppression d'Internet",
          "Le nettoyage du clavier",
        ],
        answer: 0,
        explanation:
          "La synchronisation permet de retrouver des versions actualisées de ses fichiers.",
      },
      {
        question: "Peut-on partager un fichier cloud avec une autre personne ?",
        options: [
          "Oui, en définissant les autorisations",
          "Non, jamais",
          "Uniquement avec une clé USB",
        ],
        answer: 0,
        explanation:
          "Les services cloud proposent généralement des options de partage.",
      },
      {
        question: "Que signifie sauvegarder dans le cloud ?",
        options: [
          "Conserver une copie de ses données sur un service distant",
          "Effacer les fichiers",
          "Éteindre son ordinateur",
        ],
        answer: 0,
        explanation:
          "Une sauvegarde cloud peut permettre de restaurer des données après un incident.",
      },
      {
        question: "Quel est un risque du partage public d'un document ?",
        options: [
          "Une divulgation involontaire",
          "Une amélioration automatique du fichier",
          "Une augmentation de la batterie",
        ],
        answer: 0,
        explanation:
          "Un lien public peut permettre à des personnes non prévues d'accéder au document.",
      },
      {
        question: "Quel réflexe adopter avant de partager un document ?",
        options: [
          "Vérifier les destinataires et leurs autorisations",
          "Le publier partout",
          "Désactiver toutes les protections",
        ],
        answer: 0,
        explanation:
          "Le contrôle des accès contribue à protéger les informations.",
      },
    ],
  },

  {
    title: "Data",
    icon: "📊",
    description: "Comprenez les données et leur protection.",
    questions: [
      {
        question: "Qu'est-ce qu'une donnée informatique ?",
        options: [
          "Une information enregistrée ou traitée numériquement",
          "Un câble réseau",
          "Un écran",
        ],
        answer: 0,
        explanation:
          "Une donnée peut être un texte, un nombre, une image ou une autre information.",
      },
      {
        question: "Qu'est-ce qu'une donnée personnelle ?",
        options: [
          "Une information permettant d'identifier une personne",
          "Une couleur",
          "Un logiciel",
        ],
        answer: 0,
        explanation:
          "Un nom ou une adresse e-mail peuvent être des données personnelles.",
      },
      {
        question: "Pourquoi sauvegarder ses données ?",
        options: [
          "Pour pouvoir les récupérer en cas de perte",
          "Pour ralentir son ordinateur",
          "Pour supprimer ses fichiers",
        ],
        answer: 0,
        explanation:
          "Les sauvegardes permettent de restaurer des informations après certains incidents.",
      },
      {
        question: "Que signifie analyser des données ?",
        options: [
          "Examiner des informations pour en tirer des conclusions",
          "Effacer tous les documents",
          "Changer d'écran",
        ],
        answer: 0,
        explanation:
          "L'analyse permet de comprendre des informations et d'identifier des tendances.",
      },
      {
        question: "Quel logiciel peut servir à organiser des données dans un tableau ?",
        options: ["Excel", "Paint", "Calculatrice"],
        answer: 0,
        explanation:
          "Excel permet de classer, calculer et représenter des données.",
      },
      {
        question: "Qu'est-ce qu'une base de données ?",
        options: [
          "Un ensemble organisé d'informations",
          "Un périphérique audio",
          "Un câble USB",
        ],
        answer: 0,
        explanation:
          "Une base de données facilite le stockage et la recherche d'informations.",
      },
      {
        question: "Pourquoi protéger les données clients ?",
        options: [
          "Pour préserver leur confidentialité",
          "Pour les rendre publiques",
          "Pour les envoyer à tous",
        ],
        answer: 0,
        explanation:
          "Les données clients doivent être utilisées et partagées de manière appropriée.",
      },
      {
        question: "À quoi sert un graphique ?",
        options: [
          "À représenter visuellement des informations",
          "À réparer un disque",
          "À créer un mot de passe",
        ],
        answer: 0,
        explanation:
          "Un graphique aide à comprendre des chiffres et des évolutions.",
      },
      {
        question: "Que faire avant de supprimer des données importantes ?",
        options: [
          "Vérifier leur utilité et les règles de conservation",
          "Tout supprimer immédiatement",
          "Les publier sur Internet",
        ],
        answer: 0,
        explanation:
          "Il faut vérifier les besoins de conservation et les éventuelles sauvegardes.",
      },
      {
        question: "Pourquoi limiter l'accès aux données ?",
        options: [
          "Pour éviter les consultations non autorisées",
          "Pour ralentir Internet",
          "Pour changer leur format",
        ],
        answer: 0,
        explanation:
          "Les droits d'accès permettent de réserver les informations aux personnes autorisées.",
      },
    ],
  },

  {
    title: "Sensibilisation",
    icon: "🛡️",
    description: "Adoptez les bons réflexes face aux risques numériques.",
    questions: [
      {
        question: "Qu'est-ce que le phishing ?",
        options: [
          "Une tentative de tromperie pour obtenir des informations",
          "Un logiciel de dessin",
          "Une sauvegarde",
        ],
        answer: 0,
        explanation:
          "Le phishing consiste à tromper une personne, souvent avec un faux message.",
      },
      {
        question: "Vous recevez un SMS suspect avec un lien. Que faire ?",
        options: [
          "Cliquer immédiatement",
          "Vérifier par un canal officiel indépendant",
          "Communiquer ses coordonnées bancaires",
        ],
        answer: 1,
        explanation:
          "Il est préférable de vérifier directement auprès du service concerné.",
      },
      {
        question: "Un inconnu demande votre code de connexion. Que faire ?",
        options: [
          "Le donner",
          "Refuser de le communiquer",
          "Le publier sur Internet",
        ],
        answer: 1,
        explanation:
          "Un code de connexion est confidentiel.",
      },
      {
        question: "Pourquoi faut-il se méfier des messages très urgents ?",
        options: [
          "Ils peuvent chercher à provoquer une réaction précipitée",
          "Ils sont toujours officiels",
          "Ils ne présentent aucun risque",
        ],
        answer: 0,
        explanation:
          "Les fraudeurs utilisent parfois l'urgence pour pousser à agir sans réfléchir.",
      },
      {
        question: "Vous trouvez une clé USB inconnue. Que faire ?",
        options: [
          "La brancher immédiatement",
          "Ne pas la connecter et la signaler",
          "La donner à un collègue pour la tester",
        ],
        answer: 1,
        explanation:
          "Un support inconnu peut présenter un risque informatique.",
      },
      {
        question: "Quel est le bon réflexe sur un Wi-Fi public ?",
        options: [
          "Éviter les connexions sensibles sans protection adaptée",
          "Désactiver tous les mots de passe",
          "Partager ses identifiants",
        ],
        answer: 0,
        explanation:
          "Un réseau public nécessite une vigilance particulière.",
      },
      {
        question: "Un message annonce un cadeau exceptionnel. Que faire ?",
        options: [
          "Vérifier l'authenticité de l'offre",
          "Envoyer immédiatement ses coordonnées bancaires",
          "Cliquer sans réfléchir",
        ],
        answer: 0,
        explanation:
          "Les fausses récompenses sont parfois utilisées pour attirer les victimes.",
      },
      {
        question: "Pourquoi vérifier l'adresse d'un expéditeur ?",
        options: [
          "Pour repérer certains signes de fraude",
          "Pour accélérer les messages",
          "Pour supprimer les publicités",
        ],
        answer: 0,
        explanation:
          "Une adresse inhabituelle peut être un indice de fraude, sans être une preuve suffisante.",
      },
      {
        question: "Que faire si vous avez cliqué sur un lien suspect ?",
        options: [
          "Ignorer systématiquement l'incident",
          "Signaler rapidement la situation et suivre les consignes de sécurité",
          "Communiquer vos mots de passe",
        ],
        answer: 1,
        explanation:
          "Un signalement rapide permet d'évaluer le risque et de prendre les mesures nécessaires.",
      },
      {
        question: "Quel est le meilleur comportement face à un message douteux ?",
        options: [
          "Prendre le temps de vérifier",
          "Agir dans la précipitation",
          "Transmettre ses informations personnelles",
        ],
        answer: 0,
        explanation:
          "Prendre le temps de vérifier réduit le risque de tomber dans un piège.",
      },
    ],
  },
  {
    title: "SOC / SIEM",
    icon: "\u{1F4E1}",
    description: "Analyse des logs, détection et réponse aux incidents.",
    questions: [
      {
        question: "Que signifie SOC dans le domaine de la cybersécurité ?",
        options: [
          "Security Operations Center : une équipe et un lieu qui surveillent la sécurité en continu",
          "Système d'Ordinateurs Connectés",
          "Service d'Offres Commerciales",
        ],
        answer: 0,
        explanation:
          "Un SOC (centre des opérations de sécurité) surveille les systèmes d'information en continu pour détecter les attaques et y répondre.",
      },
      {
        question: "À quoi sert un SIEM ?",
        options: [
          "À réparer les ordinateurs en panne",
          "À collecter et analyser les journaux de nombreuses sources pour détecter les incidents",
          "À créer des mots de passe",
        ],
        answer: 1,
        explanation:
          "Un SIEM centralise les journaux (logs) des serveurs, postes et équipements réseau, les analyse et déclenche des alertes.",
      },
      {
        question: "Qu'est-ce qu'un log (journal d'événements) ?",
        options: [
          "Un jeu vidéo en ligne",
          "Une sauvegarde complète du disque",
          "Un enregistrement daté d'un événement : connexion, erreur, action d'un utilisateur",
        ],
        answer: 2,
        explanation:
          "Les logs gardent la trace de ce qui se passe sur un système. Ils servent à comprendre et à prouver ce qui s'est produit.",
      },
      {
        question: "Sous Windows, quel identifiant d'événement correspond à un échec d'ouverture de session ?",
        options: [
          "4624",
          "4625",
          "4634",
        ],
        answer: 1,
        explanation:
          "L'événement 4625 signale un échec de connexion. Le 4624 indique une connexion réussie et le 4634 une fermeture de session.",
      },
      {
        question: "Dans un journal, vous voyez des dizaines d'échecs de connexion en quelques secondes depuis la même adresse IP. De quoi peut-il s'agir ?",
        options: [
          "D'une mise à jour automatique",
          "D'une tentative de force brute",
          "D'une sauvegarde planifiée",
        ],
        answer: 1,
        explanation:
          "De nombreux essais rapides de mots de passe depuis une même source sont typiques d'une attaque par force brute.",
      },
      {
        question: "Qu'est-ce que la corrélation d'événements dans un SIEM ?",
        options: [
          "Effacer les anciens journaux",
          "Relier plusieurs événements pour repérer un scénario d'attaque",
          "Chiffrer les disques",
        ],
        answer: 1,
        explanation:
          "Un événement isolé peut sembler banal. Relier plusieurs événements (par exemple des échecs de connexion suivis d'une réussite) révèle une attaque.",
      },
      {
        question: "Qu'appelle-t-on un faux positif ?",
        options: [
          "Une alerte déclenchée par une activité en réalité légitime",
          "Une attaque qui n'a pas été détectée",
          "Un mot de passe trop court",
        ],
        answer: 0,
        explanation:
          "Un faux positif est une alerte à tort. Trop de faux positifs fatiguent les analystes : il faut ajuster les règles de détection.",
      },
      {
        question: "Pourquoi centraliser les journaux sur un serveur distinct ?",
        options: [
          "Pour gagner de la place sur les postes uniquement",
          "Parce qu'un attaquant peut effacer les journaux locaux d'une machine compromise",
          "Pour ralentir le réseau",
        ],
        answer: 1,
        explanation:
          "Si les journaux sont envoyés ailleurs en temps réel, l'attaquant ne peut plus effacer ses traces en supprimant les fichiers de la machine.",
      },
      {
        question: "Pourquoi l'heure des machines doit-elle être synchronisée (NTP) ?",
        options: [
          "Pour que les événements de plusieurs machines puissent être remis dans le bon ordre",
          "Pour économiser de l'énergie",
          "Pour accélérer Internet",
        ],
        answer: 0,
        explanation:
          "Sans horloges synchronisées, on ne peut pas reconstituer la chronologie d'une attaque à partir de journaux de machines différentes.",
      },
      {
        question: "Un poste est probablement compromis. Quelle est la meilleure première réaction ?",
        options: [
          "Le reformater immédiatement",
          "L'isoler du réseau pour limiter la propagation, puis analyser",
          "Attendre sans rien faire",
        ],
        answer: 1,
        explanation:
          "Isoler le poste (confinement) stoppe la propagation tout en conservant les traces utiles. Reformater tout de suite détruirait les preuves.",
      },
    ],
  },
  {
    title: "Systèmes & Réseaux",
    icon: "\u{1F5A5}\u{FE0F}",
    description: "Windows Server, Linux, TCP/IP, DNS et Active Directory.",
    questions: [
      {
        question: "Quel protocole traduit un nom de domaine en adresse IP ?",
        options: [
          "DHCP",
          "DNS",
          "SMTP",
        ],
        answer: 1,
        explanation:
          "Le DNS (Domain Name System) est l'annuaire d'Internet : il convertit un nom comme un site web en adresse IP.",
      },
      {
        question: "À quoi sert le protocole DHCP ?",
        options: [
          "À chiffrer les communications",
          "À attribuer automatiquement une adresse IP aux machines",
          "À envoyer des e-mails",
        ],
        answer: 1,
        explanation:
          "Le DHCP distribue automatiquement aux appareils leur adresse IP et leur configuration réseau, ce qui évite de tout saisir à la main.",
      },
      {
        question: "Quel est le port par défaut du protocole HTTPS ?",
        options: [
          "443",
          "80",
          "22",
        ],
        answer: 0,
        explanation:
          "HTTPS utilise le port 443. Le port 80 correspond à HTTP non chiffré et le 22 à SSH.",
      },
      {
        question: "Combien de couches comporte le modèle OSI ?",
        options: [
          "4",
          "5",
          "7",
        ],
        answer: 2,
        explanation:
          "Le modèle OSI comporte 7 couches, de la couche physique à la couche application.",
      },
      {
        question: "Qu'est-ce qu'Active Directory ?",
        options: [
          "Un logiciel de sauvegarde",
          "Un navigateur web",
          "Un annuaire Microsoft qui centralise utilisateurs, ordinateurs et droits d'accès",
        ],
        answer: 2,
        explanation:
          "Active Directory est l'annuaire des réseaux Windows : il gère les comptes, les groupes, les ordinateurs et les autorisations.",
      },
      {
        question: "Quelle commande Linux liste les fichiers d'un dossier ?",
        options: [
          "ls",
          "cd",
          "rm",
        ],
        answer: 0,
        explanation:
          "ls affiche le contenu d'un dossier. cd change de dossier et rm supprime des fichiers.",
      },
      {
        question: "Quelle commande Windows affiche la configuration IP d'une machine ?",
        options: [
          "ping",
          "ipconfig",
          "tracert",
        ],
        answer: 1,
        explanation:
          "ipconfig montre l'adresse IP, le masque et la passerelle. ping teste la joignabilité et tracert suit le chemin vers une destination.",
      },
      {
        question: "Quelle notation CIDR correspond au masque 255.255.255.0 ?",
        options: [
          "/8",
          "/16",
          "/24",
        ],
        answer: 2,
        explanation:
          "255.255.255.0 compte 24 bits à 1, soit /24 : 254 adresses utilisables pour les machines du réseau.",
      },
      {
        question: "Que dit le principe du moindre privilège ?",
        options: [
          "Donner à tous les droits d'administrateur pour simplifier",
          "Donner à chacun uniquement les droits nécessaires à sa tâche",
          "Partager un seul compte administrateur",
        ],
        answer: 1,
        explanation:
          "Limiter les droits réduit les dégâts en cas d'erreur ou de compte compromis.",
      },
      {
        question: "Que fait un pare-feu (firewall) ?",
        options: [
          "Il filtre le trafic réseau selon des règles",
          "Il accélère la connexion Internet",
          "Il sauvegarde les fichiers",
        ],
        answer: 0,
        explanation:
          "Un pare-feu autorise ou bloque les flux entrants et sortants selon des règles définies.",
      },
    ],
  },
  {
    title: "Matériels & Logiciels",
    icon: "\u{1F4BB}",
    description: "Hardware, dépannage, maintenance et systèmes d'exploitation.",
    questions: [
      {
        question: "Quel composant est souvent appelé le « cerveau » de l'ordinateur ?",
        options: [
          "La carte son",
          "Le processeur (CPU)",
          "Le ventilateur",
        ],
        answer: 1,
        explanation:
          "Le processeur exécute les instructions des programmes et coordonne le travail des autres composants.",
      },
      {
        question: "À quoi sert la mémoire vive (RAM) ?",
        options: [
          "À conserver définitivement les fichiers",
          "À stocker temporairement les données des programmes en cours d'utilisation",
          "À afficher les images à l'écran",
        ],
        answer: 1,
        explanation:
          "La RAM est rapide mais temporaire : son contenu disparaît quand l'ordinateur s'éteint.",
      },
      {
        question: "Quel est l'avantage principal d'un SSD par rapport à un disque dur classique (HDD) ?",
        options: [
          "Il est nettement plus rapide et n'a pas de pièce mécanique en mouvement",
          "Il a toujours plus de capacité",
          "Il fonctionne sans électricité",
        ],
        answer: 0,
        explanation:
          "Un SSD stocke les données sur des puces : accès beaucoup plus rapides, silence et meilleure résistance aux chocs.",
      },
      {
        question: "Un PC ne s'allume pas et aucun voyant ne s'allume. Que vérifier en premier ?",
        options: [
          "Réinstaller Windows",
          "L'alimentation : câble, prise et interrupteur",
          "Changer la carte graphique",
        ],
        answer: 1,
        explanation:
          "On commence toujours par le plus simple : sans courant, rien ne peut démarrer.",
      },
      {
        question: "Que permet le BIOS / UEFI ?",
        options: [
          "Configurer le matériel de base et lancer le démarrage avant le système d'exploitation",
          "Naviguer sur Internet",
          "Écrire des documents",
        ],
        answer: 0,
        explanation:
          "Le BIOS / UEFI est le premier programme qui s'exécute : il initialise le matériel puis lance le système d'exploitation.",
      },
      {
        question: "Qu'est-ce qu'un pilote (driver) ?",
        options: [
          "Un câble de connexion",
          "Un type de virus",
          "Un logiciel qui permet au système de communiquer avec un matériel",
        ],
        answer: 2,
        explanation:
          "Sans pilote adapté, une imprimante, une carte graphique ou une carte réseau peut mal fonctionner, voire rester inutilisable.",
      },
      {
        question: "Pourquoi faut-il installer les mises à jour du système et des logiciels ?",
        options: [
          "Uniquement pour changer l'apparence",
          "Pour corriger des failles de sécurité et des bugs",
          "Pour ralentir l'ordinateur",
        ],
        answer: 1,
        explanation:
          "Les mises à jour corrigent des erreurs et surtout des failles que des attaquants peuvent exploiter.",
      },
      {
        question: "Un ordinateur surchauffe et son ventilateur est très bruyant. Quelle cause est fréquente ?",
        options: [
          "Une accumulation de poussière qui gêne le refroidissement",
          "Un écran trop lumineux",
          "Un clavier défectueux",
        ],
        answer: 0,
        explanation:
          "La poussière bouche les grilles et le radiateur. Un nettoyage, et parfois le remplacement de la pâte thermique, règle souvent le problème.",
      },
      {
        question: "Avant une réparation risquée ou une réinstallation, que faut-il faire ?",
        options: [
          "Supprimer tous les fichiers",
          "Débrancher l'écran",
          "Sauvegarder les données importantes",
        ],
        answer: 2,
        explanation:
          "Une sauvegarde évite de perdre définitivement des fichiers si quelque chose se passe mal.",
      },
      {
        question: "Avant d'ouvrir un ordinateur fixe pour toucher aux composants, que faut-il faire ?",
        options: [
          "L'éteindre, le débrancher, puis se décharger de l'électricité statique",
          "Travailler appareil allumé pour voir ce qui se passe",
          "Porter des gants en laine",
        ],
        answer: 0,
        explanation:
          "On coupe l'alimentation et on se décharge (bracelet antistatique ou contact avec une partie métallique du boîtier) : l'électricité statique peut endommager les composants.",
      },
    ],
  },
  {
    title: "Développement & Programmation",
    icon: "\u{2328}\u{FE0F}",
    description: "Python, JavaScript, TypeScript, HTML, CSS et React.",
    questions: [
      {
        question: "Quel langage décrit la structure et le contenu d'une page web ?",
        options: [
          "Python",
          "CSS",
          "HTML",
        ],
        answer: 2,
        explanation:
          "HTML définit les titres, paragraphes, liens et images d'une page : c'est son squelette.",
      },
      {
        question: "À quoi sert le CSS ?",
        options: [
          "À mettre en forme la page : couleurs, polices, mise en page",
          "À stocker des données",
          "À chiffrer des mots de passe",
        ],
        answer: 0,
        explanation:
          "Le CSS décrit l'apparence d'une page web, sans en changer le contenu.",
      },
      {
        question: "Quel est le rôle principal de JavaScript sur un site web ?",
        options: [
          "Dessiner uniquement des icônes",
          "Rendre les pages interactives, dans le navigateur",
          "Remplacer le système d'exploitation",
        ],
        answer: 1,
        explanation:
          "JavaScript réagit aux actions de l'utilisateur : clics, formulaires, animations, mises à jour sans recharger la page.",
      },
      {
        question: "Qu'est-ce qu'une variable en programmation ?",
        options: [
          "Un type de boucle",
          "Une erreur du programme",
          "Un espace nommé en mémoire qui stocke une valeur",
        ],
        answer: 2,
        explanation:
          "Une variable porte un nom et contient une valeur que le programme peut lire ou modifier.",
      },
      {
        question: "À quoi sert une boucle ?",
        options: [
          "À répéter des instructions plusieurs fois",
          "À arrêter définitivement le programme",
          "À sauvegarder le code",
        ],
        answer: 0,
        explanation:
          "Une boucle évite de recopier les mêmes instructions : elle les répète tant qu'une condition est vraie ou pour chaque élément d'une liste.",
      },
      {
        question: "À quoi sert Git ?",
        options: [
          "À compresser des images",
          "À suivre l'historique des modifications du code et à collaborer",
          "À envoyer des e-mails",
        ],
        answer: 1,
        explanation:
          "Git enregistre chaque version du code, permet de revenir en arrière et de travailler à plusieurs sans s'écraser mutuellement.",
      },
      {
        question: "Qu'est-ce qu'une API ?",
        options: [
          "Un langage de style",
          "Un virus",
          "Une interface qui permet à des programmes d'échanger des données",
        ],
        answer: 2,
        explanation:
          "Une API définit comment un programme peut demander des informations ou des actions à un autre.",
      },
      {
        question: "Qu'est-ce qu'un « bug » ?",
        options: [
          "Une erreur dans un programme qui provoque un comportement inattendu",
          "Une mise à jour de sécurité",
          "Un outil de test",
        ],
        answer: 0,
        explanation:
          "Un bug est un défaut du code. Les tests et le débogage servent à les trouver et à les corriger.",
      },
      {
        question: "Pourquoi ne jamais écrire un mot de passe ou une clé d'API directement dans le code ?",
        options: [
          "Parce que cela ralentit le programme",
          "Parce que le code est souvent partagé et versionné : le secret pourrait fuiter",
          "Parce que le texte n'est pas autorisé dans le code",
        ],
        answer: 1,
        explanation:
          "Un secret publié par erreur sur un dépôt en ligne peut être récupéré très vite. On le place dans des variables d'environnement ou un coffre.",
      },
      {
        question: "Comment se protéger d'une injection SQL ?",
        options: [
          "En cachant le formulaire",
          "En changeant de navigateur",
          "En utilisant des requêtes paramétrées plutôt qu'en collant les saisies dans la requête",
        ],
        answer: 2,
        explanation:
          "Avec des requêtes paramétrées, la saisie de l'utilisateur reste une simple donnée et ne peut plus modifier la requête.",
      },
    ],
  },
  {
    title: "Pentest & Ethical Hacking",
    icon: "\u{1F41E}",
    description: "OWASP, reconnaissance et tests d'intrusion autorisés.",
    questions: [
      {
        question: "Qu'est-ce qui distingue un test d'intrusion légitime d'une attaque ?",
        options: [
          "Les outils utilisés",
          "L'autorisation écrite préalable du propriétaire du système",
          "L'heure à laquelle il est réalisé",
        ],
        answer: 1,
        explanation:
          "Sans autorisation écrite, tester un système est illégal. Le cadre contractuel est ce qui fait un pentest.",
      },
      {
        question: "Que définit le périmètre (scope) d'un test d'intrusion ?",
        options: [
          "Le prix de la prestation",
          "La couleur du rapport",
          "La liste des systèmes et des actions autorisés pour le test",
        ],
        answer: 2,
        explanation:
          "Tout ce qui est hors périmètre ne doit pas être testé. Le périmètre protège à la fois le client et le testeur.",
      },
      {
        question: "Quelle est généralement la première étape d'un test d'intrusion ?",
        options: [
          "La reconnaissance : collecter des informations sur la cible autorisée",
          "La rédaction du rapport final",
          "La suppression des traces",
        ],
        answer: 0,
        explanation:
          "On commence par comprendre la cible : domaines, services exposés, technologies utilisées.",
      },
      {
        question: "Qu'est-ce que la reconnaissance passive ?",
        options: [
          "Envoyer de nombreuses requêtes à la cible",
          "Collecter des informations publiques sans interagir directement avec la cible",
          "Tester des mots de passe",
        ],
        answer: 1,
        explanation:
          "La reconnaissance passive exploite des sources publiques (registres, moteurs de recherche…) et laisse très peu de traces chez la cible.",
      },
      {
        question: "Que référence l'OWASP Top 10 ?",
        options: [
          "Les dix meilleurs langages de programmation",
          "Les dix plus gros hébergeurs",
          "Les risques de sécurité les plus critiques des applications web",
        ],
        answer: 2,
        explanation:
          "L'OWASP Top 10 est une référence mondiale des risques web, utilisée pour former les développeurs et guider les tests.",
      },
      {
        question: "À quoi sert un scan de ports sur un système que l'on est autorisé à tester ?",
        options: [
          "À identifier les ports ouverts et les services exposés",
          "À réparer le réseau",
          "À chiffrer les données",
        ],
        answer: 0,
        explanation:
          "Connaître les services exposés permet de repérer ceux qui sont inutiles ou mal protégés.",
      },
      {
        question: "Quelle mesure aide à prévenir les failles XSS ?",
        options: [
          "Désactiver HTTPS",
          "Échapper et valider les données affichées dans la page",
          "Utiliser des mots de passe courts",
        ],
        answer: 1,
        explanation:
          "Traiter les saisies comme des données, et non comme du code, empêche l'exécution de scripts injectés.",
      },
      {
        question: "Pourquoi les identifiants par défaut d'un équipement sont-ils un risque ?",
        options: [
          "Ils sont connus publiquement et testés en premier par les attaquants",
          "Ils ralentissent le système",
          "Ils sont trop longs à saisir",
        ],
        answer: 0,
        explanation:
          "Les listes d'identifiants par défaut circulent partout. Les changer dès l'installation est une mesure de base.",
      },
      {
        question: "Vous découvrez une faille chez un tiers. Quelle est la bonne pratique ?",
        options: [
          "La publier immédiatement pour prévenir tout le monde",
          "La signaler de façon responsable au propriétaire, sans l'exploiter",
          "L'utiliser pour accéder aux données et prouver qu'elle existe",
        ],
        answer: 1,
        explanation:
          "La divulgation responsable laisse au propriétaire le temps de corriger avant toute publication, et sans accès abusif aux données.",
      },
      {
        question: "Que doit contenir un bon rapport de test d'intrusion ?",
        options: [
          "Uniquement la liste des outils utilisés",
          "Les mots de passe des utilisateurs en clair",
          "Les failles trouvées, leur gravité et des recommandations de correction",
        ],
        answer: 2,
        explanation:
          "Un rapport utile explique ce qui a été trouvé, quel risque cela représente et comment le corriger, par priorité.",
      },
    ],
  },
  {
    title: "Virtualisation & Conteneurs",
    icon: "\u{1F4E6}",
    description: "VMware, Hyper-V, Proxmox, Docker et Kubernetes.",
    questions: [
      {
        question: "Qu'est-ce qu'un hyperviseur ?",
        options: [
          "Un logiciel antivirus",
          "Un logiciel qui permet d'exécuter plusieurs machines virtuelles sur une même machine physique",
          "Un type de câble réseau",
        ],
        answer: 1,
        explanation:
          "L'hyperviseur partage le matériel (processeur, mémoire, disque) entre plusieurs machines virtuelles isolées les unes des autres.",
      },
      {
        question: "Parmi ces solutions, laquelle est un hyperviseur ?",
        options: [
          "Wireshark",
          "Hyper-V",
          "Notepad",
        ],
        answer: 1,
        explanation:
          "Hyper-V (Microsoft) est un hyperviseur, comme VMware ESXi ou Proxmox VE. Wireshark analyse le trafic réseau.",
      },
      {
        question: "Quelle est la différence principale entre une machine virtuelle et un conteneur ?",
        options: [
          "Le conteneur est toujours plus lent",
          "Il n'y a aucune différence",
          "Le conteneur partage le noyau du système hôte : il est plus léger qu'une VM qui embarque un système complet",
        ],
        answer: 2,
        explanation:
          "Un conteneur démarre en quelques secondes et consomme peu, car il n'embarque pas de système d'exploitation complet.",
      },
      {
        question: "Qu'est-ce qu'une image Docker ?",
        options: [
          "Une capture d'écran",
          "Un modèle figé contenant l'application et ses dépendances, à partir duquel on lance des conteneurs",
          "Un disque dur externe",
        ],
        answer: 1,
        explanation:
          "L'image est le modèle en lecture seule. Chaque conteneur lancé à partir d'elle est une instance en cours d'exécution.",
      },
      {
        question: "Quelle commande Docker liste les conteneurs en cours d'exécution ?",
        options: [
          "docker ps",
          "docker build",
          "docker pull",
        ],
        answer: 0,
        explanation:
          "docker ps affiche les conteneurs actifs. docker pull télécharge une image et docker build en construit une.",
      },
      {
        question: "À quoi sert un snapshot (instantané) d'une machine virtuelle ?",
        options: [
          "À supprimer la machine virtuelle",
          "À enregistrer l'état de la VM à un instant donné pour pouvoir y revenir",
          "À augmenter sa mémoire",
        ],
        answer: 1,
        explanation:
          "Un snapshot est pratique avant une mise à jour ou un test risqué : en cas de problème, on revient à l'état précédent.",
      },
      {
        question: "Que fait Kubernetes ?",
        options: [
          "Il orchestre les conteneurs : déploiement, mise à l'échelle et redémarrage automatique",
          "Il crée des fichiers ISO",
          "Il remplace le pare-feu",
        ],
        answer: 0,
        explanation:
          "Kubernetes gère de nombreux conteneurs sur plusieurs machines : il les répartit, les redémarre s'ils tombent et ajuste leur nombre.",
      },
      {
        question: "Quelle est une bonne pratique de sécurité pour les conteneurs ?",
        options: [
          "Les exécuter toujours avec les droits root",
          "Télécharger des images au hasard sur Internet",
          "Utiliser des images officielles et à jour, avec le minimum de droits",
        ],
        answer: 2,
        explanation:
          "Une image douteuse ou obsolète peut contenir des failles ou du code malveillant. Moins un conteneur a de droits, moins il peut causer de dégâts.",
      },
      {
        question: "Pourquoi analyser un fichier suspect dans une machine virtuelle ?",
        options: [
          "Pour isoler l'analyse du système principal",
          "Pour que le fichier s'exécute plus vite",
          "Pour désactiver l'antivirus",
        ],
        answer: 0,
        explanation:
          "Une VM sert de bac à sable : si le fichier est malveillant, on peut restaurer un snapshot sans toucher à l'ordinateur principal.",
      },
      {
        question: "Que deviennent par défaut les données écrites dans un conteneur lorsqu'il est supprimé ?",
        options: [
          "Elles sont perdues, sauf si un volume persistant est utilisé",
          "Elles sont automatiquement sauvegardées",
          "Elles sont envoyées par e-mail",
        ],
        answer: 0,
        explanation:
          "Le système de fichiers d'un conteneur est éphémère. Pour conserver des données, on utilise un volume ou un stockage externe.",
      },
    ],
  },
  {
    title: "Microsoft 365 & Identités",
    icon: "\u{1F194}",
    description: "Entra ID, MFA, Intune, Defender et gestion des accès.",
    questions: [
      {
        question: "Qu'est-ce que Microsoft Entra ID ?",
        options: [
          "Un logiciel de traitement de texte",
          "Le service d'identité et d'accès dans le cloud de Microsoft, anciennement Azure Active Directory",
          "Un type de licence Windows",
        ],
        answer: 1,
        explanation:
          "Entra ID gère les comptes, les groupes et les connexions aux applications Microsoft 365 et à de nombreuses autres applications.",
      },
      {
        question: "Qu'est-ce que l'authentification multifacteur (MFA) ?",
        options: [
          "Demander plusieurs facteurs de vérification, par exemple un mot de passe et un code sur le téléphone",
          "Utiliser un mot de passe très long",
          "Changer de mot de passe chaque jour",
        ],
        answer: 0,
        explanation:
          "Même si un mot de passe est volé, l'attaquant ne peut pas se connecter sans le second facteur : c'est l'une des mesures les plus efficaces.",
      },
      {
        question: "À quoi sert l'accès conditionnel ?",
        options: [
          "À supprimer les comptes inactifs",
          "À sauvegarder la messagerie",
          "À appliquer des règles d'accès selon le contexte : utilisateur, appareil, lieu, niveau de risque",
        ],
        answer: 2,
        explanation:
          "On peut par exemple exiger la MFA hors du bureau, ou bloquer les appareils non conformes.",
      },
      {
        question: "À quoi sert Microsoft Intune ?",
        options: [
          "À créer des présentations",
          "À gérer et sécuriser les appareils et applications de l'organisation",
          "À héberger des sites web",
        ],
        answer: 1,
        explanation:
          "Intune permet de déployer des applications, d'appliquer des règles de sécurité et de vérifier la conformité des ordinateurs et téléphones.",
      },
      {
        question: "Quel est le rôle de Microsoft Defender for Endpoint ?",
        options: [
          "Détecter les menaces sur les postes et serveurs et aider à y répondre",
          "Éditer des vidéos",
          "Gérer la comptabilité",
        ],
        answer: 0,
        explanation:
          "Defender for Endpoint surveille les appareils, détecte les comportements suspects et permet d'isoler une machine compromise.",
      },
      {
        question: "Pourquoi limiter le nombre d'administrateurs généraux ?",
        options: [
          "Parce que les licences coûtent cher",
          "Parce qu'un compte administrateur compromis donne un contrôle quasi total sur l'environnement",
          "Parce que cela accélère la messagerie",
        ],
        answer: 1,
        explanation:
          "Moins il y a de comptes très privilégiés, moins il y a de cibles. On utilise aussi des comptes administrateur distincts du compte quotidien.",
      },
      {
        question: "Un utilisateur reçoit un e-mail l'invitant à « valider son compte Microsoft 365 » sous peine de suspension. Que doit-il faire ?",
        options: [
          "Cliquer vite pour éviter la suspension",
          "Transférer le message à tous ses collègues",
          "Ne pas cliquer et le signaler à l'équipe informatique",
        ],
        answer: 2,
        explanation:
          "Urgence et menace sont typiques de l'hameçonnage. Le signalement permet de protéger toute l'organisation.",
      },
      {
        question: "Qu'apporte l'authentification unique (SSO) ?",
        options: [
          "Se connecter une seule fois pour accéder à plusieurs applications, avec une gestion centralisée des accès",
          "Partager un même mot de passe entre tous les collègues",
          "Supprimer le besoin de MFA",
        ],
        answer: 0,
        explanation:
          "Le SSO simplifie la vie des utilisateurs et permet de retirer tous les accès d'une personne en un seul endroit.",
      },
      {
        question: "Quand un collaborateur quitte l'organisation, que faut-il faire de son compte ?",
        options: [
          "Le laisser actif au cas où",
          "Le désactiver rapidement et retirer ses accès",
          "Donner son mot de passe à son remplaçant",
        ],
        answer: 1,
        explanation:
          "Un compte oublié est une porte ouverte. Le départ d'un collaborateur doit déclencher une procédure de retrait des accès.",
      },
      {
        question: "Pourquoi faut-il désactiver l'authentification héritée (basic authentication) ?",
        options: [
          "Elle consomme trop de bande passante",
          "Elle empêche d'imprimer",
          "Elle ne prend pas en charge la MFA et facilite les attaques par mots de passe",
        ],
        answer: 2,
        explanation:
          "Les anciens protocoles acceptent un simple identifiant et mot de passe : ils contournent donc la MFA.",
      },
    ],
  },
  {
    title: "IA & Automatisation",
    icon: "\u{1F916}",
    description: "Intelligence artificielle, PowerShell, Python et automatisation.",
    questions: [
      {
        question: "Qu'est-ce qu'un modèle de langage (LLM) ?",
        options: [
          "Un tableur",
          "Un pare-feu",
          "Un modèle entraîné sur de grandes quantités de texte pour comprendre et générer du langage",
        ],
        answer: 2,
        explanation:
          "Les assistants d'IA générative reposent sur ces modèles : ils prédisent les mots les plus probables d'après le contexte.",
      },
      {
        question: "Qu'appelle-t-on une « hallucination » d'une IA ?",
        options: [
          "Une réponse fausse ou inventée, présentée avec assurance",
          "Une panne matérielle",
          "Une mise à jour du modèle",
        ],
        answer: 0,
        explanation:
          "Une IA peut inventer des faits, des sources ou du code qui n'existent pas. Il faut toujours vérifier.",
      },
      {
        question: "Qu'est-ce qu'un prompt ?",
        options: [
          "Un virus",
          "L'instruction ou la question donnée à l'IA",
          "Un type de processeur",
        ],
        answer: 1,
        explanation:
          "La qualité d'un prompt (contexte, consigne claire, format attendu) influence directement la qualité de la réponse.",
      },
      {
        question: "Quelle information ne faut-il pas saisir dans un outil d'IA public ?",
        options: [
          "Une question générale sur Python",
          "Un résumé d'un texte public",
          "Des données confidentielles : mots de passe, données clients, secrets d'entreprise",
        ],
        answer: 2,
        explanation:
          "Ce qui est saisi peut être conservé ou exploité par le service. Les données sensibles n'y ont pas leur place.",
      },
      {
        question: "À quoi sert PowerShell ?",
        options: [
          "À automatiser des tâches d'administration, en ligne de commande et par scripts",
          "À retoucher des photos",
          "À créer des vidéos",
        ],
        answer: 0,
        explanation:
          "PowerShell permet d'administrer Windows et de nombreux services, et d'automatiser les tâches répétitives.",
      },
      {
        question: "Quelle commande PowerShell liste les processus en cours ?",
        options: [
          "Get-Help",
          "Get-Process",
          "Set-Location",
        ],
        answer: 1,
        explanation:
          "Get-Process affiche les processus. Get-Help affiche l'aide et Set-Location change de dossier.",
      },
      {
        question: "Pourquoi automatiser une tâche répétitive avec un script ?",
        options: [
          "Pour rendre la tâche plus compliquée",
          "Pour éviter tout test",
          "Pour gagner du temps et réduire les erreurs manuelles",
        ],
        answer: 2,
        explanation:
          "Un script exécute toujours les mêmes étapes de la même façon : gain de temps, fiabilité et traçabilité.",
      },
      {
        question: "Un script a été généré par une IA. Que faire avant de l'exécuter en production ?",
        options: [
          "L'exécuter directement, l'IA ne se trompe pas",
          "Le lire, le comprendre et le tester dans un environnement d'essai",
          "Le publier sans le relire",
        ],
        answer: 1,
        explanation:
          "Un code généré peut contenir des erreurs ou des actions dangereuses. La relecture et le test restent indispensables.",
      },
      {
        question: "Quelle règle appliquer au compte utilisé par un script automatique ?",
        options: [
          "Uniquement les droits nécessaires, avec un secret stocké de façon sécurisée",
          "Les droits d'administrateur complets pour éviter les erreurs",
          "Un mot de passe écrit en clair dans le script",
        ],
        answer: 0,
        explanation:
          "Le principe du moindre privilège limite les dégâts, et un secret écrit en clair dans un script finit souvent par fuiter.",
      },
      {
        question: "Quel outil exécute un script automatiquement à heure fixe ?",
        options: [
          "Le Bloc-notes",
          "Le gestionnaire de fichiers",
          "Le planificateur de tâches sous Windows ou cron sous Linux",
        ],
        answer: 2,
        explanation:
          "Ces planificateurs lancent les scripts à l'heure voulue, sans intervention humaine.",
      },
    ],
  },
];

const f1 = (v: number) => v.toFixed(1);

const ARENA = (() => {
  const cx = 500;
  const rx = 420;
  const ry = 36;
  const base = 214;
  const th = 42;
  const n = 41;
  const dth = ((176 * Math.PI) / 180) / (n - 1);
  const ang = (i: number) => (-88 * Math.PI) / 180 + i * dth;
  const yb = (t: number) => base + ry * Math.cos(t);
  const wave = (t: number) => ((t * 180) / Math.PI + 88) / 176;
  const rnd = (a: number) => ((a * 9301 + 49297) % 233280) / 233280;
  const deg = (i: number) => (ang(i) * 180) / Math.PI;

  const tiers: number[] = [];
  const frac: number[] = [];
  const attic: boolean[] = [];
  for (let i = 0; i < n; i++) {
    const d = deg(i);
    const r = rnd(i * 7 + 3);
    if (d < -8) {
      tiers.push(3);
      frac.push(0);
      attic.push(true);
    } else if (d < 14) {
      tiers.push(3);
      frac.push(0);
      attic.push(false);
    } else if (d < 48) {
      tiers.push(2);
      frac.push(r > 0.3 ? 0.15 + 0.7 * r : 0);
      attic.push(false);
    } else if (d < 66) {
      tiers.push(1);
      frac.push(0.2 + 0.7 * r);
      attic.push(false);
    } else {
      tiers.push(2);
      frac.push(0.1 + 0.6 * r);
      attic.push(false);
    }
  }
  for (let i = 0; i < n; i++) {
    const d = deg(i);
    if (d >= -8 && d < 14) {
      if (rnd(i * 5 + 1) > 0.35) {
        tiers[i] = 3;
        frac[i] = 0;
      } else {
        tiers[i] = 2;
        frac[i] = 0.4 + 0.5 * rnd(i * 3);
      }
    }
  }
  const H = (i: number) => tiers[i] * th + frac[i] * th + (attic[i] ? th * 0.9 : 0);

  const quads: string[] = [];
  const arches: { d: string; delay: number }[] = [];
  const piers: string[] = [];
  const torches: { x: number; y: number; delay: number }[] = [];
  const topPts: string[] = [];

  for (let i = 0; i < n; i++) {
    const t = ang(i);
    const tl = t - dth / 2;
    const tr = t + dth / 2;
    const xl = cx + rx * Math.sin(tl);
    const xr = cx + rx * Math.sin(tr);
    quads.push(
      `M${f1(xl)},${f1(yb(tl))} L${f1(xr)},${f1(yb(tr))} L${f1(xr)},${f1(yb(tr) - H(i))} L${f1(xl)},${f1(yb(tl) - H(i))} Z`,
    );
    topPts.push(`${f1(xl)},${f1(yb(tl) - H(i))}`, `${f1(xr)},${f1(yb(tr) - H(i))}`);
    const x = cx + rx * Math.sin(t);
    const p = rx * Math.cos(t) * dth;
    const w = p * 0.58;
    const ht = th * 0.66;
    const r = w / 2;
    for (let k = 0; k < tiers[i]; k++) {
      const y = yb(t) - k * th;
      if (w > 3) {
        arches.push({
          d: `M${f1(x - r)},${f1(y - 2)} L${f1(x - r)},${f1(y - ht + r)} A${f1(r)},${f1(r)} 0 0 1 ${f1(x + r)},${f1(y - ht + r)} L${f1(x + r)},${f1(y - 2)} Z`,
          delay: -wave(t) * 3,
        });
      }
    }
    if (frac[i] > 0 && w > 3) {
      const y = yb(t) - tiers[i] * th;
      for (const sx of [-1, 1]) {
        const px = x + sx * (r + p * 0.19);
        piers.push(`M${f1(px)},${f1(y)} L${f1(px)},${f1(y - frac[i] * th)}`);
      }
    }
    if (attic[i]) {
      const y = yb(t) - 3 * th;
      const aw = p * 0.3;
      if (aw > 2) {
        arches.push({
          d: `M${f1(x - aw / 2)},${f1(y - th * 0.78)} h${f1(aw)} v${f1(th * 0.38)} h${f1(-aw)} Z`,
          delay: -wave(t) * 3 - 0.4,
        });
      }
    }
    if (i < n - 1) {
      const tm = t + dth / 2;
      const xm = cx + rx * Math.sin(tm);
      const nt = Math.min(tiers[i], tiers[i + 1]);
      for (let k = 0; k < nt; k++) {
        const y = yb(tm) - k * th;
        piers.push(`M${f1(xm)},${f1(y)} L${f1(xm)},${f1(y - th)}`);
      }
      if (attic[i] && attic[i + 1]) {
        const y = yb(tm) - 3 * th;
        piers.push(`M${f1(xm)},${f1(y)} L${f1(xm)},${f1(y - th * 0.9)}`);
      }
    }
    if (attic[i] && i % 3 === 0 && rnd(i) > 0.2) {
      torches.push({ x, y: yb(t) - 3 * th - th * 0.9 - 3, delay: -rnd(i) * 2 });
    }
  }

  const lines: string[] = [];
  for (let k = 0; k < 3; k++) {
    let seg: string[] = [];
    for (let i = 0; i < n; i++) {
      if (tiers[i] > k) {
        const t = ang(i);
        seg.push(`${f1(cx + rx * Math.sin(t - dth / 2))},${f1(yb(t - dth / 2) - (k + 1) * th)}`);
        seg.push(`${f1(cx + rx * Math.sin(t + dth / 2))},${f1(yb(t + dth / 2) - (k + 1) * th)}`);
      } else if (seg.length) {
        lines.push("M" + seg.join(" L"));
        seg = [];
      }
    }
    if (seg.length) lines.push("M" + seg.join(" L"));
  }
  const baseLine =
    "M" +
    Array.from({ length: n }, (_, i) => `${f1(cx + rx * Math.sin(ang(i)))},${f1(yb(ang(i)))}`).join(" L");
  lines.push(baseLine);

  const pulses: { d: string; delay: number }[] = [];
  for (let k = 0; k < 3; k++) {
    const pl: string[] = [];
    for (let i = 0; i < n; i++) {
      if (tiers[i] > k) pl.push(`${f1(cx + rx * Math.sin(ang(i)))},${f1(yb(ang(i)) - k * th)}`);
    }
    if (pl.length > 3) pulses.push({ d: "M" + pl.join(" L"), delay: -k });
  }
  const rim = "M" + topPts.join(" L");

  // anneau intérieur (derrière)
  const ir = 345;
  const iry = 30;
  const ib = 207;
  const ith = 38;
  const inn = 33;
  const idth = ((176 * Math.PI) / 180) / (inn - 1);
  const it = (i: number) => (-88 * Math.PI) / 180 + i * idth;
  const innerArches: { d: string; delay: number }[] = [];
  for (let i = 0; i < inn; i++) {
    const t = it(i);
    const x = cx + ir * Math.sin(t);
    const y0 = ib + iry * Math.cos(t);
    const w = ir * Math.cos(t) * idth * 0.56;
    const r = w / 2;
    if (w > 3) {
      for (let k = 0; k < 3; k++) {
        const y = y0 - k * ith;
        innerArches.push({
          d: `M${f1(x - r)},${f1(y - 2)} L${f1(x - r)},${f1(y - ith * 0.64 + r)} A${f1(r)},${f1(r)} 0 0 1 ${f1(x + r)},${f1(y - ith * 0.64 + r)} L${f1(x + r)},${f1(y - 2)} Z`,
          delay: -wave(t) * 3 - 0.8,
        });
      }
    }
  }
  const ipt = (i: number, k: number) =>
    `${f1(cx + ir * Math.sin(it(i)))},${f1(ib + iry * Math.cos(it(i)) - k * ith)}`;
  const innerQ =
    "M" +
    Array.from({ length: inn }, (_, i) => ipt(i, 0)).join(" L") +
    " L" +
    Array.from({ length: inn }, (_, j) => ipt(inn - 1 - j, 3)).join(" L") +
    " Z";
  const innerLines = [1, 2, 3].map(
    (k) => "M" + Array.from({ length: inn }, (_, i) => ipt(i, k)).join(" L"),
  );

  const rings = [
    { rx: 402, ry: 33, dy: 0, o: 0.3 },
    { rx: 366, ry: 28, dy: 6, o: 0.26 },
    { rx: 330, ry: 24, dy: 12, o: 0.22 },
    { rx: 294, ry: 19, dy: 18, o: 0.18 },
    { rx: 258, ry: 15, dy: 24, o: 0.14 },
  ];
  return {
    quads: quads.join(" "),
    arches,
    piers: piers.join(" "),
    torches,
    lines,
    pulses,
    rim,
    innerArches,
    innerQ,
    innerLines,
    rings,
  };
})();

const ARENA_BEAMS = [
  { x: 380, w: 3, d: 0 },
  { x: 430, w: 5, d: 0.6 },
  { x: 478, w: 7, d: 1.2 },
  { x: 517, w: 5, d: 1.8 },
  { x: 570, w: 4, d: 2.4 },
  { x: 615, w: 3, d: 0.9 },
];

const ARENA_PARTS = [
  [430, 70, 0],
  [470, 60, 0.7],
  [520, 66, 1.4],
  [560, 72, 2.1],
  [500, 54, 2.7],
  [455, 62, 1.1],
  [545, 58, 0.3],
  [410, 76, 1.9],
];

const AR_PATHS: Record<string, string> = {
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  edu: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
  soc: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  srv: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
  book: '<path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z"/><path d="M12 6v14"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  cone: '<path d="M9 3h6l4 17H5z"/><path d="M7.5 10h9M6.3 15h11.4"/><path d="M3 20h18"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  bug: '<path d="M12 8a4 4 0 0 1 4 4v3a4 4 0 0 1-8 0v-3a4 4 0 0 1 4-4z"/><path d="M9 5l1.5 2M15 5l-1.5 2M4 13h4M16 13h4M5 19l3-2M19 19l-3-2"/>',
  box: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 16c.6-1.8 2-2.6 3.5-2.6s2.9.8 3.5 2.6M15 10h3M15 14h3"/>',
  ai: '<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 15.5h5M3 12h2M19 12h2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
};
const AR_DOMAINS: { k: string; t: string; c: string; d: string; h?: string; cat?: number; soon?: boolean }[] = [
  { k: "shield", t: "Cybersécurité", c: "#7dd3fc", cat: 0, h: "Teste-toi : 10 questions gratuites", d: "Menaces, vulnérabilités, cryptographie, sécurité informatique" },
  { k: "cloud", t: "Cloud Computing", c: "#a5b4fc", cat: 1, h: "10 questions gratuites, réponses expliquées", d: "Azure, AWS, cloud hybride, Azure Arc" },
  { k: "db", t: "Data & Big Data", c: "#5ce7f4", cat: 2, h: "10 questions gratuites, vois ton niveau", d: "SQL, NoSQL, bases de données, protection des données" },
  { k: "edu", t: "Sensibilisation Cyber", c: "#fcd34d", cat: 3, h: "Idéal pour débuter : 10 questions", d: "Phishing, mots de passe, ingénierie sociale" },
  { k: "soc", t: "SOC / SIEM", c: "#86efac", cat: 4, h: "Exercices : 10 questions", d: "Analyse des logs, détection, réponse aux incidents" },
  { k: "srv", t: "Systèmes & Réseaux", c: "#f9a8d4", cat: 5, h: "Exercices : 10 questions", d: "Windows Server, Linux, TCP/IP, DNS, Active Directory" },
  { k: "cpu", t: "Matériels & Logiciels", c: "#fdba74", cat: 6, h: "Exercices : 10 questions", d: "Hardware, dépannage, maintenance, systèmes d'exploitation" },
  { k: "code", t: "Développement & Programmation", c: "#93c5fd", cat: 7, h: "Exercices : 10 questions", d: "Python, JavaScript, TypeScript, HTML, CSS, React" },
  { k: "bug", t: "Pentest & Ethical Hacking", c: "#fca5a5", cat: 8, h: "Exercices : 10 questions", d: "OWASP, reconnaissance, tests d'intrusion autorisés" },
  { k: "box", t: "Virtualisation & Conteneurs", c: "#7dd3fc", cat: 9, h: "Exercices : 10 questions", d: "VMware, Hyper-V, Proxmox, Docker, Kubernetes" },
  { k: "id", t: "Microsoft 365 & Identités", c: "#c4b5fd", cat: 10, h: "Exercices : 10 questions", d: "Entra ID, MFA, Intune, Defender, gestion des accès" },
  { k: "ai", t: "IA & Automatisation", c: "#5eead4", cat: 11, h: "Exercices : 10 questions", d: "Intelligence artificielle, PowerShell, Python, automatisation" },
];
const AR_GROUPS: { n: string; c: string; from: number }[] = [
  { n: "FONDAMENTAUX", c: "#2fd4ff", from: 0 },
  { n: "EXPERTISE TECHNIQUE", c: "#a78bfa", from: 4 },
  { n: "SPÉCIALISATIONS AVANCÉES", c: "#34d399", from: 8 },
];
const AR_STEPS: { k: string; t: string; d: string }[] = [
  { k: "grid", t: "Choisis ton domaine", d: "Cybersécurité, Cloud, Data ou Sensibilisation." },
  { k: "list", t: "Réponds aux questions", d: "Une seule bonne réponse à chaque fois, à ton rythme." },
  { k: "book", t: "Lis les explications", d: "Chaque réponse est expliquée pour progresser." },
  { k: "lock", t: "Passe au niveau supérieur", d: "Quiz Membres : niveaux Intermédiaire et Difficile." },
];
function ArIco({ k, c }: { k: string; c?: string }) {
  return (
    <svg className="ar-ico" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={c || "#2fd4ff"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: AR_PATHS[k] }} />
  );
}

export default function AcademyPage() {
  const prefs = usePrefs();
  const arDone = useRef(false);
  const [arSeen, setArSeen] = useState(false);
  const arRef = (el: HTMLElement | null) => {
    if (!el || arDone.current) return;
    arDone.current = true;
    if (typeof IntersectionObserver === "undefined") { setArSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setArSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
  };
  const heroRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const mq = window.matchMedia(
      "(prefers-reduced-motion: reduce), (pointer: coarse)",
    );
    if (mq.matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", Math.max(-1, Math.min(1, x)).toFixed(3));
        el.style.setProperty("--my", Math.max(-1, Math.min(1, y)).toFixed(3));
      });
    };
    const leave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const h = titleRef.current;
    if (!h) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = Array.from(h.children) as HTMLElement[];
    const TXT = "HCD SKILL ARENA";
    const SET = "01#<>/\\[]{}$%&*ABCDEF";
    const SH = "0 0 14px rgba(5,11,28,.95),0 0 4px rgba(5,11,28,.9),";
    const rnd = (a: number) => ((a * 9301 + 49297) % 233280) / 233280;
    let raf = 0;
    let timer = 0;
    let alive = true;

    const reset = () => {
      spans.forEach((e, i) => {
        e.textContent = TXT[i] === " " ? "\u00a0" : TXT[i];
        e.style.color = "";
        e.style.textShadow = "";
        e.style.opacity = "";
      });
    };

    const play = () => {
      if (!alive) return;
      spans.forEach((e) => {
        e.style.width = "";
      });
      const hr = h.getBoundingClientRect();
      const widths = spans.map((e) => e.getBoundingClientRect().width);
      const centers = spans.map((e) => {
        const r = e.getBoundingClientRect();
        return ((r.left + r.width / 2 - hr.left) / hr.width) * 1000;
      });
      spans.forEach((e, i) => {
        e.style.width = widths[i] + "px";
      });
      const t0 = performance.now();
      const frame = (k: number) => {
        spans.forEach((e, i) => {
          const c = TXT[i];
          if (c === " ") return;
          const res = 2 + i * 0.8;
          let txt = c;
          let col = "#fff";
          let sh = "";
          let op = 1;
          if (k < res) {
            txt = SET[Math.floor(rnd(k * 17 + i * 31) * SET.length)];
            col = "#4fd7ee";
            sh = SH + "0 0 8px rgba(34,211,238,.8)";
            op = 0.6 + 0.4 * rnd(k + i);
          } else {
            const d = k - res;
            const fl = d < 2 ? 1 - d / 2 : 0;
            const sx = ((k - 13) / 9) * 760 - 380 + 500;
            const inten = k >= 13 && k <= 22 ? Math.max(0, 1 - Math.abs(centers[i] - sx) / 110) : 0;
            const pulse = k >= 23 ? 0.5 + 0.5 * Math.sin(((k - 23) / 7) * Math.PI * 2) : 0.25;
            const g = Math.min(1, 0.28 + fl * 0.8 + inten * 0.9 + pulse * 0.25);
            col = inten > 0.1 ? "#fff" : fl > 0 ? "#c9f9ff" : "#fff";
            sh =
              SH +
              `0 0 ${8 + g * 16}px rgba(125,211,252,${0.35 + g * 0.6}),0 0 ${20 + g * 30}px rgba(34,211,238,${0.2 + g * 0.4}),0 2px 4px rgba(0,0,0,.6)`;
          }
          e.textContent = txt;
          e.style.color = col;
          e.style.textShadow = sh;
          e.style.opacity = String(op);
        });
      };
      const step = (now: number) => {
        if (!alive) return;
        const k = Math.floor((now - t0) / 100);
        if (k >= 30) {
          reset();
          timer = window.setTimeout(play, 7000);
          return;
        }
        frame(k);
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    timer = window.setTimeout(() => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(play);
      } else {
        play();
      }
    }, 500);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      reset();
      spans.forEach((e) => {
        e.style.width = "";
      });
    };
  }, []);

  const [categoryIndex, setCategoryIndex] = useState<number | null>(null);
  const [soon, setSoon] = useState<string | null>(null);
  const [arFlip, setArFlip] = useState(false);
  useEffect(() => {
    if (!arSeen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setArFlip((v) => !v), 4500);
    return () => window.clearInterval(id);
  }, [arSeen]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const category =
    categoryIndex === null ? null : categories[categoryIndex];

  const question = category?.questions[questionIndex];

  function startQuiz(index: number) {
    setCategoryIndex(index);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  }

  function selectAnswer(index: number) {
    if (!question || selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === question.answer) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (!category || selectedAnswer === null) return;

    if (questionIndex + 1 < category.questions.length) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  }

  const percentage = category
    ? Math.round((score / category.questions.length) * 100)
    : 0;

  return (
    <main className={"academy" + (prefs.theme === "light" ? " ac-light" : "")}>
      <FiberProgress />
      <div className="academy-container">
        <SiteTopBar prefs={prefs} />
        <header className="academy-header">
          <div className="arena-hero" ref={heroRef}>
            <div className="arena-scene">
              <svg
                className="arena-svg"
                width={1000}
                height={300}
                viewBox="0 0 1000 300"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient id="hcdWall" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="262">
                    <stop offset="0" stopColor="#0b2e5c" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#050b1c" stopOpacity="0.92" />
                  </linearGradient>
                  <linearGradient id="hcdBeam" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#7dd3fc" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id="hcdOpen">
                    <stop offset="0" stopColor="#bdf3ff" stopOpacity="0.9" />
                    <stop offset="0.4" stopColor="#22d3ee" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="hcdHalo">
                    <stop offset="0" stopColor="#050b1c" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#050b1c" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse className="ar-glow" cx="500" cy="58" rx="330" ry="56" fill="url(#hcdOpen)" />
                <g className="ar-par">
                  {ARENA_BEAMS.map((b, i) => (
                    <rect
                      key={i}
                      className="ar-bm"
                      x={b.x}
                      y={0}
                      width={b.w}
                      height={64}
                      fill="url(#hcdBeam)"
                      style={{ animationDelay: `${-b.d}s` }}
                    />
                  ))}
                </g>
                {ARENA.rings.map((r, i) => (
                  <ellipse
                    key={i}
                    cx="500"
                    cy={58 + r.dy}
                    rx={r.rx}
                    ry={r.ry}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth={1}
                    opacity={r.o}
                  />
                ))}
                <path d={ARENA.innerQ} fill="url(#hcdWall)" opacity={0.8} />
                {ARENA.innerLines.map((d, i) => (
                  <path key={i} className="ar-tl ar-in" d={d} />
                ))}
                {ARENA.innerArches.map((a, i) => (
                  <path
                    key={i}
                    className="ar-a ar-in"
                    d={a.d}
                    style={{ animationDelay: `${a.delay.toFixed(2)}s` }}
                  />
                ))}
                <path className="ar-qd" d={ARENA.quads} />
                {ARENA.lines.map((d, i) => (
                  <path key={i} className="ar-tl" d={d} />
                ))}
                {ARENA.pulses.map((p, i) => (
                  <path
                    key={i}
                    className="ar-tp"
                    d={p.d}
                    pathLength={100}
                    style={{ animationDelay: `${p.delay}s` }}
                  />
                ))}
                <path className="ar-tl ar-rim" d={ARENA.rim} />
                <path className="ar-pr" d={ARENA.piers} />
                {ARENA.arches.map((a, i) => (
                  <path
                    key={i}
                    className="ar-a"
                    d={a.d}
                    style={{ animationDelay: `${a.delay.toFixed(2)}s` }}
                  />
                ))}
                {ARENA.torches.map((t, i) => (
                  <circle
                    key={i}
                    className="ar-tf"
                    cx={t.x.toFixed(1)}
                    cy={t.y.toFixed(1)}
                    r={2.2}
                    style={{ animationDelay: `${t.delay.toFixed(2)}s` }}
                  />
                ))}
                <ellipse cx="500" cy="138" rx="300" ry="46" fill="url(#hcdHalo)" />
              </svg>
              <div className="ar-parts" aria-hidden="true">
                {ARENA_PARTS.map(([x, y, d], i) => (
                  <i key={i} style={{ left: x, top: y, animationDelay: `${-d}s` }} />
                ))}
              </div>
              <h1
                ref={titleRef}
                className={`arena-title ${orbitron.className}`}
                aria-label="HCD SKILL ARENA"
              >
                {"HCD SKILL ARENA".split("").map((c, i) => (
                  <span key={i} aria-hidden="true">
                    {c === " " ? "\u00a0" : c}
                  </span>
                ))}
              </h1>
              <p className="arena-hud">CYBERSECURITY · CLOUD · DATA · IA</p>
            </div>
          </div>

          <p className="arena-tag">
            Testez vos connaissances. <b>Relevez les défis.</b> Développez vos
            compétences.
          </p>

          <p>
            Découvrez nos quiz interactifs pour développer vos
            connaissances en cybersécurité, cloud, data et
            sensibilisation numérique.
          </p>

          <p className="academy-subtitle">
            Des questions simples, des explications accessibles
            et une progression à votre rythme.
          </p>
        </header>

        {category === null && soon !== null && (
          <section className="ar-cs" aria-live="polite">
            <div className="ar-band" />
            <p className="ar-csk">HCD SKILL ARENA · {soon.toUpperCase()}</p>
            <ArIco k="cone" c="#fb923c" />
            <h2>EN CONSTRUCTION</h2>
            <p>Ce quiz est en cours de préparation. Le site évolue : revenez bientôt, il arrive très vite.</p>
            <button type="button" className="ar-back" onClick={() => setSoon(null)}>
              ← Retour au Skill Arena
            </button>
            <div className="ar-band" />
          </section>
        )}

        {category === null && soon === null && (
          <section ref={arRef} className={"ar-info" + (arSeen ? " ar-in" : "")} aria-label="Domaines et fonctionnement">
            <h2 className="ar-h">LES DOMAINES</h2>
            <p className="ar-pitch">Choisis un domaine, réponds à 10 questions et mesure ton niveau. Chaque réponse est expliquée : tu progresses à chaque question.</p>
            {AR_GROUPS.map((g, gi) => (
              <div className="ar-g" key={g.n}>
                <div className="ar-gt" style={{ color: g.c }}>
                  <span style={{ background: g.c }} />
                  {g.n}
                  <i style={{ background: "linear-gradient(90deg," + g.c + "66,transparent)" }} />
                </div>
                <div className={"ar-gs" + (arFlip ? " ar-fl" : "")}>
                  {AR_DOMAINS.slice(g.from, g.from + 4).map((d, i) => (
                    <button
                      type="button"
                      className={"ar-d ar-c" + (d.soon ? " ar-soon" : "")}
                      style={{ ["--i" as string]: gi * 4 + i } as React.CSSProperties}
                      key={d.t}
                      onClick={() => {
                        if (d.soon || d.cat === undefined) setSoon(d.t);
                        else startQuiz(d.cat);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <span className="ar-turn">
                        <span className="ar-face ar-front">
                          {d.soon && (
                            <em>
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: AR_PATHS.cone }} />
                              EN CONSTRUCTION
                            </em>
                          )}
                          <ArIco k={d.k} c={d.c} />
                          <b>{d.t}</b>
                          {!d.soon && <u>Commencer →</u>}
                        </span>
                        <span className="ar-face ar-back" style={{ ["--cc" as string]: d.c } as React.CSSProperties}>
                          <small>CONTENU DES QUIZ</small>
                          <p>{d.d}</p>
                          {d.h && <span className="ar-hook">{d.h}</span>}
                          {d.soon ? <u className="ar-wip">En construction</u> : <u>Commencer →</u>}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="ar-g">
              <div className="ar-gt" style={{ color: "#fbbf24" }}>
                <span style={{ background: "#fbbf24" }} />
                ESPACE MEMBRES
                <i style={{ background: "linear-gradient(90deg,#fbbf2466,transparent)" }} />
              </div>
              <div className={"ar-gs" + (arFlip ? " ar-fl" : "")}>
                <a className="ar-d ar-c ar-mem" style={{ ["--i" as string]: 12 } as React.CSSProperties} href="/academy/membres">
                  <span className="ar-turn">
                    <span className="ar-face ar-front">
                      <ArIco k="lock" c="#fbbf24" />
                      <b>Quiz Membres</b>
                      <u>Accéder à l'espace membres →</u>
                    </span>
                    <span className="ar-face ar-back" style={{ ["--cc" as string]: "#fbbf24" } as React.CSSProperties}>
                      <small>CONTENU DES QUIZ</small>
                      <p>80 questions, niveaux Intermédiaire et Difficile dans les 4 domaines</p>
                      <span className="ar-hook">Prêt pour le niveau supérieur ?</span>
                      <u>Accéder →</u>
                    </span>
                  </span>
                </a>
              </div>
            </div>
            <h2 className="ar-h">COMMENT ÇA MARCHE</h2>
            <div className="ar-ss">
              {AR_STEPS.map((x, i) => (
                <div className="ar-s" style={{ ["--i" as string]: i } as React.CSSProperties} key={x.t}>
                  <ArIco k={x.k} />
                  <i>{i + 1}</i>
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {category && !finished && question && (
          <section className="quiz-panel">
            <div className="quiz-top">
              <span>
                {category.icon} {category.title}
              </span>

              <span>
                Question {questionIndex + 1} /{" "}
                {category.questions.length}
              </span>
            </div>

            <div className="quiz-progress">
              <div
                style={{
                  width: `${
                    ((questionIndex + 1) /
                      category.questions.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <h2>{question.question}</h2>

            <div className="quiz-options">
              {question.options.map((option, index) => {
                const answered = selectedAnswer !== null;
                const isCorrect = index === question.answer;
                const isSelected = index === selectedAnswer;

                let className = "quiz-option";

                if (answered && isCorrect) {
                  className += " correct";
                } else if (answered && isSelected) {
                  className += " incorrect";
                }

                return (
                  <button
                    key={index}
                    type="button"
                    className={className}
                    disabled={answered}
                    onClick={() => selectAnswer(index)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div className="quiz-feedback" aria-live="polite">
                <strong>
                  {selectedAnswer === question.answer
                    ? "✅ Bonne réponse !"
                    : "❌ Ce n'est pas la bonne réponse."}
                </strong>

                <p>{question.explanation}</p>

                <button type="button" onClick={nextQuestion}>
                  {questionIndex + 1 === category.questions.length
                    ? "Voir mon résultat"
                    : "Question suivante →"}
                </button>
              </div>
            )}

            <button
              type="button"
              className="academy-back"
              onClick={() => setCategoryIndex(null)}
            >
              ← Retour aux catégories
            </button>
          </section>
        )}

        {category && finished && (
          <section className="quiz-result" aria-live="polite">
            <div className="result-icon">
              {percentage >= 70 ? "🏆" : "📚"}
            </div>

            <h2>Quiz terminé !</h2>

            <p>
              Vous avez obtenu {score} bonnes réponses sur{" "}
              {category.questions.length}.
            </p>

            <div className="result-score">{percentage} %</div>

            <p>
              {percentage >= 80
                ? "Excellent travail ! Vous maîtrisez les bases."
                : percentage >= 50
                ? "Bravo ! Continuez à développer vos connaissances."
                : "Chaque erreur est une occasion d'apprendre. Continuez !"}
            </p>

            <p className="ar-next">
              Prochain défi : <b>{categories[(categoryIndex! + 1) % categories.length].title}</b>.
              Enchaînez les {categories.length} domaines pour mesurer votre niveau global.
            </p>

            {category.title === "SOC / SIEM" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Lire et interpréter les journaux Windows et Linux</li>
                  <li>🔒 Écrire des règles de détection et de corrélation</li>
                  <li>🔒 Trier les alertes : faux positifs et priorités</li>
                  <li>🔒 Mener une réponse à incident pas à pas</li>
                  <li>🔒 Atelier : enquête sur une attaque simulée</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet SOC / SIEM sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            {category.title === "Systèmes & Réseaux" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Administrer Windows Server et Active Directory</li>
                  <li>🔒 Linux en ligne de commande : bases de l'administration</li>
                  <li>🔒 TCP/IP et routage pas à pas</li>
                  <li>🔒 DNS, DHCP et services réseau en pratique</li>
                  <li>🔒 Atelier : monter un petit réseau d'entreprise</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet Systèmes & Réseaux sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            {category.title === "Matériels & Logiciels" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Assembler un PC pièce par pièce</li>
                  <li>🔒 Diagnostiquer une panne : méthode et outils</li>
                  <li>🔒 Installer et configurer Windows et Linux</li>
                  <li>🔒 Pilotes, BIOS / UEFI et mises à jour</li>
                  <li>🔒 Atelier : dépanner un PC en panne simulée</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet Matériels & Logiciels sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            {category.title === "Développement & Programmation" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Python : de zéro aux premiers scripts</li>
                  <li>🔒 HTML, CSS et JavaScript : créer une page complète</li>
                  <li>🔒 TypeScript et React : premiers composants</li>
                  <li>🔒 Git et GitHub : travailler en équipe</li>
                  <li>🔒 Atelier : créer et publier une petite application</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet Développement & Programmation sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            {category.title === "Pentest & Ethical Hacking" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Méthodologie d'un test d'intrusion, de A à Z</li>
                  <li>🔒 Reconnaissance et cartographie d'un périmètre autorisé</li>
                  <li>🔒 Les failles web du Top 10 OWASP en laboratoire</li>
                  <li>🔒 Rédiger un rapport de pentest exploitable</li>
                  <li>🔒 Atelier : pentest d'un laboratoire volontairement vulnérable</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet Pentest & Ethical Hacking sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            {category.title === "Virtualisation & Conteneurs" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Créer et gérer des machines virtuelles (Hyper-V, Proxmox)</li>
                  <li>🔒 Réseaux virtuels et stockage</li>
                  <li>🔒 Docker : images, conteneurs et volumes</li>
                  <li>🔒 Docker Compose : une application multi-services</li>
                  <li>🔒 Kubernetes : premiers déploiements</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet Virtualisation & Conteneurs sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            {category.title === "Microsoft 365 & Identités" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Administrer Microsoft 365 : utilisateurs, licences et groupes</li>
                  <li>🔒 Entra ID : MFA et accès conditionnel</li>
                  <li>🔒 Intune : gérer et sécuriser les appareils</li>
                  <li>🔒 Defender : détection et réponse aux menaces</li>
                  <li>🔒 Atelier : sécuriser un environnement Microsoft 365 de démonstration</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet Microsoft 365 & Identités sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            {category.title === "IA & Automatisation" && (
              <div className="ac-paid">
                <p className="ac-paid-sep">🔒 COURS COMPLET · PAYANT · BIENTÔT</p>
                <ul>
                  <li>🔒 Bien écrire ses prompts : méthode et bonnes pratiques</li>
                  <li>🔒 PowerShell : automatiser l'administration</li>
                  <li>🔒 Python : scripts d'automatisation pas à pas</li>
                  <li>🔒 Utiliser l'IA en sécurité : données, confidentialité et règles</li>
                  <li>🔒 Atelier : automatiser une tâche de bout en bout</li>
                </ul>
                <div className="ac-paid-box">
                  <b>{"Envie d'aller plus loin ?"}</b>
                  <p>{"Le cours complet IA & Automatisation sera bientôt disponible en version payante. Le quiz reste gratuit."}</p>
                </div>
              </div>
            )}

            <div className="result-actions">
              <button
                type="button"
                onClick={() => startQuiz((categoryIndex! + 1) % categories.length)}
              >
                Quiz suivant : {categories[(categoryIndex! + 1) % categories.length].title} →
              </button>

              <button
                type="button"
                onClick={() => startQuiz(categoryIndex!)}
              >
                🔄 Recommencer
              </button>

              <button
                type="button"
                onClick={() => setCategoryIndex(null)}
              >
                Choisir un autre quiz
              </button>
            </div>
          </section>
        )}

        <footer className="academy-footer">
          <p>
            Horizon Cyber Defense • HCD Academy
          </p>

          <p>
            Apprendre, comprendre et adopter les bons réflexes numériques.
          </p>

          <a href="/">← Retour à l'accueil HCD</a>
        </footer>
      </div>

      <style jsx>{`
        .ar-info {
          margin-top: 54px;
        }
        .ar-h {
          font-size: 20px;
          letter-spacing: 0.24em;
          text-align: center;
          margin: 0 0 22px;
          color: #fff;
          font-weight: 800;
        }
        .ar-ds {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 14px;
          margin-bottom: 40px;
        }
        .ar-d {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 20px 8px 16px;
          border: 1px solid rgba(80, 160, 255, 0.22);
          border-radius: 16px;
          background: rgba(14, 32, 66, 0.45);
          font-size: 13px;
          color: #e6f4ff;
          transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
        }
        .ar-d:hover {
          transform: translateY(-4px);
          border-color: #00d9ff;
          box-shadow: 0 8px 26px #00d9ff22;
        }
        button.ar-d {
          font: inherit;
          cursor: pointer;
        }
        .ar-d u {
          text-decoration: none;
          font-size: 11px;
          color: #2fd4ff;
        }
        .ar-soon {
          border: 1px dashed rgba(251, 146, 60, 0.55);
          background: repeating-linear-gradient(135deg, rgba(251, 146, 60, 0.07) 0 10px, rgba(14, 32, 66, 0.45) 10px 20px);
        }
        .ar-cs {
          max-width: 760px;
          margin: 10px auto 40px;
          text-align: center;
          border: 1px solid rgba(251, 146, 60, 0.4);
          border-radius: 18px;
          background: rgba(14, 32, 66, 0.5);
          overflow: hidden;
          padding-bottom: 28px;
        }
        .ar-cs .ar-ico {
          width: 54px;
          height: 54px;
        }
        .ar-band {
          height: 14px;
          background: repeating-linear-gradient(135deg, #fb923c 0 16px, #10203d 16px 32px);
        }
        .ar-cs .ar-band:last-child {
          margin: 28px 0 -28px;
        }
        .ar-csk {
          margin: 22px 0 12px;
          font-size: 11px;
          letter-spacing: 0.2em;
          color: #fb923c;
        }
        .ar-cs h2 {
          margin: 14px 0 8px;
          letter-spacing: 0.2em;
          color: #fff;
        }
        .ar-cs p:not(.ar-csk) {
          margin: 6px 40px;
          color: #9fb6cc;
          font-size: 14px;
        }
        .ar-back {
          margin-top: 20px;
          padding: 11px 22px;
          border: 1px solid #2fd4ff;
          border-radius: 9px;
          background: transparent;
          color: #2fd4ff;
          font-weight: 700;
          cursor: pointer;
        }
        .ar-back:hover {
          background: #2fd4ff22;
        }
        .ar-d em {
          position: absolute;
          top: 7px;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 3px;
          background: #0b1630;
          font-style: normal;
          font-size: 7.5px;
          letter-spacing: 0.1em;
          color: #fb923c;
          border: 1px solid #fb923c;
          border-radius: 6px;
          padding: 1px 5px;
        }
        .ar-ds .ar-soon .ar-ico {
          margin-top: 6px;
        }
        .ar-g {
          margin-bottom: 16px;
        }
        .ar-gt {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          margin-bottom: 10px;
        }
        .ar-gt span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .ar-gt i {
          flex: 1;
          height: 1px;
        }
        .ar-gs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }
        .ar-d.ar-c {
          display: block;
          height: 108px;
          padding: 0;
          border: 0;
          background: none;
          perspective: 900px;
          text-align: center;
        }
        .ar-d.ar-c:hover {
          box-shadow: none;
        }
        .ar-turn {
          position: relative;
          display: block;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.4, 0.2, 0.2, 1);
        }
        .ar-fl .ar-turn,
        .ar-d.ar-c:hover .ar-turn,
        .ar-d.ar-c:focus-visible .ar-turn {
          transform: rotateY(180deg);
        }
        .ar-face {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 10px;
          border: 1px solid rgba(80, 160, 255, 0.25);
          border-radius: 16px;
          background: rgba(14, 32, 66, 0.85);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          font-size: 13.5px;
          line-height: 1.2;
        }
        .ar-back {
          transform: rotateY(180deg);
          gap: 5px;
          border-color: var(--cc);
        }
        .ar-back small {
          font-size: 8.5px;
          letter-spacing: 0.18em;
          color: var(--cc);
        }
        .ar-back p {
          margin: 0;
          font-size: 12px;
          color: #cfe3f5;
          line-height: 1.35;
        }
        .ar-wip {
          color: #fb923c !important;
        }
        .ar-d.ar-soon .ar-face {
          border: 1px dashed rgba(251, 146, 60, 0.55);
          background: repeating-linear-gradient(135deg, rgba(251, 146, 60, 0.08) 0 10px, #0d1c3c 10px 20px);
        }
        .ar-d.ar-soon .ar-front {
          padding-top: 22px;
        }
        .ar-front .ar-ico {
          flex: none;
        }
        @media (max-width: 900px) {
          .ar-gs {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 560px) {
          .ar-d.ar-c {
            height: 150px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ar-turn {
            transition: none;
          }
        }
        .ar-pitch {
          margin: -6px 0 20px;
          color: #9fb6cc;
          font-size: 14px;
          line-height: 1.5;
        }
        .ar-hook {
          font-size: 11px;
          font-weight: 700;
          color: #fff;
        }
        .ar-d.ar-c.ar-mem {
          text-decoration: none;
          color: inherit;
        }
        .ar-mem .ar-face {
          border-color: rgba(251, 191, 36, 0.55);
        }
        .ar-mem u {
          color: #fbbf24;
        }
        .ar-next {
          color: #9fb6cc;
          font-size: 14px;
        }
        .ar-next b {
          color: #2fd4ff;
        }
        .ar-ss {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        .ar-s {
          position: relative;
          padding: 20px 20px 18px;
          border: 1px solid rgba(80, 160, 255, 0.22);
          border-radius: 16px;
          background: rgba(14, 32, 66, 0.45);
        }
        .ar-s i {
          position: absolute;
          right: 16px;
          top: 8px;
          font-style: normal;
          font-size: 34px;
          font-weight: 900;
          color: rgba(125, 211, 252, 0.12);
        }
        .ar-s h3 {
          margin: 14px 0 6px;
          font-size: 13px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #fff;
        }
        .ar-s p {
          margin: 0;
          font-size: 12px;
          line-height: 1.5;
          color: #9fb6cc;
        }
        .ar-info:not(.ar-in) .ar-d,
        .ar-info:not(.ar-in) .ar-s {
          opacity: 0;
        }
        .ar-in .ar-d {
          animation: arUp 0.5s calc(var(--i) * 0.08s) both;
        }
        .ar-in .ar-s {
          animation: arUp 0.55s calc(0.5s + var(--i) * 0.12s) both;
        }
        @keyframes arUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @media (max-width: 900px) {
          .ar-ds {
            grid-template-columns: repeat(3, 1fr);
          }
          .ar-ss {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 560px) {
          .ar-ds {
            grid-template-columns: repeat(2, 1fr);
          }
          .ar-ss {
            grid-template-columns: 1fr;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ar-in .ar-d,
          .ar-in .ar-s {
            animation: none;
            opacity: 1;
          }
        }

        .academy {
          min-height: 100vh;
          background: linear-gradient(135deg, #050b1c, #091a35);
          color: #ffffff;
          padding: 65px 20px;
          font-family: Arial, sans-serif;
        }

        .academy-container {
          max-width: 1150px;
          margin: auto;
        }

        .ac-bar{position:relative;z-index:5;display:flex;align-items:center;padding:12px 16px}.ac-brand{display:inline-flex;align-items:center;gap:10px;color:#fff;font-weight:800;letter-spacing:.02em;text-decoration:none;font-size:.95rem}.ac-bt{font-weight:inherit}.ac-brand span{color:#22d3ee}.ac-logo{width:56px;height:56px;border:0;background:transparent;pointer-events:none;flex-shrink:0;display:block}
        .academy-header {
          text-align: center;
          margin-bottom: 55px;
        }

        .arena-hero {
          --mx: 0;
          --my: 0;
          --k: 1;
          position: relative;
          max-width: 1000px;
          height: calc(300px * var(--k));
          margin: 0 auto 18px;
          overflow: hidden;
          -webkit-mask-image: radial-gradient(ellipse 58% 62% at 50% 50%, #000 60%, transparent 100%);
          mask-image: radial-gradient(ellipse 58% 62% at 50% 50%, #000 60%, transparent 100%);
        }

        .arena-scene {
          position: absolute;
          left: 50%;
          top: 0;
          width: 1000px;
          height: 300px;
          transform: translateX(-50%) scale(var(--k));
          transform-origin: top center;
        }

        .arena-svg {
          position: absolute;
          left: 0;
          top: 0;
          transform: translate(calc(var(--mx) * 6px), calc(var(--my) * 4px));
          transition: transform 0.25s ease-out;
        }

        .ar-par {
          transform: translate(calc(var(--mx) * -10px), calc(var(--my) * -6px));
          transition: transform 0.25s ease-out;
        }

        .ar-glow {
          animation: arGl 3s ease-in-out infinite;
        }

        .ar-bm {
          opacity: 0.5;
          animation: arBr 3s ease-in-out infinite;
        }

        .ar-a {
          fill: rgba(34, 211, 238, 0.1);
          stroke: #5ee7ff;
          stroke-width: 0.9;
          opacity: 0.5;
          animation: arLit 3s ease-in-out infinite;
        }

        .ar-tl {
          fill: none;
          stroke: #38bdf8;
          stroke-width: 1.2;
          opacity: 0.8;
        }

        .ar-rim {
          stroke: #bdf3ff;
          stroke-width: 1.5;
          opacity: 0.95;
        }

        .ar-tp {
          fill: none;
          stroke: #fff;
          stroke-width: 2.4;
          stroke-linecap: round;
          stroke-dasharray: 3 97;
          filter: drop-shadow(0 0 5px #7dd3fc);
          animation: arRun 3s linear infinite;
        }

        .ar-parts {
          position: absolute;
          inset: 0;
          transform: translate(calc(var(--mx) * -14px), calc(var(--my) * -9px));
          transition: transform 0.25s ease-out;
          pointer-events: none;
        }

        .ar-parts i {
          position: absolute;
          width: 2px;
          height: 2px;
          border-radius: 50%;
          background: #bdf3ff;
          box-shadow: 0 0 6px #22d3ee;
          opacity: 0;
          animation: arRise 3s linear infinite;
        }

        .academy-header .arena-title {
          position: absolute;
          left: 0;
          right: 0;
          top: 106px;
          margin: 0;
          text-align: center;
          font-size: 46px;
          font-weight: 800;
          line-height: 60px;
          letter-spacing: 7px;
          white-space: nowrap;
          color: #fff;
          text-shadow: 0 0 14px rgba(5, 11, 28, 0.95), 0 0 4px rgba(5, 11, 28, 0.9),
            0 0 22px rgba(125, 211, 252, 0.7), 0 2px 4px rgba(0, 0, 0, 0.6);
          animation: arTitleGlow 3s ease-in-out infinite;
        }

        .academy-header .arena-title span {
          display: inline-block;
          text-align: center;
        }

        .academy-header p.arena-hud {
          position: absolute;
          left: 0;
          right: 0;
          top: 170px;
          max-width: none;
          margin: 0;
          text-align: center;
          font-size: 17px;
          font-weight: 900;
          line-height: 1.5;
          letter-spacing: 5px;
          color: transparent;
          background-image: linear-gradient(90deg, #3d8bff 0, #7cc4ff 25%, #ffffff 50%, #7cc4ff 75%, #3d8bff 100%);
          background-size: 640px 100%;
          background-repeat: repeat-x;
          -webkit-background-clip: text;
          background-clip: text;
          filter: drop-shadow(0 0 3px rgba(5, 11, 28, 1)) drop-shadow(0 0 6px rgba(5, 11, 28, 0.95))
            drop-shadow(0 0 10px rgba(80, 160, 255, 0.7));
          animation: arSub 3s linear infinite;
        }

        @keyframes arSub {
          from {
            background-position: 0 0;
          }
          to {
            background-position: 640px 0;
          }
        }

        .ar-qd {
          fill: url(#hcdWall);
          stroke: #0a1c3a;
          stroke-width: 0.5;
        }

        .ar-pr {
          fill: none;
          stroke: #7dd3fc;
          stroke-width: 1.1;
          opacity: 0.55;
        }

        .ar-a.ar-in {
          stroke: #38bdf8;
        }

        .ar-tl.ar-in {
          opacity: 0.4;
        }

        .ar-tf {
          fill: #ffd58a;
          filter: drop-shadow(0 0 5px #ffb44a);
          animation: arTorch 1.5s ease-in-out infinite;
        }

        @keyframes arTorch {
          0%,
          100% {
            opacity: 0.55;
          }
          50% {
            opacity: 1;
          }
        }

        .academy-header p.arena-tag {
          max-width: 760px;
          margin: 4px auto 22px;
          color: #c9d6de;
          font-size: clamp(15px, 2.4vw, 18px);
          letter-spacing: 0.5px;
        }

        .arena-tag b {
          background: linear-gradient(90deg, #ff5d7d, #5eead4);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-weight: 700;
        }

        @media (max-width: 1040px) {
          .arena-hero {
            --k: 0.85;
          }
        }

        @media (max-width: 860px) {
          .arena-hero {
            --k: 0.7;
          }
        }

        @media (max-width: 660px) {
          .arena-hero {
            --k: 0.52;
          }
        }

        @media (max-width: 480px) {
          .arena-hero {
            --k: 0.38;
          }
        }

        @keyframes arLit {
          0%,
          100% {
            opacity: 0.42;
            fill: rgba(34, 211, 238, 0.06);
          }
          12% {
            opacity: 1;
            fill: rgba(125, 240, 255, 0.38);
          }
          30% {
            opacity: 0.5;
          }
        }

        @keyframes arRun {
          from {
            stroke-dashoffset: 3;
          }
          to {
            stroke-dashoffset: -100;
          }
        }

        @keyframes arBr {
          0%,
          100% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.75;
          }
        }

        @keyframes arGl {
          0%,
          100% {
            opacity: 0.55;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes arRise {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          20% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(-44px);
            opacity: 0;
          }
        }

        @keyframes arTitleGlow {
          0%,
          100% {
            text-shadow: 0 0 14px rgba(5, 11, 28, 0.95), 0 0 4px rgba(5, 11, 28, 0.9),
              0 0 16px rgba(125, 211, 252, 0.5), 0 2px 4px rgba(0, 0, 0, 0.6);
          }
          50% {
            text-shadow: 0 0 14px rgba(5, 11, 28, 0.95), 0 0 4px rgba(5, 11, 28, 0.9),
              0 0 28px rgba(125, 211, 252, 0.95), 0 2px 4px rgba(0, 0, 0, 0.6);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ar-tp {
            display: none;
          }
          .ar-a,
          .ar-bm,
          .ar-glow,
          .ar-tf,
          .ar-parts i,
          .academy-header .arena-title,
          .academy-header p.arena-hud {
            animation: none;
          }
          .academy-header p.arena-hud {
            background: none;
            color: #bfe3ff !important;
          }
          .ar-parts i {
            opacity: 0.5;
          }
          .arena-svg,
          .ar-par,
          .ar-parts {
            transition: none;
            transform: none;
          }
        }

        .academy-header h1 {
          font-size: clamp(30px, 5vw, 48px);
          margin-bottom: 20px;
        }

        .academy-header p {
          max-width: 760px;
          margin: 12px auto;
          color: #b8c9e6;
          line-height: 1.8;
        }

        .academy-subtitle {
          color: #7ddfff !important;
        }

        .academy-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 22px;
        }

        .academy-card {
          background: #0b1b37;
          border: 1px solid #214574;
          border-radius: 18px;
          padding: 28px;
          transition: 0.3s;
          display: flex;
          flex-direction: column;
        }

        .academy-card:hover {
          transform: translateY(-6px);
          border-color: #00d9ff;
          box-shadow: 0 10px 35px #00d9ff15;
        }

        .academy-icon {
          font-size: 36px;
          margin-bottom: 20px;
        }

        .academy-card h2 {
          font-size: 22px;
          margin-bottom: 14px;
        }

        .academy-card p {
          color: #b8c9e6;
          line-height: 1.7;
          flex: 1;
        }

        .academy-locked {
          border-style: dashed;
          border-color: #f5b942;
        }

        .academy-lock-btn {
          display: block;
          text-align: center;
          text-decoration: none;
          background: linear-gradient(135deg, #f5b942, #e48a12);
          padding: 13px 18px;
          border-radius: 10px;
          color: #1b1204;
          font-weight: bold;
          transition: 0.2s;
        }

        .academy-lock-btn:hover {
          filter: brightness(1.12);
        }

        .academy-card-info {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin: 25px 0;
          color: #70dfff;
          font-size: 13px;
        }

        button {
          cursor: pointer;
          font: inherit;
        }

        .academy-card button,
        .quiz-feedback button,
        .result-actions button {
          background: linear-gradient(135deg, #00cfff, #0077ff);
          border: none;
          padding: 13px 18px;
          border-radius: 10px;
          color: #ffffff;
          font-weight: bold;
          transition: 0.2s;
        }

        .academy-card button:hover,
        .quiz-feedback button:hover,
        .result-actions button:hover {
          filter: brightness(1.15);
        }

        .quiz-panel,
        .quiz-result {
          max-width: 800px;
          margin: auto;
          background: #0b1b37;
          border: 1px solid #214574;
          border-radius: 20px;
          padding: 35px;
        }

        .quiz-top {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          color: #7ddfff;
          margin-bottom: 20px;
        }

        .quiz-progress {
          height: 8px;
          background: #193456;
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 35px;
        }

        .quiz-progress div {
          height: 100%;
          background: #00d9ff;
          transition: width 0.3s;
        }

        .quiz-panel h2 {
          font-size: 25px;
          line-height: 1.5;
          margin-bottom: 30px;
        }

        .quiz-options {
          display: grid;
          gap: 14px;
        }

        .quiz-option {
          width: 100%;
          padding: 17px;
          text-align: left;
          border-radius: 12px;
          border: 1px solid #31517b;
          background: #102747;
          color: white;
          transition: 0.2s;
        }

        .quiz-option:not(:disabled):hover {
          border-color: #00d9ff;
          background: #15375e;
        }

        .quiz-option:disabled {
          cursor: default;
          opacity: 1;
        }

        .quiz-option.correct {
          border-color: #20d58b;
          background: #0c4638;
        }

        .quiz-option.incorrect {
          border-color: #ff6579;
          background: #4c2034;
        }

        .quiz-feedback {
          margin-top: 25px;
          padding: 20px;
          border-radius: 12px;
          background: #102b4b;
        }

        .quiz-feedback p {
          line-height: 1.7;
          color: #c7d8ec;
          margin: 12px 0 20px;
        }

        .academy-back {
          margin-top: 25px;
          background: transparent;
          border: none;
          color: #7ddfff;
        }

        .quiz-result {
          text-align: center;
        }

        .result-icon {
          font-size: 60px;
          margin-bottom: 20px;
        }

        .result-score {
          font-size: 64px;
          color: #00d9ff;
          font-weight: bold;
          margin: 30px 0;
        }

        .quiz-result p {
          color: #c7d8ec;
          line-height: 1.7;
        }

        .result-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 15px;
          margin-top: 30px;
        }

        .academy-footer {
          text-align: center;
          margin-top: 70px;
          color: #8da8c9;
          font-size: 14px;
          line-height: 1.8;
        }

        .academy-footer a {
          display: inline-block;
          margin-top: 15px;
          color: #00d9ff;
          text-decoration: none;
        }

        button:focus-visible,
        a:focus-visible {
          outline: 3px solid #ffffff;
          outline-offset: 3px;
        }

        @media (max-width: 600px) {
          .academy {
            padding: 40px 15px;
          }

          .quiz-panel,
          .quiz-result {
            padding: 22px;
          }

          .quiz-panel h2 {
            font-size: 21px;
          }
        }

        .ac-paid { margin: 18px 0 6px; text-align: left; }
        .ac-paid-sep { text-align: center; font-weight: 800; letter-spacing: .08em; font-size: 12px; color: #fbbf24; margin: 0 0 10px; }
        .ac-paid ul { list-style: none; margin: 0 0 12px; padding: 0; display: grid; gap: 6px; }
        .ac-paid li { padding: 8px 12px; border: 1px dashed rgba(251, 191, 36, .45); border-radius: 999px; font-size: 14px; opacity: .85; }
        .ac-paid-box { border: 1px solid rgba(47, 212, 255, .4); border-radius: 14px; padding: 12px 16px; background: rgba(14, 32, 66, .5); }
        .ac-paid-box p { margin: 4px 0 0; font-size: 14px; }
        .academy.ac-light .ac-paid-sep { color: #b45309; }
        .academy.ac-light .ac-paid li { border-color: rgba(180, 83, 9, .45); background: #fffbeb; }
        .academy.ac-light .ac-paid-box { background: #ffffff; border-color: #b9d1ea; }

                .academy.ac-light {
          background: linear-gradient(135deg, #eaf5ff, #f7fbff);
          color: #10243f;
        }

        .academy.ac-light .academy-card,
        .academy.ac-light .quiz-panel,
        .academy.ac-light .quiz-result {
          background: #ffffff;
          border-color: #b9d1ea;
        }

        .academy.ac-light .arena-hero {
          background: #071326;
          border-radius: 18px;
          -webkit-mask-image: none;
          mask-image: none;
        }

        .academy.ac-light .academy-header p.arena-tag {
          color: #1f5f86;
        }

        .academy.ac-light .academy-header p.arena-hud {
          color: transparent !important;
        }

        .academy.ac-light .arena-tag b {
          color: #006f9c;
        }

        .academy.ac-light .academy-header p:not(.arena-tag),
        .academy.ac-light .academy-card p,
        .academy.ac-light .quiz-result p {
          color: #3f5672;
        }

        .academy.ac-light .academy-card-info,
        .academy.ac-light .quiz-top,
        .academy.ac-light .academy-back {
          color: #006f9c;
        }

        .academy.ac-light .quiz-option {
          background: #edf5ff;
          border-color: #b9d1ea;
          color: #10243f;
        }

        .academy.ac-light .quiz-option:not(:disabled):hover {
          background: #dceeff;
        }

        .academy.ac-light .quiz-option.correct {
          background: #d5f5e6;
        }

        .academy.ac-light .quiz-option.incorrect {
          background: #ffe1e5;
        }

        .academy.ac-light .quiz-feedback {
          background: #edf5ff;
        }

        .academy.ac-light .quiz-feedback p {
          color: #3f5672;
        }

        .academy.ac-light .academy-footer {
          color: #526985;
        }
      `}</style>
    </main>
  );
}