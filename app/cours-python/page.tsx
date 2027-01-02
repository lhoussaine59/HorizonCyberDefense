"use client";

import { useEffect, useRef, useState } from "react";
import { SiteShell, usePrefs, type Lang } from "../_site/chrome";

// Python execute dans le navigateur grace a Pyodide (charge seulement au clic).
const PYO_BASE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";

// Moteur d'execution et de tests (les tests sont de vrais programmes Python).
const PY = String.raw`import sys, io, re, json, unicodedata

class Limite(Exception):
    pass

def refuser_input(*a):
    raise RuntimeError("input() n'est pas disponible ici : utilise une variable")

def normaliser_code(code):
    for a, b in ((chr(8220), '"'), (chr(8221), '"'), (chr(8216), "'"), (chr(8217), "'"), (chr(160), " ")):
        code = code.replace(a, b)
    return code

def normaliser_texte(t):
    t = unicodedata.normalize("NFD", t)
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return " ".join(t.lower().split())

def executer(code, pre=None):
    sortie = io.StringIO()
    env = {"__name__": "__main__"}
    env.update(pre or {})
    env["input"] = refuser_input
    compteur = [0]
    def suivre(frame, event, arg):
        compteur[0] += 1
        if compteur[0] > 200000:
            raise Limite("ton programme tourne trop longtemps : boucle infinie ?")
        return suivre
    erreur = ""
    ancien = sys.stdout
    sys.stdout = sortie
    sys.settrace(suivre)
    try:
        exec(compile(normaliser_code(code), "ton_code", "exec"), env)
    except SyntaxError as e:
        erreur = "SyntaxError ligne %s : %s" % (e.lineno, e.msg)
    except BaseException as e:
        erreur = type(e).__name__ + " : " + str(e)
    finally:
        sys.settrace(None)
        sys.stdout = ancien
    return sortie.getvalue()[:2000], erreur, env

def lancer(code, pre_json):
    pre = json.loads(pre_json) if pre_json else {}
    sortie, erreur, env = executer(code, pre)
    return [sortie, erreur]

def garde(f, *args):
    compteur = [0]
    def suivre(frame, event, arg):
        compteur[0] += 1
        if compteur[0] > 200000:
            raise Limite("boucle infinie")
        return suivre
    sys.settrace(suivre)
    try:
        return f(*args)
    finally:
        sys.settrace(None)

def lignes(sortie):
    if not sortie.strip():
        return []
    return [normaliser_texte(l) for l in sortie.strip().split(chr(10))]

def res(code, **pre):
    sortie, erreur, env = executer(code, pre)
    return lignes(sortie), erreur, env

def sans_erreur(code, **pre):
    return res(code, **pre)[1] == ""

def sortie_egale(code, attendu, **pre):
    out, err, env = res(code, **pre)
    return err == "" and out == [normaliser_texte(a) for a in attendu]

def ligne(code, i, texte, **pre):
    out, err, env = res(code, **pre)
    return err == "" and len(out) > i and out[i] == normaliser_texte(texte)

def utilise(code, motif):
    sans_commentaires = chr(10).join(l for l in code.split(chr(10)) if not l.strip().startswith("#"))
    return re.search(motif, sans_commentaires) is not None

def valeur(code, nom, attendu, type_):
    out, err, env = res(code)
    return err == "" and nom in env and env[nom] == attendu and type(env[nom]) is type_

def cle(code, k, v):
    out, err, env = res(code)
    p = env.get("profil")
    return err == "" and isinstance(p, dict) and p.get(k) == v and type(p.get(k)) is type(v)

def appel(code, nom, args, attendu):
    out, err, env = res(code)
    if err or nom not in env or not callable(env[nom]):
        return False
    try:
        r = garde(env[nom], *args)
        return r == attendu and type(r) is type(attendu)
    except BaseException:
        return False

def fort(code, exemples):
    out, err, env = res(code)
    if err or "mot_de_passe_fort" not in env:
        return False
    try:
        return all(garde(env["mot_de_passe_fort"], m) is v for m, v in exemples)
    except BaseException:
        return False

TESTS = {
    1: [lambda c: sans_erreur(c) and res(c)[0] != [],
        lambda c: ligne(c, 0, "Bonjour HCD"),
        lambda c: ligne(c, 1, "Je code en Python")],
    2: [lambda c: valeur(c, "pseudo", "Agent42", str),
        lambda c: valeur(c, "age", 12, int),
        lambda c: ligne(c, 0, "Agent42")],
    3: [lambda c: valeur(c, "nom", "Ada", str),
        lambda c: valeur(c, "niveau", 3, int),
        lambda c: valeur(c, "score", 9.5, float)],
    4: [lambda c: sortie_egale(c, ["22", "85"], a=17, b=5),
        lambda c: sortie_egale(c, ["7", "12"], a=3, b=4),
        lambda c: sans_erreur(c, a=17, b=5)],
    5: [lambda c: sortie_egale(c, ["Salut Lina, tu as 11 ans"], prenom="Lina", age=11),
        lambda c: sortie_egale(c, ["Salut Tom, tu as 14 ans"], prenom="Tom", age=14),
        lambda c: utilise(c, r"""\bf["']""")],
    6: [lambda c: sortie_egale(c, ["Accès autorisé"], mot_de_passe="python"),
        lambda c: sortie_egale(c, ["Accès refusé"], mot_de_passe="abc"),
        lambda c: utilise(c, r"\bif\b") and utilise(c, r"\belse\b")],
    7: [lambda c: sortie_egale(c, ["Inscription OK"], age=12, accord=True),
        lambda c: sortie_egale(c, ["Inscription refusée"], age=8, accord=True) and sortie_egale(c, ["Inscription refusée"], age=16, accord=True),
        lambda c: sortie_egale(c, ["Inscription refusée"], age=12, accord=False)],
    8: [lambda c: sortie_egale(c, ["C", "Y", "B", "E", "R"], mot="CYBER"),
        lambda c: sortie_egale(c, ["H", "C", "D"], mot="HCD"),
        lambda c: utilise(c, r"\bfor\b")],
    9: [lambda c: sortie_egale(c, ["1", "2", "3", "4", "5"], n=5),
        lambda c: sortie_egale(c, ["1", "2", "3"], n=3),
        lambda c: utilise(c, r"\brange\b")],
    10: [lambda c: sortie_egale(c, ["5", "4", "3", "2", "1", "Décollage !"], compte=5),
         lambda c: sortie_egale(c, ["3", "2", "1", "Décollage !"], compte=3),
         lambda c: utilise(c, r"\bwhile\b")],
    11: [lambda c: valeur(c, "langages", ["Python", "HTML", "CSS", "JavaScript"], list),
         lambda c: ligne(c, 0, "4"),
         lambda c: utilise(c, r"\.append\(")],
    12: [lambda c: sortie_egale(c, ["10", "20", "5", "35"], notes=[10, 20, 5]),
         lambda c: sortie_egale(c, ["1", "2", "3"], notes=[1, 2]),
         lambda c: utilise(c, r"\bfor\b")],
    13: [lambda c: appel(c, "carre", (3,), 9),
         lambda c: appel(c, "carre", (10,), 100),
         lambda c: ligne(c, 0, "16")],
    14: [lambda c: cle(c, "nom", "Ada"),
         lambda c: cle(c, "niveau", 3),
         lambda c: ligne(c, 0, "Ada")],
    15: [lambda c: fort(c, [("Python2027", True), ("Hcd2027xy", True)]),
         lambda c: fort(c, [("abc1", False), ("a1", False)]),
         lambda c: fort(c, [("password", False), ("12345678", False)])],
}

def verifier(num, code):
    resultats = []
    for test in TESTS[num]:
        try:
            resultats.append(bool(test(code)))
        except BaseException:
            resultats.append(False)
    return resultats
`;

