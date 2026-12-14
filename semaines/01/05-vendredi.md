# Vendredi 18 décembre · Analyser un journal de service

[Programme de la semaine](README.md) · [Journal](README.md#journal)

**Objectif** — Compter des événements et retrouver un incident dans le temps.

## Séance de base · 1 h

1. **15 min · Logique** — Crée un petit journal fictif de huit lignes datées contenant des événements INFO, WARNING et ERROR. Prévois plusieurs erreurs à des heures différentes.
2. **35 min · Labo** — Écris un programme Python qui lit ce fichier, compte les événements par niveau et indique l’heure de la dernière erreur. Teste aussi un journal sans erreur.
3. **10 min · Entretien** — What can you conclude from an error log, and what remains uncertain? Réponds à voix haute puis note ton avancée dans le journal.

**Livrable** — `05-journal.py` et `05-exemple.log` dans le dossier de la semaine.

**Critère de réussite** — Les totaux peuvent être vérifiés sur tes données fictives. Le résultat reste compréhensible en l’absence d’erreur.

## Si tu as plus de temps

- **Deuxième heure** — Teste un fichier où les événements ne sont pas classés par heure.
- **Troisième heure** — Définis et teste le traitement des lignes incomplètes et des niveaux inconnus.
