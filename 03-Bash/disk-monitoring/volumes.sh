#!/usr/bin/env bash
set -euo pipefail

# Lire chaque volume dans l’ordre reçu, y compris ceux exactement à 80 %.
awk '
    NF == 2 && $2 >= 80 {
        print $1, $2
        alerte = 1
    }
    END {
        if (!alerte) print "OK"
    }
'
# NF==2 Sélectionner la deuxième ligne 
# $1	Premier champ
# $2	Deuxième champ
# $3	Troisième champ
# $5	Cinquième champ
# print	Afficher