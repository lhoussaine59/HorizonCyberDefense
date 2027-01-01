"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../../_site/chrome";

// Python execute dans le navigateur grace a Pyodide (charge seulement au clic).
const PYO_BASE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";

// 90 mots (30 par niveau) : mot, indice, definition.
const DATA = `MOTS = {
    1: [
        ("VIRUS", "Un programme malveillant qui se copie d'ordinateur en ordinateur.", "Un virus est un programme malveillant qui se propage en se copiant dans d'autres fichiers et peut abîmer ton ordinateur."),
        ("MAIL", "Le message qu'on envoie sur Internet avec une adresse en @.", "Un mail (ou e-mail) est un message électronique envoyé par Internet ; attention aux pièces jointes et aux liens suspects."),
        ("CLE", "Elle ouvre une porte ; en cryptographie, elle ouvre un message secret.", "Une clé, en informatique, est une suite de caractères qui sert à chiffrer ou déchiffrer un message."),
        ("ROBOT", "Une machine programmée pour faire des tâches seule.", "Un robot est une machine pilotée par un programme ; sur Internet, un robot (bot) peut aussi faire des actions automatiques."),
        ("CODE", "Les lignes qu'écrit un programmeur.", "Le code est le texte écrit dans un langage de programmation (comme Python) pour dire à l'ordinateur quoi faire."),
        ("WIFI", "Internet sans fil à la maison.", "Le Wi-Fi est une technologie qui connecte tes appareils à Internet sans câble ; un Wi-Fi public n'est pas toujours sûr."),
        ("SPAM", "Des messages publicitaires non désirés qui remplissent la boîte mail.", "Un spam est un message envoyé en masse qu'on n'a pas demandé ; il peut cacher une arnaque."),
        ("COMPTE", "Tu y accèdes avec un identifiant et un mot de passe.", "Un compte est ton espace personnel sur un service (jeu, mail, réseau social), protégé par un mot de passe."),
        ("LIEN", "Un texte sur lequel on clique pour ouvrir une autre page.", "Un lien (ou URL) mène vers une page web ; un lien inconnu peut être un piège, vérifie avant de cliquer."),
        ("ECRAN", "On regarde dedans pour voir l'image de l'ordinateur.", "L'écran affiche les images de ton ordinateur, de ton téléphone ou de ta tablette."),
        ("SOURIS", "On la déplace avec la main pour bouger la flèche.", "La souris est un périphérique qui déplace le pointeur à l'écran ; c'est aussi un petit animal !"),
        ("BUG", "Une erreur dans un programme.", "Un bug est une erreur dans un programme qui le fait mal fonctionner ; certains bugs sont des failles de sécurité."),
        ("APPLI", "Un petit programme sur ton téléphone.", "Une appli est un programme installé sur un téléphone ou une tablette ; ne télécharge que sur les boutiques officielles."),
        ("CLOUD", "Tes photos y sont stockées sur des serveurs, pas sur ton téléphone.", "Le cloud désigne des serveurs sur Internet où l'on stocke des fichiers pour y accéder de partout."),
        ("SECRET", "Ton mot de passe doit le rester.", "Un secret est une information que tu ne partages avec personne, comme ton mot de passe."),
        ("RESEAU", "Des ordinateurs reliés entre eux.", "Un réseau relie des appareils pour qu'ils échangent des données ; Internet est le plus grand réseau du monde."),
        ("ALERTE", "Un signal qui prévient d'un danger.", "Une alerte est un message qui prévient d'un problème ou d'un danger, par exemple une tentative de piratage."),
        ("PIRATE", "Il entre dans les ordinateurs sans permission.", "Un pirate informatique entre dans un système sans autorisation pour voler ou abîmer des données."),
        ("SERVEUR", "Un ordinateur puissant qui répond aux demandes des autres.", "Un serveur est un ordinateur qui fournit des pages, des jeux ou des fichiers à d'autres ordinateurs."),
        ("PSEUDO", "Un faux nom qu'on choisit pour jouer en ligne.", "Un pseudo est un nom d'utilisateur qui protège ton vrai nom ; n'y mets jamais ton adresse ou ton école."),
        ("PROFIL", "Ta page avec ta photo sur un réseau social.", "Un profil regroupe les informations d'une personne sur un site ; règle-le en privé."),
        ("FICHIER", "Un document ou une photo enregistré dans l'ordinateur.", "Un fichier contient des données (texte, image, musique) enregistrées sous un nom."),
        ("DOSSIER", "Il range les fichiers comme un classeur.", "Un dossier sert à ranger des fichiers et d'autres dossiers pour les retrouver facilement."),
        ("ARNAQUE", "Un piège pour voler ton argent ou tes données.", "Une arnaque est une ruse pour tromper quelqu'un ; si une offre est trop belle, méfie-toi."),
        ("MODEM", "La boîte qui te connecte à Internet à la maison.", "Un modem (la box) transforme le signal de ton fournisseur pour connecter tes appareils à Internet."),
        ("TCHAT", "Discuter en direct par écrit avec quelqu'un.", "Un tchat est une discussion écrite en direct ; ne donne pas d'informations personnelles à des inconnus."),
        ("PHOTO", "Une image prise avec un appareil.", "Une photo peut contenir des informations cachées comme le lieu ; réfléchis avant de la publier."),
        ("CLAVIER", "On tape dessus avec les doigts.", "Le clavier est le périphérique avec des touches pour écrire sur l'ordinateur."),
        ("DONNEES", "Les informations enregistrées sur toi ou dans un programme.", "Les données sont des informations (nom, photos, scores) stockées par un ordinateur ; elles ont de la valeur, protège-les."),
        ("TROJAN", "Un programme qui se cache dans un faux cadeau, comme le cheval de la légende.", "Un cheval de Troie (trojan) est un programme qui fait semblant d'être utile mais cache un danger."),
    ],
    2: [
        ("PASSWORD", "Le mot anglais pour ce qui protège ton compte.", "Password veut dire mot de passe : un secret qui protège ton compte ; long, unique et difficile à deviner."),
        ("PIRATAGE", "Quand quelqu'un entre dans un compte sans permission.", "Le piratage est l'accès illégal à un ordinateur ou à un compte pour voler ou détruire des données."),
        ("PAREFEU", "Un mur virtuel qui bloque les connexions dangereuses.", "Un pare-feu filtre ce qui entre et sort d'un réseau pour bloquer les connexions dangereuses."),
        ("ANTIVIRUS", "Un logiciel qui chasse les programmes malveillants.", "Un antivirus détecte et supprime les logiciels malveillants ; pense à le garder à jour."),
        ("NAVIGATEUR", "Chrome, Firefox ou Safari en sont.", "Un navigateur est le logiciel qui permet de visiter des sites web."),
        ("SAUVEGARDE", "Une copie de tes fichiers pour ne pas les perdre.", "Une sauvegarde est une copie de tes données gardée ailleurs, utile après une panne ou une attaque."),
        ("PHISHING", "Un faux message qui imite une vraie entreprise pour te piéger.", "Le phishing (hameçonnage) est une arnaque où un faux message te pousse à donner tes mots de passe ou ton argent."),
        ("LOGICIEL", "Un programme qu'on installe sur l'ordinateur.", "Un logiciel est un ensemble de programmes qui permettent d'effectuer des tâches sur un ordinateur."),
        ("TELECHARGER", "Copier un fichier depuis Internet vers ton appareil.", "Télécharger, c'est récupérer un fichier depuis Internet ; ne le fais que sur des sites de confiance."),
        ("INTERNET", "Le réseau mondial qui relie presque tous les ordinateurs.", "Internet est le réseau mondial qui relie des milliards d'appareils et permet de visiter des sites ou d'échanger des messages."),
        ("MALWARE", "Le mot anglais pour tous les logiciels malveillants.", "Un malware est un logiciel créé pour nuire : virus, ransomware, espion…"),
        ("RANSOMWARE", "Il bloque tes fichiers et réclame de l'argent.", "Un ransomware (rançongiciel) chiffre les fichiers d'une victime et demande une rançon pour les rendre."),
        ("SPYWARE", "Un logiciel qui regarde ce que tu fais sans te le dire.", "Un spyware (logiciel espion) observe discrètement ce que tu fais et transmet tes informations."),
        ("BOTNET", "Un grand nombre d'ordinateurs infectés contrôlés à distance.", "Un botnet est un réseau d'ordinateurs infectés, commandés par un pirate pour attaquer ou envoyer des spams."),
        ("HACKER", "Quelqu'un de très fort en informatique, gentil ou méchant.", "Un hacker est un expert qui comprend les systèmes en profondeur ; les gentils aident à les protéger."),
        ("PROTOCOLE", "Les règles que suivent deux ordinateurs pour se parler.", "Un protocole est un ensemble de règles de communication, comme HTTPS pour les sites web sécurisés."),
        ("CAPTCHA", "Un test avec des images pour prouver que tu n'es pas un robot.", "Un CAPTCHA est un petit test qui permet de distinguer un humain d'un programme automatique."),
        ("COOKIE", "Un petit fichier laissé par un site sur ton navigateur.", "Un cookie est un petit fichier enregistré par un site web pour te reconnaître ou te suivre."),
        ("ALGORITHME", "Une suite d'étapes pour résoudre un problème.", "Un algorithme est une suite d'instructions précises pour résoudre un problème ; c'est la base de tout programme."),
        ("IDENTITE", "Ce qui dit qui tu es, en ligne comme dans la vraie vie.", "L'identité numérique regroupe tout ce qui te représente sur Internet : pseudo, photos, publications."),
        ("CONFIDENTIEL", "Une information qui ne doit pas être partagée.", "Confidentiel se dit d'une information réservée à quelques personnes, qui ne doit pas être révélée."),
        ("MESSAGERIE", "Le service pour envoyer et recevoir des messages.", "Une messagerie permet d'échanger des messages écrits, des photos ou des appels."),
        ("PLATEFORME", "Un site où l'on joue, regarde ou publie.", "Une plateforme est un service en ligne (vidéo, jeu, réseau social) qui rassemble des utilisateurs et des contenus."),
        ("SMARTPHONE", "Un téléphone qui fait aussi ordinateur de poche.", "Un smartphone est un téléphone capable d'installer des applis et d'aller sur Internet ; protège-le avec un code."),
        ("PSEUDONYME", "Un nom inventé pour cacher ton vrai nom.", "Un pseudonyme est un nom inventé qu'on utilise à la place de son vrai nom."),
        ("PROGRAMME", "Une suite d'instructions que l'ordinateur exécute.", "Un programme est une suite d'instructions écrites dans un langage de programmation et exécutées par l'ordinateur."),
        ("VARIABLE", "Une boîte avec un nom qui garde une valeur dans un programme.", "Une variable est une zone de mémoire nommée qui stocke une valeur, comme un score."),
        ("ORDINATEUR", "La machine qui calcule, avec écran et clavier.", "Un ordinateur est une machine qui traite des informations en suivant des programmes."),
        ("TABLETTE", "Un écran tactile plus grand qu'un téléphone.", "Une tablette est un ordinateur portable à écran tactile, sans clavier obligatoire."),
        ("CONNEXION", "Le lien entre ton appareil et Internet ou un compte.", "Une connexion est le lien établi entre deux appareils ou avec un compte ; déconnecte-toi sur un ordinateur partagé."),
    ],
    3: [
        ("CHIFFREMENT", "Transformer un message pour que seuls ceux qui ont la clé le lisent.", "Le chiffrement transforme un message en code illisible, que seule la bonne clé permet de remettre en clair."),
        ("HAMECONNAGE", "Le nom français d'une arnaque où l'on te fait « mordre ».", "L'hameçonnage est une arnaque par faux message qui cherche à te faire donner des informations personnelles."),
        ("AUTHENTIFICATION", "Prouver qui tu es avant d'entrer dans un compte.", "L'authentification vérifie ton identité, par mot de passe, code reçu ou empreinte ; la double authentification est plus sûre."),
        ("VULNERABILITE", "Un point faible qu'un pirate peut exploiter.", "Une vulnérabilité est une faille dans un logiciel ou un système qui permet une attaque."),
        ("CYBERSECURITE", "Protéger les ordinateurs et les données contre les attaques.", "La cybersécurité regroupe les moyens de protéger les systèmes informatiques, les réseaux et les données."),
        ("CYBERATTAQUE", "Une agression menée par Internet contre un système.", "Une cyberattaque est une action malveillante visant à voler, bloquer ou détruire des données ou des services."),
        ("CYBERHARCELEMENT", "Des messages méchants et répétés envoyés en ligne.", "Le cyberharcèlement est le fait d'attaquer quelqu'un en ligne de façon répétée ; en parler à un adulte est le bon réflexe."),
        ("USURPATION", "Prendre le nom ou le compte de quelqu'un sans permission.", "L'usurpation d'identité consiste à se faire passer pour une autre personne, en ligne par exemple."),
        ("ANONYMAT", "Ne pas être reconnaissable.", "L'anonymat est le fait de ne pas révéler son identité ; il est utile mais ne protège pas de tout."),
        ("CRYPTOGRAPHIE", "La science des messages secrets.", "La cryptographie est l'art de protéger des messages en les codant ; le code de César en est un exemple simple."),
        ("CERTIFICAT", "Un document numérique qui prouve qu'un site est bien le vrai.", "Un certificat numérique prouve l'identité d'un site et permet une connexion sécurisée (le petit cadenas)."),
        ("KEYLOGGER", "Un espion caché qui note chaque touche tapée.", "Un keylogger enregistre tout ce qu'on tape au clavier, y compris les mots de passe."),
        ("SANDBOX", "Un bac à sable pour tester sans risque.", "Une sandbox est un espace isolé où l'on peut lancer un programme douteux sans danger pour le reste de l'ordinateur."),
        ("FORENSIQUE", "L'enquête après une attaque pour trouver des preuves.", "L'investigation forensique analyse un système piraté pour comprendre ce qui s'est passé et retrouver des preuves."),
        ("HONEYPOT", "Un faux système appât pour attirer les pirates.", "Un honeypot (pot de miel) est un leurre qui attire les attaquants pour étudier leurs méthodes."),
        ("PENTEST", "Une fausse attaque autorisée pour trouver les failles.", "Un pentest (test d'intrusion) est une attaque simulée, avec autorisation, pour découvrir des failles avant les vrais pirates."),
        ("RANCONGICIEL", "Le nom français du logiciel qui prend tes fichiers en otage.", "Un rançongiciel chiffre les fichiers d'une victime et réclame de l'argent pour les débloquer."),
        ("HACHAGE", "Transformer une donnée en une empreinte impossible à inverser.", "Le hachage transforme des données en une empreinte unique ; les sites s'en servent pour garder les mots de passe."),
        ("GEOLOCALISATION", "Savoir où se trouve un appareil sur la carte.", "La géolocalisation détermine la position d'un appareil ; désactive-la pour les applis qui n'en ont pas besoin."),
        ("VIRTUALISATION", "Faire tourner un faux ordinateur dans un vrai.", "La virtualisation permet de faire fonctionner plusieurs ordinateurs virtuels sur une même machine physique."),
        ("DEEPFAKE", "Une fausse vidéo très réaliste créée par une IA.", "Un deepfake est une image, une vidéo ou un son truqué par intelligence artificielle, qui paraît vrai."),
        ("CONTREFACON", "Une fausse copie d'un produit ou d'un logiciel.", "La contrefaçon est la copie illégale d'un produit ou d'un logiciel ; les faux logiciels cachent souvent des virus."),
        ("PSEUDONYMISATION", "Remplacer ton nom par un code dans les données.", "La pseudonymisation remplace les informations qui identifient une personne par un code pour mieux protéger sa vie privée."),
        ("TELEMETRIE", "Des données envoyées automatiquement par un appareil.", "La télémétrie est l'envoi automatique d'informations sur le fonctionnement d'un appareil ou d'un logiciel à son créateur."),
        ("EXFILTRATION", "Voler des données en cachette et les faire sortir.", "L'exfiltration est le vol de données qu'on fait sortir discrètement d'un système vers l'extérieur."),
        ("DESINFORMATION", "De fausses informations diffusées exprès.", "La désinformation est la diffusion volontaire de fausses nouvelles ; vérifie toujours la source."),
        ("ESPIONNAGE", "Observer en secret pour récolter des informations.", "L'espionnage consiste à récolter des informations en secret, y compris par des logiciels espions."),
        ("MALVEILLANT", "Qui veut faire du mal.", "Malveillant qualifie ce qui est fait pour nuire, comme un logiciel ou un message malveillant."),
        ("SURVEILLANCE", "Regarder attentivement ce qui se passe, parfois en continu.", "La surveillance consiste à observer des systèmes pour repérer un problème ou un comportement suspect."),
        ("HORODATAGE", "Mettre la date et l'heure comme un tampon.", "L'horodatage associe une date et une heure précises à un fichier ou une action pour prouver quand elle a eu lieu."),
    ]
}
`;

