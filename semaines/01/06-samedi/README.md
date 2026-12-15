# SAMEDI · Simulation d’entretien · Incident de déploiement

[Programme de la semaine](../README.md) · [Plan HackerRank](../../../HACKERRANK.md)

Utilise les trois observations fictives suivantes. Chaque ligne représente une sonde distincte sur le même service.

```text
v2 200 380
v2 503 140
v2 204 500
```

## 1. Vérifier la santé d’une version · Intermédiaire

Crée `health.sh` dans ce dossier.

Lis des lignes `version code_http latence_ms` sur l’entrée standard. Une sonde réussit si le code est compris entre 200 et 299 et si la latence ne dépasse pas 500 ms. Affiche pour chaque version `version réussites total`, dans l’ordre ASCII des versions. Un flux vide ne produit aucune ligne. Teste aussi plusieurs versions et une latence exactement égale à 500 ms.

## 2. Choisir une version déployable · Avancé

Crée `decision.py` dans ce dossier.

Lis les lignes `version réussites total` du premier exercice. Les versions sont uniques et les totaux strictement positifs. Une version doit avoir au moins trois observations et au moins 95 % de réussite. Affiche le nom de la version admissible au meilleur taux, puis privilégie le plus grand total et enfin le premier nom en ordre ASCII en cas d’égalité. Affiche `HOLD` si aucune version ne convient. Teste le seuil exact, une égalité et le flux vide. Vérifie ensuite les deux programmes ensemble.

## Question d’entretien

Would you release a version with three successful checks and no other evidence?
