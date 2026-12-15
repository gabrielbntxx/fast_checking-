import { StyleSheet, Text, View } from 'react-native';
import { font, radius } from '../theme';
import { Verdict, VERDICT_STYLE } from '../types/verdict';

export function VerdictBadge({ verdict, large = false }: { verdict: Verdict; large?: boolean }) {
  const { color, label } = VERDICT_STYLE[verdict];
  return (
    <View style={[styles.badge, large && styles.large, { backgroundColor: color, shadowColor: color }]}>
      <View style={styles.dot} />
      <Text style={[styles.text, large && styles.largeText]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    shadowOpacity: 0.6,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
  large: { paddingHorizontal: 16, paddingVertical: 9 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.9)' },
  text: { ...font.small, color: '#FFFFFF' },
  largeText: { fontSize: 16 },
});
