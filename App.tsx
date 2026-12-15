import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { VerdictBadge } from './src/components/VerdictBadge';
import { Claim } from './src/types/verdict';

// Données factices en attendant le serveur (voir docs/ARCHITECTURE.md).
const DEMO_CLAIMS: Claim[] = [
  {
    text: "La tour Eiffel mesure environ 330 mètres.",
    verdict: 'true',
    explanation: "Hauteur officielle avec antennes : environ 330 m.",
    sources: [{ title: 'toureiffel.paris', url: 'https://www.toureiffel.paris' }],
  },
  {
    text: "C'est le plus beau monument du monde.",
    verdict: 'opinion',
    explanation: 'Avis personnel, impossible à vérifier.',
    sources: [],
  },
  {
    text: 'La tour Eiffel a été construite en 1950.',
    verdict: 'false',
    explanation: 'Elle a été achevée en 1889 pour l’Exposition universelle.',
    sources: [{ title: 'toureiffel.paris', url: 'https://www.toureiffel.paris' }],
  },
];

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Fast Checking</Text>
      <Text style={styles.subtitle}>Exemple de résultat (données factices)</Text>
      {DEMO_CLAIMS.map((claim) => (
        <View key={claim.text} style={styles.card}>
          <VerdictBadge verdict={claim.verdict} />
          <Text style={styles.claim}>{claim.text}</Text>
          <Text style={styles.explanation}>{claim.explanation}</Text>
        </View>
      ))}
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 72, gap: 16, backgroundColor: '#F9FAFB' },
  title: { fontSize: 28, fontWeight: '800' },
  subtitle: { color: '#6B7280' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, gap: 8 },
  claim: { fontSize: 16, fontWeight: '600' },
  explanation: { color: '#374151' },
});