const PY = `import random

# MOTS = {1: [(mot, indice, definition), ...], 2: [...], 3: [...]}  (90 mots, liste a part)
ERREURS_MAX = {1: 7, 2: 7, 3: 6}
partie = {"deja": {1: [], 2: [], 3: []}}

def nouveau_mot(niveau):
    restants = [m for m in MOTS[niveau] if m[0] not in partie["deja"][niveau]]
    if not restants:
        partie["deja"][niveau] = []
        restants = MOTS[niveau]
    mot, indice, definition = random.choice(restants)
    partie["deja"][niveau].append(mot)
    partie.update(mot=mot, indice=indice, definition=definition,
                  trouvees=[], ratees=[], erreurs=0, max=ERREURS_MAX[niveau])
    return etat()

def afficher_mot():
    return " ".join(l if l in partie["trouvees"] else "_" for l in partie["mot"])

def jouer_lettre(lettre):
    lettre = lettre.upper()
    if statut() == 0 and lettre not in partie["trouvees"] + partie["ratees"]:
        if lettre in partie["mot"]:
            partie["trouvees"].append(lettre)
        else:
            partie["ratees"].append(lettre)
            partie["erreurs"] += 1
    return etat()

def statut():
    if all(l in partie["trouvees"] for l in partie["mot"]):
        return 1
    if partie["erreurs"] >= partie["max"]:
        return 2
    return 0

def etat():
    fini = statut() != 0
    return [afficher_mot(), partie["indice"], partie["trouvees"], partie["ratees"],
            partie["erreurs"], partie["max"], statut(),
            partie["definition"] if fini else "", partie["mot"] if fini else ""]
`;

