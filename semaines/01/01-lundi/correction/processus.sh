#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C

# comm affiche le nom du processus sans ses arguments.
# Tri numérique sur le RSS décroissant, puis sur le PID croissant.
ps -eo pid=,rss=,comm= |
    sort -k2,2nr -k1,1n |
    awk 'NR <= 5 {
        sub(/^[[:space:]]+/, "")
        sub(/[[:space:]]+/, " ")
        print
    }'
