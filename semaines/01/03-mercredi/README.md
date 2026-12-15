# MERCREDI · Examen blanc · Bash et Python

[Programme de la semaine](../README.md) · [Plan HackerRank](../../../HACKERRANK.md)

Réalise les deux épreuves sans aide. Lis sur l’entrée standard, sans invite ni sortie de débogage. Prépare tes propres tests avant de relire tes scripts.

## 1. Vérifier une livraison · Intermédiaire

Crée `release.sh` dans ce dossier.

Chaque ligne non vide contient `étape état`. Les étapes attendues sont `build`, `test` et `deploy`. Les états possibles sont `PASS` et `FAIL`. Seule la dernière occurrence d’une étape compte. Ignore toute autre étape. Affiche `READY` si les trois étapes sont présentes et réussies. Sinon, affiche les étapes manquantes ou en échec sur une seule ligne, séparées par un espace, dans l’ordre build, test, deploy. Teste une relance réussie, une étape absente et un flux vide.

## 2. Trouver la plus longue panne · Avancé

Crée `panne.py` dans ce dossier.

La première ligne contient N, de 0 à 200 000. Les N lignes suivantes contiennent chacune `UP` ou `DOWN`, dans l’ordre de mesure. Affiche `début longueur` pour la plus longue suite consécutive de DOWN, en numérotant les mesures à partir de 1. En cas d’égalité, retiens la première suite. En l’absence de panne, affiche `0 0`. Teste une panne qui se termine à la dernière mesure et deux pannes de même longueur.

## Question d’entretien

How would you prove that your program handles the last outage correctly?
