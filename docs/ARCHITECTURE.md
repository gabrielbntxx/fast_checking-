# Architecture

## Parcours utilisateur
1. Sur TikTok, l'utilisateur appuie sur **Partager → Fast Checking**.
2. L'appli reçoit le lien de la vidéo et l'envoie au serveur.
3. Le serveur analyse la vidéo et renvoie une liste d'affirmations, chacune avec un verdict (vert / gris / rouge), une explication courte et des sources.
4. L'appli affiche un verdict global et le détail par affirmation.

> Pourquoi le partage et pas une lecture automatique de l'écran ? iOS interdit à une appli de lire ce qu'affiche une autre appli. Le bouton « Partager » marche sur iOS et Android. Une bulle flottante sur TikTok serait possible plus tard sur Android seulement.

## Schéma
```
[TikTok] --partage du lien--> [Appli Expo] --POST /check {url}--> [Serveur]
                                                                     |
                     1. Récupérer le texte de la vidéo (description, sous-titres, transcription audio)
                     2. Extraire les affirmations vérifiables (LLM)
                     3. Pour chaque affirmation : recherche web + jugement (LLM)
                     4. Renvoyer { claims: [{ text, verdict, explanation, sources }] }
                                                                     |
[Appli Expo] <-------------------- résultat JSON -------------------+
```

## Côté appli (`src/`)
- Écran d'accueil : coller un lien TikTok à la main (pratique pour tester).
- Réception d'un partage : à faire avec une extension de partage (*share extension*), qui demande un *development build* et ne tourne pas dans Expo Go.
- Écran résultat : verdict global + cartes par affirmation.
- Historique des vérifications (stockage local).

## Côté serveur (`server/`, à créer)
Options simples : **Supabase Edge Functions** ou un petit serveur **Node/TypeScript**.
- Description de la vidéo : endpoint oEmbed public de TikTok (`https://www.tiktok.com/oembed?url=...`).
- Paroles de la vidéo : transcription audio (ex. Whisper). **À vérifier :** les conditions d'utilisation de TikTok sur le téléchargement des vidéos avant de passer en production.
- Vérification : un LLM avec recherche web, avec une consigne qui impose le gris sans source fiable.
- Cache par URL : une même vidéo n'est analysée qu'une fois, ce qui économise de l'argent et donne un verdict identique pour tout le monde.

## Contrat d'API
`POST /check`
```json
{ "url": "https://www.tiktok.com/@user/video/123" }
```
Réponse : voir le type `CheckResult` dans `src/types/verdict.ts`.

## Découpage proposé entre les deux devs
| Dev A — appli | Dev B — serveur |
|---|---|
| Écran d'accueil + saisie du lien | Endpoint `/check` qui renvoie des données factices |
| Composant `VerdictBadge` + écran résultat | Récupération de la description (oEmbed) |
| Historique local | Extraction des affirmations (LLM) |
| Extension de partage (development build) | Vérification avec sources + cache |

Le contrat d'API est la frontière entre les deux : tant qu'il ne change pas, vous pouvez avancer en parallèle sans conflit.
