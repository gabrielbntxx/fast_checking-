import type { CheckResult, Claim } from './types.ts';
import { computeOverall, enforceSourceRule } from './verdict.ts';

// Résultat factice en attendant la vraie chaîne transcription → extraction → vérification.

const MOCK_TRANSCRIPT =
  "La tour Eiffel mesure environ 330 mètres. Franchement, c'est le plus beau monument du monde. Et elle a été construite en 1950.";

const MOCK_CLAIMS: Claim[] = [
  {
    text: 'La tour Eiffel mesure environ 330 mètres.',
    verdict: 'true',
    explanation: 'Avec ses antennes, la tour Eiffel mesure environ 330 m.',
    sources: [{ title: 'toureiffel.paris', url: 'https://www.toureiffel.paris/fr/le-monument/chiffres-cles' }],
  },
  {
    text: "La tour Eiffel est le plus beau monument du monde.",
    verdict: 'opinion',
    explanation: "C'est un avis personnel, impossible à vérifier.",
    sources: [],
  },
  {
    text: 'La tour Eiffel a été construite en 1950.',
    verdict: 'false',
    explanation: "Elle a été achevée en 1889, pour l'Exposition universelle de Paris.",
    sources: [{ title: 'toureiffel.paris', url: 'https://www.toureiffel.paris/fr/le-monument/histoire' }],
  },
];

export function mockCheckResult(): CheckResult {
  const claims = MOCK_CLAIMS.map(enforceSourceRule);
  return {
    source: 'audio',
    transcript: MOCK_TRANSCRIPT,
    overall: computeOverall(claims),
    claims,
    checkedAt: new Date().toISOString(),
  };
}