type PyFn = (...a: unknown[]) => unknown;
type PyodideT = { runPython: (c: string) => unknown; globals: { get: (n: string) => PyFn } };
declare global { interface Window { loadPyodide?: (o: { indexURL: string }) => Promise<PyodideT>; } }
type Bi = [string, string];
type Lesson = { t: Bi; x: Bi; ex: string; task: Bi; start: Bi; hint: Bi; sol: string; pre: string; tl: [Bi, Bi, Bi] };

const LESSONS: Lesson[] = [
  {
    t: ["print() : afficher", "print(): display"],
    x: ["La commande ~print()~ affiche un message à l'écran. Le texte doit être entre guillemets. Chaque ~print()~ écrit sur une nouvelle ligne.", "The ~print()~ command displays a message on the screen. Text must be in quotes. Each ~print()~ writes on a new line."],
    ex: `print("Bonjour le monde")\nprint("Python, c'est génial !")`,
    task: ["Affiche **Bonjour HCD** sur la première ligne, puis **Je code en Python** sur la deuxième.", "Display **Bonjour HCD** on the first line, then **Je code en Python** on the second."],
    start: ["# Écris ton code ici\n", "# Write your code here\n"],
    hint: ["Utilise deux fois print(\"...\"), une fois par ligne.", "Use print(\"...\") twice, once per line."],
    sol: `print("Bonjour HCD")\nprint("Je code en Python")`, pre: "",
    tl: [["Ton programme s'exécute sans erreur et affiche quelque chose", "Your program runs without errors and displays something"], ["Ligne 1 : Bonjour HCD", "Line 1: Bonjour HCD"], ["Ligne 2 : Je code en Python", "Line 2: Je code en Python"]],
  },
  {
    t: ["Les variables", "Variables"],
    x: ["Une variable est une boîte avec un nom qui garde une valeur. On la crée avec le signe ~=~. Tu peux ensuite l'afficher ou la réutiliser.", "A variable is a named box that keeps a value. You create it with the ~=~ sign. Then you can display or reuse it."],
    ex: `pseudo = "Lina"\nscore = 10\nprint(pseudo)\nprint(score)`,
    task: ["Crée une variable **pseudo** qui vaut \"Agent42\" et une variable **age** qui vaut 12. Puis affiche pseudo.", "Create a variable **pseudo** equal to \"Agent42\" and a variable **age** equal to 12. Then display pseudo."],
    start: ["# Écris ton code ici\n", "# Write your code here\n"],
    hint: ["pseudo = \"Agent42\" (guillemets pour un texte) et age = 12 (sans guillemets pour un nombre).", "pseudo = \"Agent42\" (quotes for text) and age = 12 (no quotes for a number)."],
    sol: `pseudo = "Agent42"\nage = 12\nprint(pseudo)`, pre: "",
    tl: [["pseudo vaut le texte \"Agent42\"", "pseudo is the text \"Agent42\""], ["age vaut le nombre 12", "age is the number 12"], ["Ton programme affiche Agent42", "Your program displays Agent42"]],
  },
  {
    t: ["Les types de données", "Data types"],
    x: ["Python distingue plusieurs types : les textes (~str~), les nombres entiers (~int~) et les nombres à virgule (~float~, écrits avec un point). ~type()~ donne le type d'une valeur.", "Python has several types: text (~str~), whole numbers (~int~) and decimal numbers (~float~, written with a dot). ~type()~ gives the type of a value."],
    ex: `print(type("HCD"))\nprint(type(42))\nprint(type(3.14))`,
    task: ["Crée **nom** = \"Ada\" (texte), **niveau** = 3 (entier) et **score** = 9.5 (nombre à virgule).", "Create **nom** = \"Ada\" (text), **niveau** = 3 (integer) and **score** = 9.5 (decimal number)."],
    start: ["# Écris ton code ici\n", "# Write your code here\n"],
    hint: ["Le nombre à virgule s'écrit avec un point : 9.5", "The decimal number is written with a dot: 9.5"],
    sol: `nom = "Ada"\nniveau = 3\nscore = 9.5`, pre: "",
    tl: [["nom est le texte \"Ada\"", "nom is the text \"Ada\""], ["niveau est l'entier 3", "niveau is the integer 3"], ["score est le nombre à virgule 9.5", "score is the decimal number 9.5"]],
  },
  {
    t: ["Les opérations", "Operations"],
    x: ["Python calcule : ~+~ (addition), ~-~ (soustraction), ~*~ (multiplication), ~/~ (division). Les parenthèses changent l'ordre des calculs.", "Python calculates: ~+~ (addition), ~-~ (subtraction), ~*~ (multiplication), ~/~ (division). Parentheses change the order of calculation."],
    ex: `print(7 + 3)\nprint(7 * 3)\nprint(10 / 4)`,
    task: ["Les variables **a** et **b** existent déjà (a = 17, b = 5). Affiche leur somme sur la première ligne, puis leur produit sur la deuxième.", "The variables **a** and **b** already exist (a = 17, b = 5). Display their sum on the first line, then their product on the second."],
    start: ["# a = 17 et b = 5 existent déjà\n", "# a = 17 and b = 5 already exist\n"],
    hint: ["print(a + b) puis print(a * b)", "print(a + b) then print(a * b)"],
    sol: `print(a + b)\nprint(a * b)`, pre: '{"a":17,"b":5}',
    tl: [["Avec a = 17 et b = 5 : affiche 22 puis 85", "With a = 17 and b = 5: displays 22 then 85"], ["Avec a = 3 et b = 4 : affiche 7 puis 12 (ton code marche pour toutes les valeurs)", "With a = 3 and b = 4: displays 7 then 12 (your code works for any value)"], ["Pas d'erreur", "No error"]],
  },
  {
    t: ["Les textes (f-strings)", "Text (f-strings)"],
    x: ["Une f-string mélange du texte et des variables : on met ~f~ devant les guillemets, et les variables entre accolades ~{ }~.", "An f-string mixes text and variables: put ~f~ before the quotes, and the variables between curly braces ~{ }~."],
    ex: `prenom = "Lina"\nprint(f"Salut {prenom} !")`,
    task: ["Les variables **prenom** et **age** existent déjà. Affiche : **Salut Lina, tu as 11 ans** (avec les vraies valeurs des variables).", "The variables **prenom** and **age** already exist. Display: **Salut Lina, tu as 11 ans** (using the real values of the variables)."],
    start: ["# prenom = \"Lina\" et age = 11 existent déjà\n", "# prenom = \"Lina\" and age = 11 already exist\n"],
    hint: ["print(f\"Salut {prenom}, tu as {age} ans\")", "print(f\"Salut {prenom}, tu as {age} ans\")"],
    sol: `print(f"Salut {prenom}, tu as {age} ans")`, pre: '{"prenom":"Lina","age":11}',
    tl: [["Avec Lina et 11 : Salut Lina, tu as 11 ans", "With Lina and 11: Salut Lina, tu as 11 ans"], ["Avec Tom et 14 : Salut Tom, tu as 14 ans", "With Tom and 14: Salut Tom, tu as 14 ans"], ["Tu utilises une f-string (f devant les guillemets)", "You use an f-string (f before the quotes)"]],
  },
  {
    t: ["if : les conditions", "if: conditions"],
    x: ["Un programme peut prendre des décisions. Avec ~if~, l'ordinateur exécute du code seulement si une condition est vraie. ~else~ donne l'autre choix. Le code du choix est décalé de 4 espaces.", "A program can make decisions. With ~if~, the computer runs code only if a condition is true. ~else~ gives the other choice. The code of a choice is indented by 4 spaces."],
    ex: `age = 12\nif age >= 10:\n    print("Tu peux jouer !")\nelse:\n    print("Trop jeune")`,
    task: ["Le mot de passe est dans la variable **mot_de_passe**. Affiche **Accès autorisé** s'il vaut \"python\", sinon **Accès refusé**.", "The password is in the variable **mot_de_passe**. Display **Accès autorisé** if it is \"python\", otherwise **Accès refusé**."],
    start: ["# mot_de_passe existe déjà\n", "# mot_de_passe already exists\n"],
    hint: ["Compare avec ==. N'oublie pas les deux-points : après if et après else.", "Compare with ==. Don't forget the colon : after if and after else."],
    sol: `if mot_de_passe == "python":\n    print("Accès autorisé")\nelse:\n    print("Accès refusé")`, pre: '{"mot_de_passe":"python"}',
    tl: [["Avec \"python\" : Accès autorisé", "With \"python\": Accès autorisé"], ["Avec \"abc\" : Accès refusé", "With \"abc\": Accès refusé"], ["Tu utilises if et else", "You use if and else"]],
  },
  {
    t: ["and, or, not", "and, or, not"],
    x: ["~and~ veut dire « et » : les deux conditions doivent être vraies. ~or~ veut dire « ou » : une seule suffit. ~not~ inverse le résultat.", "~and~ means both conditions must be true. ~or~ means one is enough. ~not~ reverses the result."],
    ex: `age = 12\nif age >= 9 and age <= 15:\n    print("Atelier OK")`,
    task: ["Les variables **age** et **accord** (True ou False) existent déjà. Affiche **Inscription OK** si age est entre 9 et 15 (inclus) ET accord est True, sinon **Inscription refusée**.", "The variables **age** and **accord** (True or False) already exist. Display **Inscription OK** if age is between 9 and 15 (included) AND accord is True, otherwise **Inscription refusée**."],
    start: ["# age et accord existent déjà\n", "# age and accord already exist\n"],
    hint: ["if age >= 9 and age <= 15 and accord:", "if age >= 9 and age <= 15 and accord:"],
    sol: `if age >= 9 and age <= 15 and accord:\n    print("Inscription OK")\nelse:\n    print("Inscription refusée")`, pre: '{"age":12,"accord":true}',
    tl: [["12 ans avec accord : Inscription OK", "Age 12 with consent: Inscription OK"], ["8 ans ou 16 ans : Inscription refusée", "Age 8 or 16: Inscription refusée"], ["12 ans sans accord : Inscription refusée", "Age 12 without consent: Inscription refusée"]],
  },
  {
    t: ["for : répéter", "for: repeat"],
    x: ["Une boucle ~for~ répète des instructions pour chaque élément d'une suite, par exemple chaque lettre d'un mot. Le code répété est décalé (indenté) de 4 espaces.", "A ~for~ loop repeats instructions for each item of a sequence, for example each letter of a word. The repeated code is indented by 4 spaces."],
    ex: `for lettre in "HCD":\n    print(lettre)`,
    task: ["La variable **mot** existe déjà. Affiche chaque lettre de mot sur sa propre ligne.", "The variable **mot** already exists. Display each letter of mot on its own line."],
    start: ["# mot = \"CYBER\" existe déjà\n", "# mot = \"CYBER\" already exists\n"],
    hint: ["for lettre in mot: puis, décalé de 4 espaces, print(lettre)", "for lettre in mot: then, indented by 4 spaces, print(lettre)"],
    sol: `for lettre in mot:\n    print(lettre)`, pre: '{"mot":"CYBER"}',
    tl: [["Avec \"CYBER\" : une lettre par ligne", "With \"CYBER\": one letter per line"], ["Avec \"HCD\" : H, C, D", "With \"HCD\": H, C, D"], ["Tu utilises une boucle for", "You use a for loop"]],
  },
  {
    t: ["range()", "range()"],
    x: ["~range(1, 6)~ donne les nombres de 1 à 5 : le dernier nombre n'est pas inclus. Avec ~for~, on répète un nombre de fois précis.", "~range(1, 6)~ gives the numbers 1 to 5: the last number is not included. With ~for~, you repeat a precise number of times."],
    ex: `for i in range(1, 4):\n    print(i)`,
    task: ["La variable **n** existe déjà. Affiche les nombres de 1 jusqu'à n (inclus), un par ligne.", "The variable **n** already exists. Display the numbers from 1 up to n (included), one per line."],
    start: ["# n = 5 existe déjà\n", "# n = 5 already exists\n"],
    hint: ["Le dernier nombre n'est pas inclus : utilise range(1, n + 1).", "The last number is not included: use range(1, n + 1)."],
    sol: `for i in range(1, n + 1):\n    print(i)`, pre: '{"n":5}',
    tl: [["Avec n = 5 : 1, 2, 3, 4, 5", "With n = 5: 1, 2, 3, 4, 5"], ["Avec n = 3 : 1, 2, 3", "With n = 3: 1, 2, 3"], ["Tu utilises range()", "You use range()"]],
  },
  {
    t: ["while", "while"],
    x: ["~while~ répète tant qu'une condition est vraie. Attention : il faut changer la variable dans la boucle, sinon elle ne s'arrête jamais !", "~while~ repeats as long as a condition is true. Careful: you must change the variable inside the loop, or it never stops!"],
    ex: `vies = 3\nwhile vies > 0:\n    print("Vies :", vies)\n    vies = vies - 1`,
    task: ["La variable **compte** existe déjà (5). Avec while, affiche le décompte jusqu'à 1 (un nombre par ligne), puis **Décollage !**", "The variable **compte** already exists (5). With while, display the countdown down to 1 (one number per line), then **Décollage !**"],
    start: ["# compte = 5 existe déjà\n", "# compte = 5 already exists\n"],
    hint: ["Dans la boucle : print(compte) puis compte = compte - 1. Après la boucle : print(\"Décollage !\")", "In the loop: print(compte) then compte = compte - 1. After the loop: print(\"Décollage !\")"],
    sol: `while compte > 0:\n    print(compte)\n    compte = compte - 1\nprint("Décollage !")`, pre: '{"compte":5}',
    tl: [["Avec 5 : 5, 4, 3, 2, 1, Décollage !", "With 5: 5, 4, 3, 2, 1, Décollage !"], ["Avec 3 : 3, 2, 1, Décollage !", "With 3: 3, 2, 1, Décollage !"], ["Tu utilises une boucle while", "You use a while loop"]],
  },
  {
    t: ["Les listes", "Lists"],
    x: ["Une liste range plusieurs valeurs entre crochets. ~append()~ ajoute un élément, ~len()~ donne le nombre d'éléments. Le premier élément est à la position 0.", "A list stores several values between square brackets. ~append()~ adds an item, ~len()~ gives the number of items. The first item is at position 0."],
    ex: `jeux = ["Pendu", "Memory"]\njeux.append("Morpion")\nprint(len(jeux))\nprint(jeux[0])`,
    task: ["Crée la liste **langages** avec \"Python\", \"HTML\" et \"CSS\". Ajoute \"JavaScript\" avec append, puis affiche le nombre d'éléments de la liste.", "Create the list **langages** with \"Python\", \"HTML\" and \"CSS\". Add \"JavaScript\" with append, then display the number of items in the list."],
    start: ["# Écris ton code ici\n", "# Write your code here\n"],
    hint: ["langages = [\"Python\", \"HTML\", \"CSS\"], puis langages.append(\"JavaScript\") et print(len(langages))", "langages = [\"Python\", \"HTML\", \"CSS\"], then langages.append(\"JavaScript\") and print(len(langages))"],
    sol: `langages = ["Python", "HTML", "CSS"]\nlangages.append("JavaScript")\nprint(len(langages))`, pre: "",
    tl: [["La liste contient Python, HTML, CSS, JavaScript", "The list contains Python, HTML, CSS, JavaScript"], ["Ton programme affiche 4", "Your program displays 4"], ["Tu utilises append()", "You use append()"]],
  },
  {
    t: ["Parcourir une liste", "Looping over a list"],
    x: ["Avec ~for~, on parcourt tous les éléments d'une liste. On peut aussi calculer un total dans une variable qui grossit à chaque tour.", "With ~for~, you go through every item of a list. You can also compute a total in a variable that grows at each turn."],
    ex: `total = 0\nfor n in [2, 4, 6]:\n    total = total + n\nprint(total)`,
    task: ["La liste **notes** existe déjà. Affiche chaque note sur sa ligne, puis le total des notes sur la dernière ligne.", "The list **notes** already exists. Display each note on its line, then the total of the notes on the last line."],
    start: ["# notes = [10, 20, 5] existe déjà\n", "# notes = [10, 20, 5] already exists\n"],
    hint: ["total = 0 ; for note in notes: print(note) et total = total + note ; puis print(total) après la boucle.", "total = 0 ; for note in notes: print(note) and total = total + note ; then print(total) after the loop."],
    sol: `total = 0\nfor note in notes:\n    print(note)\n    total = total + note\nprint(total)`, pre: '{"notes":[10,20,5]}',
    tl: [["Avec [10, 20, 5] : 10, 20, 5 puis 35", "With [10, 20, 5]: 10, 20, 5 then 35"], ["Avec [1, 2] : 1, 2 puis 3", "With [1, 2]: 1, 2 then 3"], ["Tu utilises une boucle for", "You use a for loop"]],
  },
  {
    t: ["Les fonctions", "Functions"],
    x: ["Une fonction est un mini-programme qu'on peut réutiliser. On la définit avec ~def~, et ~return~ renvoie le résultat.", "A function is a mini-program you can reuse. You define it with ~def~, and ~return~ sends back the result."],
    ex: `def double(n):\n    return n * 2\n\nprint(double(5))`,
    task: ["Crée la fonction **carre(n)** qui renvoie n multiplié par n. Puis affiche carre(4).", "Create the function **carre(n)** that returns n multiplied by n. Then display carre(4)."],
    start: ["# Écris ta fonction ici\n", "# Write your function here\n"],
    hint: ["def carre(n): puis, décalé de 4 espaces, return n * n. Après la fonction : print(carre(4)).", "def carre(n): then, indented by 4 spaces, return n * n. After the function: print(carre(4))."],
    sol: `def carre(n):\n    return n * n\n\nprint(carre(4))`, pre: "",
    tl: [["carre(3) renvoie 9", "carre(3) returns 9"], ["carre(10) renvoie 100", "carre(10) returns 100"], ["Ton programme affiche 16", "Your program displays 16"]],
  },
  {
    t: ["Les dictionnaires", "Dictionaries"],
    x: ["Un dictionnaire range des informations sous forme clé → valeur, entre accolades. On lit une valeur avec sa clé entre crochets.", "A dictionary stores information as key → value pairs, between curly braces. You read a value using its key between square brackets."],
    ex: `joueur = {"nom": "Lina", "score": 120}\nprint(joueur["nom"])\njoueur["score"] = 150`,
    task: ["Crée le dictionnaire **profil** avec la clé \"nom\" (valeur \"Ada\") et la clé \"niveau\" (valeur 3). Affiche ensuite le nom.", "Create the dictionary **profil** with the key \"nom\" (value \"Ada\") and the key \"niveau\" (value 3). Then display the name."],
    start: ["# Écris ton code ici\n", "# Write your code here\n"],
    hint: ["profil = {\"nom\": \"Ada\", \"niveau\": 3} puis print(profil[\"nom\"])", "profil = {\"nom\": \"Ada\", \"niveau\": 3} then print(profil[\"nom\"])"],
    sol: `profil = {"nom": "Ada", "niveau": 3}\nprint(profil["nom"])`, pre: "",
    tl: [["La clé \"nom\" vaut \"Ada\"", "The key \"nom\" is \"Ada\""], ["La clé \"niveau\" vaut 3", "The key \"niveau\" is 3"], ["Ton programme affiche Ada", "Your program displays Ada"]],
  },
  {
    t: ["Mini-projet : mot de passe", "Mini-project: password"],
    x: ["Mets tout ensemble ! Un bon mot de passe est long et mélange lettres et chiffres. Tu vas écrire la fonction qui le vérifie : c'est un vrai outil de cybersécurité. ~c.isdigit()~ dit si un caractère est un chiffre, ~c.isalpha()~ si c'est une lettre.", "Put it all together! A good password is long and mixes letters and digits. You will write the function that checks it: a real cybersecurity tool. ~c.isdigit()~ tells if a character is a digit, ~c.isalpha()~ if it is a letter."],
    ex: `print("7".isdigit())\nprint("a".isalpha())\nprint(len("abc1") >= 8)`,
    task: ["Écris la fonction **mot_de_passe_fort(mdp)** qui renvoie **True** si le mot de passe a au moins 8 caractères, au moins un chiffre ET au moins une lettre, sinon **False**.", "Write the function **mot_de_passe_fort(mdp)** that returns **True** if the password has at least 8 characters, at least one digit AND at least one letter, otherwise **False**."],
    start: ["# Écris ta fonction ici\n", "# Write your function here\n"],
    hint: ["Crée deux variables chiffre = False et lettre = False, parcours mdp avec for, passe-les à True quand tu trouves un chiffre ou une lettre, puis return len(mdp) >= 8 and chiffre and lettre.", "Create two variables chiffre = False and lettre = False, loop over mdp with for, set them to True when you find a digit or a letter, then return len(mdp) >= 8 and chiffre and lettre."],
    sol: `def mot_de_passe_fort(mdp):\n    chiffre = False\n    lettre = False\n    for c in mdp:\n        if c.isdigit():\n            chiffre = True\n        if c.isalpha():\n            lettre = True\n    return len(mdp) >= 8 and chiffre and lettre`, pre: "",
    tl: [["\"Python2027\" et \"Hcd2027xy\" sont forts (True)", "\"Python2027\" and \"Hcd2027xy\" are strong (True)"], ["\"abc1\" et \"a1\" sont trop courts (False)", "\"abc1\" and \"a1\" are too short (False)"], ["\"password\" (sans chiffre) et \"12345678\" (sans lettre) sont faibles (False)", "\"password\" (no digit) and \"12345678\" (no letter) are weak (False)"]],
  },
];

