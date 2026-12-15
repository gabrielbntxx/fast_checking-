# Fast Checking — règles pour Claude

Lis aussi `AGENTS.md` (règles Expo : versions, Expo Router, EAS). Ce fichier-ci donne les règles propres au projet.

## Le produit
Appli mobile qui dit à un utilisateur si l'info d'une vidéo TikTok est vraie ou fausse.
L'utilisateur **partage** la vidéo TikTok vers l'appli (bouton « Partager » de TikTok), et l'appli renvoie un verdict par affirmation :

| Verdict | Couleur | Sens |
|---|---|---|
| `true` | vert `#16A34A` | Affirmation vérifiée et confirmée par des sources fiables |
| `opinion` | gris `#6B7280` | Avis personnel, opinion ou affirmation invérifiable |
| `false` | rouge `#DC2626` | Affirmation contredite par des sources fiables |

Le type de référence est dans `src/types/verdict.ts`. Ne crée pas d'autres couleurs ni d'autres verdicts sans accord des deux devs.

## Règles produit (non négociables)
- **Chaque verdict vert ou rouge cite au moins une source** (URL + nom du site). Pas de source = gris.
- En cas de doute, **gris**, jamais vert ou rouge « au feeling ». Un faux verdict détruit la confiance dans l'appli.
- On juge des **affirmations**, pas des personnes : pas de verdict sur le créateur de la vidéo.
- Toutes les clés d'API (LLM, recherche web, transcription) restent **côté serveur**. Jamais dans le code de l'appli ni dans un fichier commité. Utiliser `.env` (ignoré par git).

## Design (appli)
- Moderne et épuré : mode sombre d'abord, coins très arrondis, beaucoup d'espace, animations douces.
- La bulle flottante et le popup par-dessus TikTok sont en **liquid glass** : verre transparent flouté, fin liseré clair, léger reflet, ombre douce. La vidéo TikTok doit rester visible derrière.
- Les seules couleurs fortes sont celles des verdicts (vert, gris, rouge) ; tout le reste est neutre.
- Expérience : l'utilisateur ne quitte jamais TikTok. Un geste pour lancer, un popup pour le verdict.

## Architecture
Voir `docs/ARCHITECTURE.md`. En résumé :
- `src/` : appli Expo (React Native + TypeScript)
- `server/` : backend (à créer) qui récupère la vidéo, extrait les affirmations et les vérifie

## Travail à deux (deux devs, deux Claude)
- Ne jamais commiter directement sur `main`. Une branche par tâche : `feat/...`, `fix/...`.
- `git pull` (ou `git fetch` + rebase) au début de chaque session.
- Avant de toucher un fichier, vérifier dans les Issues GitHub que l'autre dev n'est pas dessus.
- Petites Pull Requests, relues par l'autre dev avant merge.
- Messages de commit en français, à l'impératif : « Ajoute l'écran de résultat ».
- Si tu changes une règle de ce fichier, dis-le explicitement dans la PR.

## Avant de dire qu'une tâche est finie
```bash
npx tsc --noEmit
npx expo lint
```