type PyFn = (...a: unknown[]) => unknown;
type PyodideT = { runPython: (c: string) => unknown; globals: { get: (n: string) => PyFn } };
declare global { interface Window { loadPyodide?: (o: { indexURL: string }) => Promise<PyodideT>; } }
type St = [string, string, string[], string[], number, number, number, string, string];

const CSS = `
.pd-k{color:#22d3ee!important}
.pd-two{display:grid;grid-template-columns:1.1fr .9fr;gap:18px;margin:8px 0 30px}
.pd-card{padding:18px!important;animation:pd-in .5s ease both}
.pd-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.pd-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:5px 12px;font-size:.78rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none;cursor:default}
button.pd-pill{cursor:pointer}.pd-pill.on{background:#22d3ee;color:#031018}.pd-pill.a{border-color:#f59e0b;color:#fbbf24}
.pd-main{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.pd-svg{flex:0 0 auto;width:210px;max-width:100%;height:auto}
.pd-side{flex:1;min-width:220px}
.pd-word{font-family:Consolas,Menlo,monospace;font-size:clamp(1.3rem,4.2vw,2rem);letter-spacing:.18em;color:#34d399;font-weight:700;margin:4px 0 10px;word-break:break-all}
.pd-word.lost{color:#f87171}
.pd-hint{border:1px dashed rgba(251,191,36,.5);border-radius:12px;padding:8px 12px;font-size:.84rem;color:#fbbf24}
.pd-kb{margin-top:14px}
.pd-row{display:flex;gap:5px;justify-content:center;margin-top:6px}
.pd-key{width:clamp(26px,7.2vw,38px);height:clamp(30px,8vw,38px);border:1px solid #22d3ee;border-radius:999px;background:transparent;color:#22d3ee;font-weight:800;font-size:.9rem;cursor:pointer;padding:0}
.pd-key:hover:not(:disabled){box-shadow:0 0 10px rgba(34,211,238,.4)}
.pd-key.g{background:#34d399;border-color:#34d399;color:#031018}
.pd-key.b{border-color:#475569;color:#64748b;text-decoration:line-through}
.pd-key:disabled{cursor:default}
.pd-res{margin-top:14px;border-radius:14px;padding:12px 14px;font-size:.88rem;line-height:1.55}
.pd-res.ok{border:1px solid #34d399;color:var(--fg);background:rgba(52,211,153,.07)}
.pd-res.no{border:1px solid #f87171;color:var(--fg);background:rgba(248,113,113,.07)}
.pd-res b{display:block;margin-bottom:4px}.pd-res.ok b{color:#34d399}.pd-res.no b{color:#f87171}
.pd-btn{border:1px solid #22d3ee;border-radius:999px;padding:10px 22px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.92rem;margin-top:10px}
.pd-btn:hover{box-shadow:0 0 14px rgba(34,211,238,.35)}.pd-btn:disabled{opacity:.6;cursor:wait}
.pd-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.pd-intro{text-align:center;padding:30px 10px}
.pd-intro p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 14px}
.pd-lv{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}
.pd-code{margin:0;font-family:Consolas,Menlo,monospace;font-size:.72rem;line-height:1.6;color:var(--fg);white-space:pre;overflow:auto;max-height:540px;background:rgba(4,11,22,.55);border:1px solid var(--line);border-radius:14px;padding:12px}
.pd-code .c{color:#64748b}.pd-code .s{color:#fbbf24}.pd-code .k{color:#7dd3fc}.pd-code .f{color:#a5b4fc}.pd-code .n{color:#34d399}
.pd-code .hl{display:inline-block;width:calc(100% + 24px);margin:0 -12px;padding:0 12px;background:rgba(34,211,238,.16);border-left:3px solid #22d3ee;box-sizing:border-box}
.pd-exp{margin:10px 0 0;padding-left:18px;font-size:.84rem;color:var(--mut);line-height:1.55}
.pd-exp li{margin:5px 0}.pd-exp b{color:var(--fg)}
@keyframes pd-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.pd-two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.pd-card{animation:none}}
`;

