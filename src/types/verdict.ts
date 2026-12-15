// Contrat d'API partagé avec le serveur (voir docs/ARCHITECTURE.md).
// Ne pas modifier sans l'accord des deux devs.

export type Verdict = 'true' | 'opinion' | 'false';

export const VERDICT_STYLE: Record<Verdict, { color: string; label: string }> = {
  true: { color: '#16A34A', label: 'Vrai' },
  opinion: { color: '#6B7280', label: 'Avis / non vérifiable' },
  false: { color: '#DC2626', label: 'Faux' },
};

export type Source = {
  title: string;
  url: string;
};

export type Claim = {
  text: string;
  verdict: Verdict;
  explanation: string;
  /** Au moins une source pour un verdict vert ou rouge. */
  sources: Source[];
};

export type CheckResult = {
  source: 'audio';
  transcript: string;
  overall: Verdict;
  claims: Claim[];
  checkedAt: string; // date ISO
};

export type CheckError = {
  error: string;
};