const CSS = `
.cp-k{color:#22d3ee!important}
.cp-two{display:grid;grid-template-columns:270px 1fr;gap:18px;margin:8px 0 30px;align-items:start}
.cp-card{padding:16px!important;animation:cp-in .5s ease both}
.cp-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(34,211,238,.5);border-radius:999px;padding:4px 12px;font-size:.76rem;color:#22d3ee;font-weight:700;background:transparent;text-decoration:none}
.cp-pill.a{border-color:#f59e0b;color:#fbbf24}
.cp-bar{height:6px;border-radius:9px;background:var(--line);margin:10px 0 12px;overflow:hidden}.cp-bar i{display:block;height:100%;background:linear-gradient(90deg,#22d3ee,#34d399)}
.cp-ls{display:flex;gap:9px;align-items:center;font-size:.82rem;padding:5px 8px;border-radius:999px;color:var(--mut);background:transparent;border:0;cursor:pointer;width:100%;text-align:left}
.cp-ls:hover{background:rgba(34,211,238,.08)}
.cp-ls .n{width:22px;height:22px;border-radius:50%;border:1px solid #22d3ee;display:flex;align-items:center;justify-content:center;font-size:.66rem;color:#22d3ee;flex:none;font-weight:700}
.cp-ls.done .n{background:#34d399;border-color:#34d399;color:#031018}
.cp-ls.cur{background:rgba(34,211,238,.16);color:var(--fg);font-weight:700}
.cp-h2{margin:10px 0 8px;font-size:1.25rem}
.cp-p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 10px}
.cp-p code,.cp-task code{font-family:Consolas,Menlo,monospace;background:rgba(34,211,238,.12);color:#22d3ee;border-radius:6px;padding:1px 6px;font-size:.86em}
.cp-code{margin:0 0 10px;font-family:Consolas,Menlo,monospace;font-size:.8rem;line-height:1.6;color:var(--fg);white-space:pre;overflow:auto;background:rgba(4,11,22,.55);border:1px solid var(--line);border-radius:12px;padding:10px 12px}
.cp-task{border:1px dashed rgba(251,191,36,.5);border-radius:12px;padding:9px 13px;font-size:.9rem;color:#fbbf24;margin:12px 0 8px;line-height:1.55}
.cp-task b{color:#fde68a}
.cp-ed{width:100%;box-sizing:border-box;min-height:170px;font-family:Consolas,Menlo,monospace;font-size:.85rem;line-height:1.6;color:var(--fg);background:rgba(4,11,22,.7);border:1px solid #22d3ee;border-radius:12px;padding:10px 12px;resize:vertical;tab-size:4;white-space:pre}
.cp-row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.cp-btn{border:1px solid #22d3ee;border-radius:999px;padding:8px 18px;font-weight:800;color:#22d3ee;background:transparent;cursor:pointer;font-size:.86rem}
.cp-btn:hover{box-shadow:0 0 12px rgba(34,211,238,.35)}.cp-btn:disabled{opacity:.55;cursor:wait}
.cp-btn.go{background:linear-gradient(90deg,#22d3ee,#3b82f6);color:#031018;border-color:transparent}
.cp-out{font-family:Consolas,Menlo,monospace;font-size:.82rem;white-space:pre-wrap;background:rgba(7,20,40,.8);border:1px solid var(--line);border-radius:10px;padding:8px 12px;color:#34d399;margin:0 0 8px;min-height:1.4em}
.cp-err{color:#f87171;font-size:.84rem;line-height:1.5;margin:0 0 8px}.cp-err small{display:block;color:var(--mut);font-family:Consolas,Menlo,monospace}
.cp-t{padding:3px 0;font-size:.88rem;color:var(--mut)}.cp-t.ok{color:#34d399}.cp-t.ko{color:#f87171}
.cp-hint{border:1px solid rgba(251,191,36,.4);border-radius:10px;padding:8px 12px;font-size:.86rem;color:#fbbf24;margin:8px 0}
.cp-win{border:1px solid #34d399;border-radius:12px;padding:9px 14px;color:#34d399;font-weight:700;margin:10px 0}
.cp-intro{text-align:center;padding:40px 12px}
.cp-intro p{color:var(--mut);font-size:.92rem;line-height:1.6;margin:0 0 16px}
.cp-ls.lock{opacity:.55;cursor:default}.cp-ls.lock:hover{background:transparent}.cp-ls.lock .n{border-color:#64748b;color:#94a3b8}
.cp-sep{margin:12px 0 6px;font-size:.68rem;letter-spacing:.1em;color:#fbbf24;font-weight:800}
.cp-paid{margin-top:16px;border:1px dashed #f59e0b;border-radius:16px;padding:14px 18px;display:flex;gap:14px;align-items:center;background:rgba(245,158,11,.06)}
.cp-paid p{margin:2px 0 0;color:var(--mut);font-size:.86rem;line-height:1.5}.cp-paid b{color:#fbbf24}.cp-paid .ic{font-size:1.8rem}
@media(max-width:860px){.cp-paid{flex-direction:column;align-items:flex-start}}
@keyframes cp-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:860px){.cp-two{grid-template-columns:1fr}.cp-list{display:flex;flex-wrap:wrap;gap:6px}.cp-ls{width:auto;padding:4px}.cp-ls .tt{display:none}}
@media(prefers-reduced-motion:reduce){.cp-card{animation:none}}
`;

