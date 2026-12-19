#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C

# Compter uniquement les lignes valides avec un code de 500 à 599.
df -P | awk '
    NF == 2 && $1 ~ /^[a-z]+$/ && $2 ~ /^5[0-9][0-9]$/ {
        erreurs[$1]++
    }
    END {
        for (service in erreurs) print service, erreurs[service]
    }
' |
    sort -k2,2nr -k1,1 |
    awk 'NR <= 3 {print} END {if (NR == 0) print "NONE"}'
