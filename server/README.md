# Serveur Fast Checking

Reçoit l'audio capté sur le téléphone, le transcrit, extrait les affirmations et les vérifie.
Contrat d'API : voir `src/types.ts` (à garder identique à celui de l'appli).

## Lancer en local
```bash
cd server
npm install
cp .env.example .env   # puis remplis les clés (inutile pour l'étape 1)
npm run dev            # http://localhost:8787
```

## Tester
```bash
curl http://localhost:8787/health          # {"ok":true}
npm run test:check                         # envoie fixtures/exemple.m4a (ou une seconde de silence)
npm run test:check -- chemin/vers/audio.m4a
npx tsc --noEmit                           # à faire passer avant chaque push
```

## Rendre le serveur accessible depuis un téléphone (test)
Le téléphone ne voit pas `localhost` de ton ordinateur : on ouvre un tunnel gratuit Cloudflare
(sans compte, l'adresse change à chaque lancement, à réserver aux tests).

1. Installer `cloudflared` une fois :
   - Mac avec Homebrew : `brew install cloudflared`
   - Sinon : télécharge le binaire sur https://github.com/cloudflare/cloudflared/releases
2. Terminal 1 : `npm run dev`
3. Terminal 2 : `npm run tunnel`. Une adresse `https://xxxx.trycloudflare.com` s'affiche.
4. Vérifie dans le navigateur du téléphone : `https://xxxx.trycloudflare.com/health` → `{"ok":true}`
5. Dans l'appli (fichier `.env` à la racine du projet) : `EXPO_PUBLIC_API_URL=https://xxxx.trycloudflare.com`,
   puis relance `npx expo start`.

Plus tard, pour une adresse fixe : hébergement simple (Railway, Render ou Fly.io), à décider ensemble car payant au-delà des offres gratuites.

## Routes
- `GET /health` → `{ "ok": true }`
- `POST /check` (`multipart/form-data`) : `audio` (.m4a `audio/mp4` ou .wav `audio/wav`, 90 s et 25 Mo max), `lang` optionnel (`fr` par défaut)
  - `200` → `CheckResult`
  - `400` audio manquant, trop lourd, trop long ou mauvais format · `422` rien d'audible ou aucune affirmation · `500` erreur interne
  - Erreurs toujours au format `{ "error": "message en français" }`

## Avancement
1. [x] Squelette + mock (résultat factice : une affirmation verte, une grise, une rouge)
2. [ ] Transcription
3. [ ] Extraction des affirmations
4. [ ] Vérification avec sources
5. [ ] Cache + limites
6. [~] Accessible depuis un téléphone (tunnel de test documenté ; hébergement à décider)
