# LUNDI · Linux · Diagnostic et automatisation

[Programme de la semaine](../README.md) · [Plan HackerRank](../../../HACKERRANK.md)

Une VM ralentit pendant les builds. Travaille dans Kali, sans modifier les services ni les processus.

## 1. Comparer deux états · Intermédiaire

Crée `releve.sh` dans ce dossier.

Produis deux relevés, au repos puis pendant une activité normale. Chaque exécution écrit une seule ligne avec la date UTC, le nombre de processeurs logiques, la charge sur une minute, la mémoire disponible en Mio et le pourcentage utilisé sur `/`. Sépare les champs par des points-virgules. Le script doit fonctionner sans privilèges administrateur. Dans un commentaire, précise quelle variation mérite une vérification.

## 2. Identifier les processus les plus gourmands · Avancé

Crée `processus.sh` dans ce dossier.

Affiche les cinq processus visibles consommant le plus de mémoire résidente. Une ligne par processus au format `PID RSS_KiB NOM`, sans en-tête, par mémoire décroissante puis PID croissant en cas d’égalité. Affiche uniquement le nom de l’exécutable. S’il y a moins de cinq processus, affiche ceux disponibles. Vérifie l’ordre et répète le test depuis un autre dossier.

## Question d’entretien

Un collègue signale une lenteur pendant un build, mais tes deux relevés sont normaux. Quelle mesure prendrais-tu ensuite et pourquoi ?
