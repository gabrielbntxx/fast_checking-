import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { checkAudio, checkHealth } from '../api/check';
import { AuroraBackground } from '../components/AuroraBackground';
import { GlassCard, GlassRoot } from '../components/Glass';
import { ResultView } from '../components/ResultView';
import { DEMO_RESULT } from '../demo';
import { colors, font, radius } from '../theme';
import { CheckResult } from '../types/verdict';

type ServerState = 'checking' | 'online' | 'offline';

function PressableScale({ onPress, disabled, children, style }: {
  onPress: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  style?: object;
}) {
  const [scale] = useState(() => new Animated.Value(1));
  const to = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  return (
    <Pressable onPress={onPress} disabled={disabled} onPressIn={() => to(0.96)} onPressOut={() => to(1)}>
      <Animated.View style={[style, { transform: [{ scale }], opacity: disabled ? 0.6 : 1 }]}>{children}</Animated.View>
    </Pressable>
  );
}

export default function Home() {
  const insets = useSafeAreaInsets();
  const [server, setServer] = useState<ServerState>('checking');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkHealth().then((ok) => setServer(ok ? 'online' : 'offline'));
  }, []);

  async function runTest() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const [asset] = await Asset.loadAsync(require('../../assets/test-audio.wav'));
      if (!asset.localUri) throw new Error("Fichier audio d'exemple introuvable");
      setResult(await checkAudio(asset.localUri, 'audio/wav'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  }

  const serverLabel = { checking: 'Connexion au serveur…', online: 'Serveur connecté', offline: 'Serveur hors ligne' }[server];
  const serverColor = { checking: colors.textMuted, online: '#16A34A', offline: '#DC2626' }[server];

  return (
    <GlassRoot background={<AuroraBackground />}>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Fast{'\n'}Checking</Text>
          <Text style={styles.subtitle}>Vrai, faux ou simple avis ? Vérifie ce que tu regardes sur TikTok.</Text>
          <View style={styles.status}>
            <View style={[styles.statusDot, { backgroundColor: serverColor }]} />
            <Text style={styles.statusText}>{serverLabel}</Text>
          </View>
        </View>

        <View style={styles.legend}>
          <GlassCard intensity={30} style={styles.legendCard}>
            <Text style={styles.legendRow}><Text style={{ color: '#16A34A' }}>●</Text>  Vrai, sources à l’appui</Text>
            <Text style={styles.legendRow}><Text style={{ color: '#9CA3AF' }}>●</Text>  Avis ou invérifiable</Text>
            <Text style={styles.legendRow}><Text style={{ color: '#DC2626' }}>●</Text>  Faux, sources à l’appui</Text>
          </GlassCard>
        </View>

        <PressableScale onPress={runTest} disabled={loading} style={styles.primary}>
          {loading ? <ActivityIndicator color={colors.bg} /> : <Text style={styles.primaryText}>Tester avec le serveur</Text>}
        </PressableScale>

        <PressableScale onPress={() => { setError(null); setResult(DEMO_RESULT); }} style={styles.secondary}>
          <Text style={styles.secondaryText}>Voir un exemple</Text>
        </PressableScale>

        {error ? (
          <GlassCard tint="rgba(220,38,38,0.18)">
            <Text style={styles.errorTitle}>Oups</Text>
            <Text style={styles.errorText}>{error}</Text>
          </GlassCard>
        ) : null}

        {result ? <ResultView result={result} /> : null}
      </ScrollView>
    </GlassRoot>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 22, gap: 18 },
  header: { gap: 12, marginBottom: 8 },
  title: { ...font.title, color: colors.text, lineHeight: 42 },
  subtitle: { ...font.body, color: colors.textMuted, lineHeight: 22, maxWidth: 320 },
  status: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { ...font.small, color: colors.textMuted },
  legend: {},
  legendCard: {},
  legendRow: { ...font.body, color: colors.text },
  primary: {
    backgroundColor: colors.text,
    borderRadius: radius.pill,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryText: { ...font.body, fontWeight: '700', color: colors.bg },
  secondary: {
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  secondaryText: { ...font.body, fontWeight: '600', color: colors.text },
  errorTitle: { ...font.h2, color: colors.text },
  errorText: { ...font.body, color: colors.textMuted },
});
