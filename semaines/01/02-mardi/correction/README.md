# Mardi · Correction Bash

[Énoncé](../README.md) · [Volumes](volumes.sh) · [Erreurs HTTP](erreurs.sh)

## Tester dans le terminal Linux

Depuis ce dossier, exécute les tests suivants.

```bash
printf 'root 79\n\ndata 80\nbackup 100\n' | bash volumes.sh
bash volumes.sh < /dev/null
```

La première commande affiche les lignes suivantes. La seconde affiche `OK`.

```text
data 80
backup 100
```

```bash
printf 'web 500\napi 599\nweb 503\ncache 502\nzoo 500\nAPI 503\napi 500 extra\n' | bash erreurs.sh
printf 'api 499\nweb 600\n' | bash erreurs.sh
```

La première commande affiche ce classement. La seconde affiche `NONE`.

```text
web 2
api 1
cache 1
```

## Réponse d’entretien

« Je vérifie le code de retour du contrôle et celui de la collecte. Si la lecture réussit sans alerte, le contrôle renvoie 0 et affiche OK. Si la source est illisible, je renvoie un code non nul et j’écris la cause sur la sortie d’erreur. Dans un pipeline Bash, j’active pipefail pour détecter aussi l’échec d’une commande en amont. Un flux vide à lui seul ne prouve pas que la collecte a réussi. »
