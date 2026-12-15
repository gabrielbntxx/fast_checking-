import { Hono } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { HTTPException } from 'hono/http-exception';
import { mockCheckResult } from './mock.ts';
import type { ApiError, CheckResult } from './types.ts';

export const MAX_AUDIO_BYTES = 25 * 1024 * 1024; // 25 Mo
export const MAX_AUDIO_SECONDS = 90;

const ACCEPTED_AUDIO_TYPES = new Set([
  'audio/mp4',
  'audio/m4a',
  'audio/x-m4a',
  'audio/wav',
  'audio/x-wav',
  'audio/wave',
]);
const ACCEPTED_EXTENSIONS = ['.m4a', '.mp4', '.wav'];

function isAcceptedAudio(file: File): boolean {
  if (ACCEPTED_AUDIO_TYPES.has(file.type)) return true;
  // Certains clients envoient application/octet-stream : on regarde alors l'extension.
  const name = file.name.toLowerCase();
  return ACCEPTED_EXTENSIONS.some((ext) => name.endsWith(ext));
}

function fail(status: 400 | 422 | 500, message: string): never {
  throw new HTTPException(status, { message });
}

export const app = new Hono();

app.get('/health', (c) => c.json({ ok: true }));

app.post(
  '/check',
  bodyLimit({
    // Marge pour les en-têtes multipart en plus du fichier.
    maxSize: MAX_AUDIO_BYTES + 1024 * 1024,
    onError: (c) => c.json<ApiError>({ error: 'Le fichier audio dépasse 25 Mo.' }, 400),
  }),
  async (c) => {
    const contentType = c.req.header('content-type') ?? '';
    if (!contentType.startsWith('multipart/form-data')) {
      fail(400, 'La requête doit être envoyée en multipart/form-data avec un champ « audio ».');
    }

    const body = await c.req.parseBody();
    const audio = body['audio'];
    if (!(audio instanceof File) || audio.size === 0) {
      fail(400, 'Le fichier audio est manquant (champ « audio »).');
    }
    if (audio.size > MAX_AUDIO_BYTES) {
      fail(400, 'Le fichier audio dépasse 25 Mo.');
    }
    if (!isAcceptedAudio(audio)) {
      fail(400, 'Format audio non accepté : envoie un fichier .m4a (audio/mp4) ou .wav (audio/wav).');
    }

    const lang = typeof body['lang'] === 'string' && body['lang'].trim() !== '' ? body['lang'].trim() : 'fr';
    void lang; // Utilisé à partir de l'étape 2 (transcription).

    // Étape 1 : résultat factice. La durée max (90 s) sera contrôlée à l'étape 2.
    return c.json<CheckResult>(mockCheckResult());
  },
);

app.notFound((c) => c.json<ApiError>({ error: 'Route introuvable.' }, 404));

app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return c.json<ApiError>({ error: err.message }, err.status);
  }
  console.error(err);
  return c.json<ApiError>({ error: 'Erreur interne du serveur.' }, 500);
});
