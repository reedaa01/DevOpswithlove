# JEUDI · Python · Données et algorithmique

[Programme de la semaine](../README.md) · [Plan HackerRank](../../../HACKERRANK.md)

Traite des données fictives sur l’entrée standard. Tes scripts doivent produire exactement le format demandé.

## 1. Repérer les doublons · Intermédiaire

Crée `doublons.py` dans ce dossier.

Reçois un identifiant de déploiement par ligne jusqu’à la fin du flux. Ignore les lignes vides. Affiche une seule fois chaque identifiant répété, au moment de sa deuxième apparition, un par ligne. Respecte la casse. Affiche `NONE` si aucun doublon n’existe. Teste trois occurrences et des répétitions entrelacées.

## 2. Détecter une rafale d’erreurs · Avancé

Crée `rafale.py` dans ce dossier.

La première ligne contient deux entiers N et K, avec 0 ≤ N ≤ 200 000 et 1 ≤ K ≤ 200 000. Suivent N horodatages d’erreurs en secondes entières, un par ligne, en ordre croissant ou égal. Affiche le premier instant t où au moins K erreurs tombent dans l’intervalle inclusif [t−59, t]. Affiche `-1` si cela n’arrive jamais. Teste des erreurs simultanées et des écarts de 59 puis 60 secondes.

## Question d’entretien

Comment évoluent le temps d’exécution et la mémoire de ton deuxième programme lorsque le volume d’événements augmente ?
