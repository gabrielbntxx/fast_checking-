import { z } from 'zod';

// Contrat d'API partagé avec l'appli (ne pas changer sans accord des deux devs).

export const VerdictSchema = z.enum(['true', 'opinion', 'false']);
export type Verdict = z.infer<typeof VerdictSchema>;

export const SourceSchema = z.object({
  title: z.string(),
  url: z.url(),
});
export type Source = z.infer<typeof SourceSchema>;

export const ClaimSchema = z.object({
  /** L'affirmation, reformulée courte. */
  text: z.string(),
  verdict: VerdictSchema,
  /** 1-2 phrases en français. */
  explanation: z.string(),
  /** Au moins une source si verdict = true ou false. */
  sources: z.array(SourceSchema),
});
export type Claim = z.infer<typeof ClaimSchema>;

export const CheckResultSchema = z.object({
  source: z.literal('audio'),
  transcript: z.string(),
  overall: VerdictSchema,
  claims: z.array(ClaimSchema),
  /** Date ISO. */
  checkedAt: z.string(),
});
export type CheckResult = z.infer<typeof CheckResultSchema>;

export type ApiError = { error: string };
