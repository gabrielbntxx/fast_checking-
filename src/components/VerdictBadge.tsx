import { StyleSheet, Text, View } from 'react-native';
import { Verdict, VERDICT_STYLE } from '../types/verdict';

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const { color, label } = VERDICT_STYLE[verdict];
  return (
    <View style={[styles.badge, { backgroundColor: color }]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
