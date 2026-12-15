# VENDREDI · Git et CI/CD · Livraison reproductible

[Programme de la semaine](../README.md) · [Plan HackerRank](../../../HACKERRANK.md)

Travaille dans un dépôt Git temporaire distinct de DevOpswithlove. Conserve uniquement tes scripts et tes données fictives dans ce dossier.

## 1. Détecter les services modifiés · Intermédiaire

Crée `changes.sh` dans ce dossier.

Reçois deux identifiants de commits en arguments. Entre les deux états, liste les noms distincts des services dont au moins un fichier sous `services/<nom>/` a été ajouté, modifié ou supprimé. Affiche un nom par ligne en ordre ASCII ou `NONE` si aucun service ne change. Teste un fichier supprimé, deux fichiers du même service et un changement limité à `docs/`.

## 2. Bloquer une livraison incomplète · Avancé

Crée `gate.py` dans ce dossier.

Lis un tableau JSON sur l’entrée standard. Chaque objet contient `service`, `tests` et `image`, les deux derniers champs étant des booléens. Un service est livrable si les deux valent vrai. Les noms sont uniques. Affiche les services bloqués, un par ligne par nom croissant, et termine avec le code 1. Si tous passent, affiche `READY` et termine avec 0. Si le tableau est vide, affiche `EMPTY` et termine avec 2. Vérifie à la fois la sortie et le code de retour.

## Question d’entretien

Un pipeline est vert alors qu’une image manque. Que vérifierais-tu en premier dans les étapes de livraison ?