const TX = {
  FR: {
    kicker: "ATELIERS JEUNES · 9-15 ANS", h1a: "Le Pendu ", h1b: "Cyber",
    lead: "Trouve le mot de cybersécurité avant que le virus n'atteigne l'ordinateur ! Un jeu écrit en Python qui tourne dans ton navigateur.",
    intro: "Choisis un niveau, puis devine le mot lettre par lettre. Chaque erreur fissure le bouclier. Quand tu trouves le mot, tu découvres sa définition. 90 mots à découvrir ! Le premier lancement charge Python (environ 10 Mo).",
    lv: ["Facile", "Moyen", "Difficile"], level: "NIVEAU", start: "▶ Lancer le jeu", loading: "Chargement de Python…", err: "Impossible de charger Python. Vérifie ta connexion internet et réessaie.",
    hint: "💡 Indice :", found: "mots trouvés", found1: "mot trouvé", shield: "Bouclier", of: "sur", good: "✓ Bravo !", bad: "✗ Le virus est entré !", was: "Le mot était", next: "Mot suivant →", other: "← Autres jeux", words: "Le vocabulaire du jeu est en français.",
    codeT: "🐍 LE CODE PYTHON", ro: "Lecture seule", explain: "📖 Expliquer ce code", hide: "Masquer l'explication",
    e1: ["l if l in trouvees else \"_\"", "affiche la lettre si elle est trouvée, sinon un tiret bas."], e2: ["partie[\"erreurs\"] += 1", "une mauvaise lettre : le bouclier se fissure un peu plus."], e3: ["random.choice(restants)", "tire un mot au hasard parmi ceux pas encore joués."], e4: ["all(l in trouvees for l in mot)", "vrai quand toutes les lettres du mot sont trouvées : gagné !"],
  },
  EN: {
    kicker: "YOUTH WORKSHOPS · AGES 9-15", h1a: "Cyber ", h1b: "Hangman",
    lead: "Find the cybersecurity word before the virus reaches the computer! A game written in Python that runs in your browser.",
    intro: "Pick a level, then guess the word letter by letter. Each mistake cracks the shield. When you find the word, you learn its definition. 90 words to discover! The first launch loads Python (about 10 MB).",
    lv: ["Easy", "Medium", "Hard"], level: "LEVEL", start: "▶ Start the game", loading: "Loading Python…", err: "Could not load Python. Check your internet connection and try again.",
    hint: "💡 Hint:", found: "words found", found1: "word found", shield: "Shield", of: "of", good: "✓ Well done!", bad: "✗ The virus got in!", was: "The word was", next: "Next word →", other: "← Other games", words: "The game's vocabulary is in French.",
    codeT: "🐍 THE PYTHON CODE", ro: "Read only", explain: "📖 Explain this code", hide: "Hide the explanation",
    e1: ["l if l in trouvees else \"_\"", "shows the letter if it was found, otherwise an underscore."], e2: ["partie[\"erreurs\"] += 1", "a wrong letter: the shield cracks a bit more."], e3: ["random.choice(restants)", "picks a random word among those not played yet."], e4: ["all(l in trouvees for l in mot)", "true when every letter of the word is found: you win!"],
  },
} as const;