const LOCKED: Bi[] = [
  ["Les modules et le hasard", "Modules and randomness"],
  ["Gérer les erreurs (try / except)", "Handling errors (try / except)"],
  ["Lire et écrire des fichiers", "Reading and writing files"],
  ["Les classes et les objets", "Classes and objects"],
  ["Projet final : ton jeu complet", "Final project: your complete game"],
];

const TX = {
  FR: {
    kicker: "ATELIERS JEUNES · 9-15 ANS", locked: "🔒 COURS COMPLET · PAYANT · BIENTÔT", moreT: "Envie d'aller plus loin ?", more: "Le cours complet (modules, fichiers, classes, projet final : ton jeu complet…) sera bientôt disponible en version payante, réservée aux parents. Les 15 premières leçons restent gratuites.", soon: "BIENTÔT",
    h1a: "Les bases du ", h1b: "Python",
    lead: "Apprends les premières commandes de Python en 15 leçons, écris ton propre code et vérifie-le avec des tests automatiques.",
    intro: "Chaque leçon : une explication, un exemple, puis un exercice où tu écris ton code. Un clic sur « Vérifier » lance des tests pour savoir si c'est juste. Ta progression est gardée sur cet appareil. Le premier lancement charge Python (environ 10 Mo).",
    start: "▶ Commencer le cours", loading: "Chargement de Python…", err: "Impossible de charger Python. Vérifie ta connexion internet et réessaie.",
    progress: "leçons réussies", lesson: "LEÇON", of: "sur", example: "Exemple", tryEx: "▶ Essayer l'exemple", task: "🎯 À toi :", editor: "Ton code",
    run: "▶ Exécuter", check: "✔ Vérifier mon code", hintB: "💡 Indice", solB: "👀 Voir la solution", reset: "↺ Recommencer", out: "Résultat", tests: "Tests",
    ok: "🎉 Bravo, leçon réussie !", next: "Leçon suivante →", end: "🏆 Félicitations, tu as terminé les 15 leçons ! Tu peux maintenant créer tes propres jeux en Python.", games: "🎮 Voir les jeux", other: "← Ateliers jeunes",
    noOut: "(rien n'est affiché : utilise print() pour afficher un résultat)", errIntro: "Il y a une erreur dans ton code :",
    e: { name: "Un nom n'existe pas : vérifie l'orthographe ou crée la variable avant de l'utiliser.", syntax: "Erreur d'écriture : regarde les deux-points, les guillemets, les parenthèses et les espaces au début des lignes.", type: "Tu mélanges des types différents (par exemple un texte et un nombre).", zero: "On ne peut pas diviser par zéro.", loop: "Ton programme ne s'arrête jamais : vérifie ta boucle.", indent: "Problème d'espaces au début d'une ligne (indentation) : le code d'un if, for, while ou def doit être décalé de 4 espaces." },
  },
  EN: {
    kicker: "YOUTH WORKSHOPS · AGES 9-15", locked: "🔒 FULL COURSE · PAID · COMING SOON", moreT: "Want to go further?", more: "The full course (modules, files, classes, final project: your complete game…) will soon be available as a paid version, for parents. The first 15 lessons stay free.", soon: "SOON",
    h1a: "Python ", h1b: "basics",
    lead: "Learn the first Python commands in 15 lessons, write your own code and check it with automatic tests.",
    intro: "Each lesson: an explanation, an example, then an exercise where you write your code. Click “Check” to run tests and see if it is right. Your progress is saved on this device. The first launch loads Python (about 10 MB).",
    start: "▶ Start the course", loading: "Loading Python…", err: "Could not load Python. Check your internet connection and try again.",
    progress: "lessons done", lesson: "LESSON", of: "of", example: "Example", tryEx: "▶ Try the example", task: "🎯 Your turn:", editor: "Your code",
    run: "▶ Run", check: "✔ Check my code", hintB: "💡 Hint", solB: "👀 Show the solution", reset: "↺ Start over", out: "Output", tests: "Tests",
    ok: "🎉 Well done, lesson complete!", next: "Next lesson →", end: "🏆 Congratulations, you finished all 15 lessons! You can now create your own games in Python.", games: "🎮 See the games", other: "← Youth workshops",
    noOut: "(nothing is displayed: use print() to show a result)", errIntro: "There is an error in your code:",
    e: { name: "A name does not exist: check the spelling or create the variable before using it.", syntax: "Writing error: look at colons, quotes, parentheses and the spaces at the start of lines.", type: "You are mixing different types (for example text and a number).", zero: "You cannot divide by zero.", loop: "Your program never stops: check your loop.", indent: "Spacing problem at the start of a line (indentation): the code of an if, for, while or def must be indented by 4 spaces." },
  },
} as const;

