import { useEffect, useState } from 'react';
import { Animated, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font, verdictTint } from '../theme';
import { CheckResult } from '../types/verdict';
import { GlassCard } from './Glass';
import { VerdictBadge } from './VerdictBadge';

function FadeIn({ delay, children }: { delay: number; children: React.ReactNode }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.spring(v, { toValue: 1, delay, useNativeDriver: true, damping: 16, stiffness: 140 }).start();
  }, [v, delay]);
  return (
    <Animated.View
      style={{
        opacity: v,
        transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }],
      }}
    >
      {children}
    </Animated.View>
  );
}

export function ResultView({ result }: { result: CheckResult }) {
  return (
    <View style={styles.list}>
      <FadeIn delay={0}>
        <GlassCard tint={verdictTint[result.overall]} intensity={55}>
          <Text style={styles.label}>Verdict global</Text>
          <VerdictBadge verdict={result.overall} large />
          {result.transcript ? (
            <Text style={styles.transcript} numberOfLines={3}>
              « {result.transcript} »
            </Text>
          ) : null}
        </GlassCard>
      </FadeIn>

      {result.claims.map((claim, i) => (
        <FadeIn key={`${i}-${claim.text}`} delay={120 * (i + 1)}>
          <GlassCard tint={verdictTint[claim.verdict]}>
            <VerdictBadge verdict={claim.verdict} />
            <Text style={styles.claim}>{claim.text}</Text>
            <Text style={styles.explanation}>{claim.explanation}</Text>
            {claim.sources.map((s) => (
              <Pressable key={s.url} onPress={() => Linking.openURL(s.url)} hitSlop={8}>
                <Text style={styles.source}>
                  ↗ {s.title}
                </Text>
              </Pressable>
            ))}
          </GlassCard>
        </FadeIn>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 14 },
  label: { ...font.small, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 1.2 },
  transcript: { ...font.body, color: colors.textMuted, fontStyle: 'italic' },
  claim: { ...font.h2, color: colors.text },
  explanation: { ...font.body, color: colors.textMuted, lineHeight: 22 },
  source: { ...font.small, color: colors.text, textDecorationLine: 'underline' },
});
