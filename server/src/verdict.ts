import type { Claim, Verdict } from './types.ts';

/**
 * Règle non négociable : un verdict vert ou rouge sans source devient gris.
 */
export function enforceSourceRule(claim: Claim): Claim {
  if (claim.verdict !== 'opinion' && claim.sources.length === 0) {
    return { ...claim, verdict: 'opinion' };
  }
  return claim;
}

/**
 * false si au moins une affirmation fausse, sinon true si au moins une vraie, sinon opinion.
 */
export function computeOverall(claims: Claim[]): Verdict {
  if (claims.some((c) => c.verdict === 'false')) return 'false';
  if (claims.some((c) => c.verdict === 'true')) return 'true';
  return 'opinion';
}
