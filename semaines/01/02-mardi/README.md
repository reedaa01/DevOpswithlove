# MARDI · Bash · Alertes et journaux

[Programme de la semaine](../README.md) · [Plan HackerRank](../../../HACKERRANK.md)

Les scripts lisent l’entrée standard. Seules les lignes demandées doivent apparaître sur la sortie standard.

## 1. Filtrer les volumes · Intermédiaire

Crée `volumes.sh` dans ce dossier.

Chaque ligne contient `volume pourcentage` comme `data 82`. Les noms sont sans espace. Garde dans l’ordre initial les volumes utilisés à 80 % ou plus et affiche `volume pourcentage` pour chacun. Ignore les lignes vides. Si aucun volume ne dépasse ou n’atteint le seuil, affiche `OK`. Teste 79, 80, 100 et un flux vide.

## 2. Classer les services en erreur · Avancé

Crée `erreurs.sh` dans ce dossier.

Traite jusqu’à 100 000 lignes de forme `service code_http`, par exemple `api 503`. Compte par service les codes de 500 à 599 inclus. Affiche au plus trois lignes `service nombre` par nombre décroissant, puis par nom croissant en ordre ASCII. Ignore les lignes qui ne contiennent pas exactement un nom en lettres minuscules et un code de trois chiffres. Affiche `NONE` si aucune erreur ne correspond. Teste les ex æquo et les bornes.

## Question d’entretien

Comment distinguerais-tu un contrôle réussi sans alerte d’un contrôle qui n’a pas pu lire ses données ?
