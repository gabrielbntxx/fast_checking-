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
6. [ ] Accessible depuis un téléphone