function rich(s: string) {
  return s.split("**").map((chunk, i) =>
    i % 2 === 1 ? <b key={i}>{chunk}</b> : chunk.split("~").map((c, j) => (j % 2 === 1 ? <code key={j}>{c}</code> : c)),
  );
}

function friendly(err: string, e: Record<string, string>): string {
  if (err.startsWith("Limite") || err.includes("boucle infinie")) return e.loop;
  if (err.startsWith("NameError")) return e.name;
  if (err.startsWith("IndentationError") || /indent/i.test(err)) return e.indent;
  if (err.startsWith("SyntaxError")) return e.syntax;
  if (err.startsWith("TypeError")) return e.type;
  if (err.startsWith("ZeroDivisionError")) return e.zero;
  return "";
}

type Phase = "intro" | "loading" | "play" | "error";
const KEY = "hcd-cours-python";

export default function CoursPythonPage() {
  const { lang, theme, setLang, toggleTheme } = usePrefs();
  const L = lang as Lang;
  const li = L === "FR" ? 0 : 1;
  const t = TX[L];
  const [phase, setPhase] = useState<Phase>("intro");
  const [cur, setCur] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [code, setCode] = useState("");
  const [out, setOut] = useState<{ text: string; err: string; label: string } | null>(null);
  const [res, setRes] = useState<boolean[] | null>(null);
  const [fails, setFails] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSol, setShowSol] = useState(false);
  const fns = useRef<{ lancer: PyFn; verifier: PyFn } | null>(null);
  const loaded = useRef(false);

  useEffect(() => { document.title = lang === "FR" ? "Les bases du Python — cours interactif | HCD" : "Python basics — interactive course | HCD"; }, [lang]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const o = JSON.parse(raw) as { done?: number[]; last?: number };
        if (Array.isArray(o.done)) setDone(o.done.filter((n) => Number.isInteger(n) && n >= 0 && n < 15));
        if (typeof o.last === "number" && o.last >= 0 && o.last < 15) setCur(o.last);
      }
    } catch { /* stockage indisponible */ }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify({ done, last: cur })); } catch { /* rien */ }
  }, [done, cur]);

  useEffect(() => { setCode(LESSONS[cur].start[li]); setOut(null); setRes(null); setFails(0); setShowHint(false); setShowSol(false); }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps

  function toArr(r: unknown): unknown[] {
    const p = r as { toJs: () => unknown[]; destroy: () => void };
    const v = p.toJs(); p.destroy(); return v;
  }

  function runCode(src: string, label: string) {
    if (!fns.current) return;
    const [text, err] = toArr(fns.current.lancer(src, LESSONS[cur].pre)) as [string, string];
    setOut({ text, err, label });
  }

  function check() {
    if (!fns.current) return;
    runCode(code, t.out);
    const r = toArr(fns.current.verifier(cur + 1, code)) as boolean[];
    setRes(r);
    if (r.every(Boolean)) {
      setDone((d) => (d.includes(cur) ? d : [...d, cur]));
    } else {
      setFails((f) => f + 1);
    }
  }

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
      p.runPython(PY);
      fns.current = { lancer: p.globals.get("lancer"), verifier: p.globals.get("verifier") };
      setPhase("play");
    } catch {
      setPhase("error");
    }
  }

  function onKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.currentTarget; const s = el.selectionStart; const en = el.selectionEnd;
      const v = el.value.slice(0, s) + "    " + el.value.slice(en);
      setCode(v);
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = s + 4; });
    }
  }

  const lesson = LESSONS[cur];
  const passed = res !== null && res.every(Boolean);
  const pct = Math.round((done.length / 15) * 100);

  return (
    <SiteShell active="" lang={lang} theme={theme} onLang={setLang} onTheme={toggleTheme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main>
        <section className="st-hero">
          <p className="st-kick cp-k">{t.kicker}</p>
          <h1>{t.h1a}<em>{t.h1b}</em></h1>
          <p className="st-lead">{t.lead}</p>
        </section>
        {phase !== "play" && (
          <div className="st-card cp-card" style={{ marginBottom: 30 }}>
            <div className="cp-intro">
              <p>{t.intro}</p>
              <button type="button" className="cp-btn go" disabled={phase === "loading"} onClick={start}>{phase === "loading" ? t.loading : t.start}</button>
              {phase === "error" && <p style={{ color: "#f87171", marginTop: 14 }}>{t.err}</p>}
            </div>
          </div>
        )}
        {phase === "play" && (
          <div className="cp-two">
            <div className="st-card cp-card">
              <span className="cp-pill a">★ {done.length} / 15 {t.progress}</span>
              <div className="cp-bar"><i style={{ width: pct + "%" }} /></div>
              <div className="cp-list">
                {LESSONS.map((l, i) => (
                  <button key={i} type="button" className={"cp-ls" + (done.includes(i) ? " done" : "") + (cur === i ? " cur" : "")} onClick={() => setCur(i)} aria-label={l.t[li]}>
                    <span className="n">{done.includes(i) ? "✓" : i + 1}</span><span className="tt">{l.t[li]}</span>
                  </button>
                ))}
              </div>
              <div className="cp-sep">{t.locked}</div>
              <div className="cp-list">
                {LOCKED.map((l, i) => (
                  <div key={i} className="cp-ls lock" aria-disabled="true"><span className="n">{16 + i}</span><span className="tt">{l[li]}</span></div>
                ))}
              </div>
            </div>
            <div className="st-card cp-card">
              <span className="cp-pill">{t.lesson} {cur + 1} {t.of} 15</span>
              <h2 className="cp-h2">{lesson.t[li]}</h2>
              <p className="cp-p">{rich(lesson.x[li])}</p>
              <p className="cp-p" style={{ margin: "0 0 4px", fontWeight: 700, color: "var(--fg)" }}>{t.example}</p>
              <pre className="cp-code">{lesson.ex}</pre>
              <div className="cp-row" style={{ marginTop: 0 }}>
                <button type="button" className="cp-btn" onClick={() => runCode(lesson.ex, t.example)}>{t.tryEx}</button>
              </div>
              <div className="cp-task"><b>{t.task}</b> {rich(lesson.task[li])}</div>
              <textarea className="cp-ed" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={onKey} spellCheck={false}
                autoCapitalize="off" autoCorrect="off" aria-label={t.editor} rows={Math.max(7, code.split("\n").length + 1)} />
              <div className="cp-row">
                <button type="button" className="cp-btn go" onClick={() => runCode(code, t.out)}>{t.run}</button>
                <button type="button" className="cp-btn" onClick={check}>{t.check}</button>
                <button type="button" className="cp-btn" onClick={() => setShowHint(true)}>{t.hintB}</button>
                {fails >= 2 && <button type="button" className="cp-btn" onClick={() => setShowSol(true)}>{t.solB}</button>}
                <button type="button" className="cp-btn" onClick={() => { setCode(lesson.start[li]); setOut(null); setRes(null); }}>{t.reset}</button>
              </div>
              {showHint && <div className="cp-hint">{t.hintB} : {lesson.hint[li]}</div>}
              {showSol && <pre className="cp-code">{lesson.sol}</pre>}
              {out && (
                <>
                  <p className="cp-p" style={{ margin: "0 0 4px", fontWeight: 700, color: "var(--fg)" }}>{out.label}</p>
                  <pre className="cp-out">{out.text || (out.err ? "" : t.noOut)}</pre>
                  {out.err && <div className="cp-err">{t.errIntro} {friendly(out.err, t.e)}<small>{out.err}</small></div>}
                </>
              )}
              {res && (
                <div style={{ marginTop: 6 }}>
                  <p className="cp-p" style={{ margin: "0 0 2px", fontWeight: 700, color: "var(--fg)" }}>{t.tests}</p>
                  {lesson.tl.map((lab, i) => <div key={i} className={"cp-t " + (res[i] ? "ok" : "ko")}>{res[i] ? "✓" : "✗"} {lab[li]}</div>)}
                </div>
              )}
              {passed && (
                <>
                  <div className="cp-win">{done.length === 15 ? t.end : t.ok}</div>
                  <div className="cp-row">
                    {cur < 14 && <button type="button" className="cp-btn go" onClick={() => setCur(cur + 1)}>{t.next}</button>}
                    {done.length === 15 && <a className="cp-btn go" style={{ textDecoration: "none" }} href="/jeu">{t.games}</a>}
                  </div>
                </>
              )}
              <div className="cp-row"><a className="cp-pill" href="/ateliers-jeunes">{t.other}</a></div>
              <div className="cp-paid"><span className="ic">🔒</span><div><b>{t.moreT}</b><p>{t.more}</p></div><span className="cp-pill a">{t.soon}</span></div>
            </div>
          </div>
        )}
      </main>
    </SiteShell>
  );
}
