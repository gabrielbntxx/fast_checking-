import { Verdict } from './types/verdict';

// Direction de design « Aurora » : fond sombre vivant, verre teinté par le verdict.
export const colors = {
  bg: '#07070C',
  text: '#F5F5F7',
  textMuted: 'rgba(245,245,247,0.62)',
  glassBorder: 'rgba(255,255,255,0.18)',
  glassHighlight: 'rgba(255,255,255,0.22)',
  glassFill: 'rgba(255,255,255,0.06)',
  aurora: ['#7C3AED', '#2563EB', '#DB2777', '#0EA5E9'] as const,
};

/** Teinte légère du verre selon le verdict. */
export const verdictTint: Record<Verdict, string> = {
  true: 'rgba(22,163,74,0.22)',
  opinion: 'rgba(107,114,128,0.22)',
  false: 'rgba(220,38,38,0.24)',
};

export const radius = {
  card: 28,
  pill: 999,
};

export const font = {
  title: { fontSize: 40, fontWeight: '800' as const, letterSpacing: -1 },
  h2: { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.3 },
  body: { fontSize: 16, fontWeight: '500' as const },
  small: { fontSize: 13, fontWeight: '600' as const },
};
