#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C

# Un relevé par exécution. Comparer les valeurs au repos et pendant le build.
date_utc=$(date -u +%FT%TZ)
cpu=$(getconf _NPROCESSORS_ONLN)
read -r charge _ < /proc/loadavg
# MemAvailable est exprimée en Kio. On conserve les Mio entiers.
memoire=$(awk '$1 == "MemAvailable:" {print int($2 / 1024)}' /proc/meminfo)
disque=$(df --output=pcent / | awk 'NR == 2 {print $1}')

# Une charge durablement supérieure au nombre de CPU mérite une vérification,
# surtout si la mémoire disponible chute en même temps.
printf '%s;%s;%s;%s;%s\n' "$date_utc" "$cpu" "$charge" "$memoire" "$disque"
