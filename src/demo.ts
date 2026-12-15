import { CheckResult } from './types/verdict';

// Résultat factice pour voir le design sans serveur.
export const DEMO_RESULT: CheckResult = {
  source: 'audio',
  transcript:
    "La tour Eiffel a été construite en 1950, elle mesure 330 mètres et franchement c'est le plus beau monument du monde.",
  overall: 'false',
  claims: [
    {
      text: 'La tour Eiffel a été construite en 1950.',
      verdict: 'false',
      explanation: "Elle a été achevée en 1889 pour l'Exposition universelle de Paris.",
      sources: [{ title: 'toureiffel.paris', url: 'https://www.toureiffel.paris' }],
    },
    {
      text: 'Elle mesure environ 330 mètres.',
      verdict: 'true',
      explanation: 'Sa hauteur officielle, antennes comprises, est d’environ 330 m.',
      sources: [{ title: 'toureiffel.paris', url: 'https://www.toureiffel.paris' }],
    },
    {
      text: "C'est le plus beau monument du monde.",
      verdict: 'opinion',
      explanation: 'Avis personnel, impossible à vérifier.',
      sources: [],
    },
  ],
  checkedAt: new Date().toISOString(),
};
