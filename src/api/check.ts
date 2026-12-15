import { CheckError, CheckResult } from '../types/verdict';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

/**
 * Envoie un fichier audio au serveur et renvoie le verdict.
 * @param fileUri chemin local du fichier (file://...)
 */
export async function checkAudio(
  fileUri: string,
  mimeType: 'audio/mp4' | 'audio/wav' = 'audio/mp4',
  lang = 'fr',
): Promise<CheckResult> {
  if (!API_URL) {
    throw new Error("EXPO_PUBLIC_API_URL n'est pas défini dans le fichier .env");
  }

  const form = new FormData();
  // Format attendu par React Native pour envoyer un fichier en multipart.
  form.append('audio', {
    uri: fileUri,
    name: mimeType === 'audio/wav' ? 'audio.wav' : 'audio.m4a',
    type: mimeType,
  } as unknown as Blob);
  form.append('lang', lang);

  const res = await fetch(`${API_URL}/check`, { method: 'POST', body: form });
  const data = (await res.json()) as CheckResult | CheckError;

  if (!res.ok || 'error' in data) {
    throw new Error('error' in data ? data.error : `Erreur serveur (${res.status})`);
  }
  return data;
}

export async function checkHealth(): Promise<boolean> {
  if (!API_URL) return false;
  try {
    const res = await fetch(`${API_URL}/health`);
    return res.ok;
  } catch {
    return false;
  }
}
