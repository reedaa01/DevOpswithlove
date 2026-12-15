# Lundi · Correction Linux

[Énoncé](../README.md) · [Relevé](releve.sh) · [Processus](processus.sh)

## Tester dans le terminal Linux

Depuis ce dossier, lance le premier relevé au repos. Relance la même commande pendant un build.

```bash
bash releve.sh
```

Exemple fictif de deux exécutions, dans l’ordre UTC, CPU en ligne, charge sur une minute, mémoire disponible en Mio et occupation de la racine.

```text
2026-12-14T09:00:00Z;2;0.18;2780;41%
2026-12-14T09:05:00Z;2;2.61;714;42%
```

Vérifie ensuite le classement depuis deux dossiers différents.

```bash
bash processus.sh
script="$PWD/processus.sh"
(cd /tmp && bash "$script")
```

Les valeurs peuvent changer. Vérifie que le RSS descend et qu’à RSS égal le plus petit PID apparaît en premier.

## Réponse d’entretien

« Je mesurerais la charge CPU et les entrées-sorties par processus pendant le prochain build, en reliant les mesures aux heures de début et de fin de chaque étape. Deux relevés ponctuels peuvent manquer un pic. Si la lenteur coïncide avec une hausse de la latence disque alors que le CPU reste disponible, je vérifierais d’abord les opérations de lecture et d’écriture de cette étape. »
