// Envoie un fichier audio à POST /check et affiche le résultat.
// Usage : npm run test:check [-- chemin/vers/audio.m4a]
// Par défaut : fixtures/exemple.m4a, ou un court silence .wav généré si le fichier n'existe pas.

import { existsSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';

const baseUrl = process.env.CHECK_URL ?? `http://localhost:${process.env.PORT ?? 8787}`;
const path = process.argv[2] ?? 'fixtures/exemple.m4a';

function silentWav(seconds: number, sampleRate = 16000): Buffer {
  const dataSize = seconds * sampleRate * 2;
  const buf = Buffer.alloc(44 + dataSize);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);
  return buf;
}

let file: File;
if (existsSync(path)) {
  const type = path.endsWith('.wav') ? 'audio/wav' : 'audio/mp4';
  file = new File([readFileSync(path)], basename(path), { type });
  console.log(`Envoi de ${path}…`);
} else {
  file = new File([silentWav(1)], 'silence.wav', { type: 'audio/wav' });
  console.log(`${path} introuvable : envoi d'une seconde de silence (silence.wav)…`);
}

const form = new FormData();
form.append('audio', file);
form.append('lang', 'fr');

const started = Date.now();
const res = await fetch(`${baseUrl}/check`, { method: 'POST', body: form });
const body: unknown = await res.json();
console.log(`HTTP ${res.status} en ${Date.now() - started} ms`);
console.log(JSON.stringify(body, null, 2));
if (!res.ok) process.exitCode = 1;
