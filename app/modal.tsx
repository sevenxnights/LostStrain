import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ModalScreen() {
  const theme = useColorScheme() ?? 'light';

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Session checklist
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        A quick pre-session ritual to keep your journal honest and actionable.
      </ThemedText>
      <View
        style={[
          styles.card,
          {
            borderColor: Colors[theme].border,
            backgroundColor: Colors[theme].surface,
          },
        ]}>
        {[
          'Set intention: relief, creativity, connection, or rest.',
          'Note environment: lighting, music, hydration.',
          'Pick a dose and method before lighting up.',
          'Check in at 10 and 30 minutes for onset notes.',
          'Record standout aromas and body sensations.',
        ].map((tip) => (
          <View key={tip} style={styles.row}>
            <View style={[styles.dot, { backgroundColor: Colors[theme].tint }]} />
            <Text style={[styles.tip, { color: Colors[theme].text }]}>{tip}</Text>
          </View>
        ))}
      </View>
      <Pressable style={styles.link}>
        <Link href="/" dismissTo>
          <ThemedText type="link">Back to LostStrain</ThemedText>
        </Link>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    width: '100%',
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
  tip: {
    fontSize: 15,
    fontWeight: '600',
  },
});