const ROWS = ["AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"];

function colorize(src: string): string {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc.split("\n").map((ln) => {
    if (/^\s*#/.test(ln)) return '<span class="c">' + ln + "</span>";
    const hl = ln.includes('l if l in partie["trouvees"]');
    let h = ln
      .replace(/("[^"]*")/g, '<span class="s">$1</span>')
      .replace(/\b(def|for|in|if|not|return|import|else|all)\b/g, '<span class="k">$1</span>')
      .replace(/\b(join|upper|append|update|choice|random)\b/g, '<span class="f">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="n">$1</span>');
    if (hl) h = '<span class="hl">' + h + "</span>";
    return h;
  }).join("\n");
}
const CODE_HTML = colorize(PY);

const CRACKS = ["M140 78 L160 96 L148 112", "M190 84 L178 100 L194 118", "M165 60 L158 80", "M150 126 L168 118 L182 132", "M128 90 L140 100", "M200 104 L188 112"];

function Shield({ p, status }: { p: number; status: number }) {
  const col = status === 2 ? "#f87171" : p < 0.4 ? "#34d399" : p < 0.75 ? "#fbbf24" : "#f87171";
  const n = status === 1 ? 0 : Math.ceil(p * CRACKS.length);
  const vx = 28 + p * 92;
  return (
    <svg className="pd-svg" viewBox="0 0 330 230" role="img" aria-label="shield">
      <rect x="60" y="30" width="210" height="130" rx="14" fill="#0a1e37" stroke={status === 2 ? "#f87171" : "#22d3ee"} strokeWidth="3" />
      <rect x="72" y="42" width="186" height="106" rx="8" fill={status === 2 ? "#3b0d12" : "#040b16"} />
      <rect x="140" y="160" width="50" height="22" fill="#17395c" /><rect x="110" y="182" width="110" height="10" rx="5" fill="#17395c" />
      <path d="M165 56 L205 70 L205 100 Q205 126 165 140 Q125 126 125 100 L125 70 Z" fill="none" stroke={col} strokeWidth="4" strokeDasharray={status === 2 ? "10 8" : undefined} />
      {status !== 2 && <path d="M165 56 L165 140" stroke={col} strokeWidth="2" opacity=".5" />}
      {CRACKS.slice(0, n).map((d) => <path key={d} d={d} stroke="#f87171" strokeWidth="3" fill="none" />)}
      {status === 1 && <path d="M146 100 L160 114 L186 86" stroke="#34d399" strokeWidth="6" fill="none" strokeLinecap="round" />}
      <g transform={`translate(${status === 2 ? 150 : vx},${status === 2 ? 100 : 60})`} fill="#a78bfa" stroke="#a78bfa">
        <circle r="13" stroke="none" />
        <path d="M-20 0h-8M20 0h8M0 -20v-8M0 20v8M-14 -14l-6 -6M14 14l6 6M14 -14l6 -6M-14 14l-6 6" strokeWidth="3" />
        <circle cx="-4" cy="-2" r="2.5" fill="#040b16" stroke="none" /><circle cx="5" cy="-2" r="2.5" fill="#040b16" stroke="none" />
      </g>
    </svg>
  );
}

type Phase = "intro" | "loading" | "play" | "error";

export default function PenduPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const t = TX[lang as Lang];
  const [phase, setPhase] = useState<Phase>("intro");
  const [level, setLevel] = useState(1);
  const [st, setSt] = useState<St | null>(null);
  const [won, setWon] = useState(0);
  const [explain, setExplain] = useState(false);
  const fns = useRef<{ nouveau: PyFn; jouer: PyFn } | null>(null);
  const counted = useRef(false);
  const stRef = useRef<St | null>(null);

  useEffect(() => { document.title = lang === "FR" ? "Le Pendu Cyber — jeu Python | HCD" : "Cyber Hangman — Python game | HCD"; }, [lang]);

  function read(r: unknown): St {
    const p = r as { toJs: () => St; destroy: () => void };
    const v = p.toJs(); p.destroy(); return v;
  }
  function newWord(lv: number) {
    if (!fns.current) return;
    counted.current = false;
    const nx = read(fns.current.nouveau(lv));
    stRef.current = nx; setSt(nx);
  }
  function letter(l: string) {
    const cur = stRef.current;
    if (!fns.current || !cur || cur[6] !== 0) return;
    const nx = read(fns.current.jouer(l));
    stRef.current = nx; setSt(nx);
    if (nx[6] === 1 && !counted.current) { counted.current = true; setWon((w) => w + 1); }
  }

  useEffect(() => {
    if (phase !== "play") return;
    const kd = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[a-zA-Z]$/.test(e.key)) letter(e.key.toUpperCase());
    };
    window.addEventListener("keydown", kd);
    return () => window.removeEventListener("keydown", kd);
  });

  async function start() {
    setPhase("loading");
    try {
      if (!window.loadPyodide) {
        await new Promise<void>((ok, ko) => {
          const s = document.createElement("script");
          s.src = PYO_BASE + "pyodide.js"; s.async = true;
          s.onload = () => ok(); s.onerror = () => ko(new Error("load"));
          document.head.appendChild(s);
        });
      }
      const p = await window.loadPyodide!({ indexURL: PYO_BASE });
      p.runPython(DATA + PY);
      fns.current = { nouveau: p.globals.get("nouveau_mot"), jouer: p.globals.get("jouer_lettre") };
      setWon(0);
      setPhase("play");
      newWord(level);
    } catch {
      setPhase("error");
    }
  }

  function pick(lv: number) { setLevel(lv); if (phase === "play") newWord(lv); }

  const levels = (
    <div className="pd-lv">
      {t.lv.map((n, i) => <button key={n} type="button" className={"pd-pill" + (level === i + 1 ? " on" : "")} onClick={() => pick(i + 1)}>{n}</button>)}
    </div>
  );

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick pd-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        <div className="pd-two">
          <div className="st-card pd-card">
            {phase !== "play" && (
              <div className="pd-intro">
                <p>{t.intro}</p>
                {levels}
                <button type="button" className="pd-btn go" disabled={phase === "loading"} onClick={start}>{phase === "loading" ? t.loading : t.start}</button>
                {phase === "error" && <p style={{ color: "#f87171", marginTop: 14 }}>{t.err}</p>}
                {lang === "EN" && <p style={{ marginTop: 12 }}>{t.words}</p>}
              </div>
            )}
            {phase === "play" && st && (
              <>
                <div className="pd-top">
                  <span className="pd-pill">{t.level}</span>
                  {levels}
                  <span className="pd-pill a">★ {won} {won > 1 ? t.found : t.found1}</span>
                </div>
                <div className="pd-main">
                  <Shield p={st[4] / st[5]} status={st[6]} />
                  <div className="pd-side">
                    <span className="pd-pill">{t.shield} : {st[5] - st[4]} {t.of} {st[5]}</span>
                    <div className={"pd-word" + (st[6] === 2 ? " lost" : "")} aria-label={st[6] ? st[8] : undefined}>{st[6] === 2 ? st[8].split("").join(" ") : st[0]}</div>
                    <div className="pd-hint">{t.hint} {st[1]}</div>
                  </div>
                </div>
                <div className="pd-kb">
                  {ROWS.map((r) => (
                    <div className="pd-row" key={r}>
                      {r.split("").map((ch) => {
                        const g = st[2].includes(ch), b = st[3].includes(ch);
                        return <button key={ch} type="button" className={"pd-key" + (g ? " g" : b ? " b" : "")} disabled={g || b || st[6] !== 0} onClick={() => letter(ch)}>{ch}</button>;
                      })}
                    </div>
                  ))}
                </div>
                {st[6] !== 0 && (
                  <div className={"pd-res " + (st[6] === 1 ? "ok" : "no")}>
                    <b>{st[6] === 1 ? t.good : t.bad} {t.was} « {st[8]} »</b>
                    {st[7]}
                  </div>
                )}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", justifyContent: "center", marginTop: 6 }}>
                  {st[6] !== 0 && <button type="button" className="pd-btn go" onClick={() => newWord(level)}>{t.next}</button>}
                  <a className="pd-pill" style={{ marginTop: 10 }} href="/jeu">{t.other}</a>
                </div>
              </>
            )}
          </div>
          <div className="st-card pd-card">
            <div className="pd-top"><span className="pd-pill">{t.codeT}</span><span className="pd-pill">{t.ro}</span></div>
            <pre className="pd-code" aria-label="Python" dangerouslySetInnerHTML={{ __html: CODE_HTML }} />
            <div style={{ marginTop: 12 }}>
              <button type="button" className="pd-btn" style={{ marginTop: 0 }} onClick={() => setExplain(!explain)}>{explain ? t.hide : t.explain}</button>
            </div>
            {explain && <ul className="pd-exp">{[t.e1, t.e2, t.e3, t.e4].map((e) => <li key={e[0]}><b>{e[0]}</b> {e[1]}</li>)}</ul>}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
