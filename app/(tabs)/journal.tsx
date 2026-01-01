import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { FilterPill } from '@/components/filter-pill';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { Strain, strains } from '@/constants/strains';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useJournal } from '@/providers/journal-provider';

const moodFilters = ['Relaxed', 'Focused', 'Creative', 'Social', 'Sleepy'];

export default function JournalScreen() {
  const theme = useColorScheme() ?? 'light';
  const {
    entries,
    favorites,
    stats,
    logSession,
    removeEntry,
    toggleFavorite,
    clearJournal,
  } = useJournal();

  const [selectedStrainId, setSelectedStrainId] = useState<string>(strains[0]?.id ?? '');
  const [rating, setRating] = useState('4.5');
  const [dosage, setDosage] = useState('0.25g');
  const [method, setMethod] = useState('Dry herb vaporizer');
  const [mood, setMood] = useState('Relaxed');
  const [notes, setNotes] = useState('');
  const [filterMood, setFilterMood] = useState<string | null>(null);
  const [filterStrain, setFilterStrain] = useState<string | null>(null);

  const sortedEntries = useMemo(
    () =>
      [...entries].sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      ),
    [entries]
  );

  const filteredEntries = useMemo(() => {
    return sortedEntries.filter((entry) => {
      if (filterMood && entry.mood !== filterMood) return false;
      if (filterStrain && entry.strainId !== filterStrain) return false;
      return true;
    });
  }, [filterMood, filterStrain, sortedEntries]);

  const selectedStrain = useMemo<Strain | undefined>(
    () => strains.find((strain) => strain.id === selectedStrainId),
    [selectedStrainId]
  );

  const handleLogSession = () => {
    if (!selectedStrain) return;

    const parsedRating = Number(rating) || 0;
    logSession({
      strainId: selectedStrain.id,
      strainName: selectedStrain.name,
      rating: Math.min(5, Math.max(0, parsedRating)),
      dosage,
      method,
      mood,
      notes,
      tags: [selectedStrain.category, mood],
      effects: selectedStrain.effects.mind.slice(0, 3),
    });

    setNotes('');
  };

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingBottom: 32 }]}
        showsVerticalScrollIndicator={false}>
        <ThemedView
          style={[
            styles.hero,
            {
              backgroundColor: Colors[theme].card,
              borderColor: Colors[theme].border,
            },
          ]}>
          <View style={styles.heroTopRow}>
            <View>
              <ThemedText type="title" style={styles.heroTitle}>
                Session Journal
              </ThemedText>
              <ThemedText style={styles.heroSubtitle}>
                Track effects, dosing, and favorites so you can come back to what works.
              </ThemedText>
            </View>
            <IconSymbol name="book.pages.fill" size={40} color={Colors[theme].tint} />
          </View>
          <View style={styles.heroMetrics}>
            <Metric label="Sessions" value={stats.totalSessions} theme={theme} />
            <Metric label="Unique strains" value={stats.uniqueStrains} theme={theme} />
            <Metric label="Avg rating" value={stats.averageRating} theme={theme} />
          </View>
        </ThemedView>

        <View style={styles.section}>
          <SectionHeader title="Log a session" theme={theme} />
          <View
            style={[
              styles.card,
              {
                backgroundColor: Colors[theme].surface,
                borderColor: Colors[theme].border,
              },
            ]}>
            <Text style={[styles.label, { color: Colors[theme].muted }]}>Select strain</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
              {strains.map((strain) => (
                <FilterPill
                  key={strain.id}
                  label={strain.name}
                  subtitle={`${strain.category.toUpperCase()} • ${strain.thc}% THC`}
                  active={selectedStrainId === strain.id}
                  onPress={() => setSelectedStrainId(strain.id)}
                />
              ))}
            </ScrollView>

            <View style={styles.row}>
              <Input
                label="Rating"
                value={rating}
                onChangeText={setRating}
                placeholder="1-5"
                theme={theme}
                keyboardType="numeric"
              />
              <Input
                label="Dosage"
                value={dosage}
                onChangeText={setDosage}
                placeholder="0.2g"
                theme={theme}
              />
            </View>
            <Input
              label="Method"
              value={method}
              onChangeText={setMethod}
              placeholder="Glass pipe, vaporizer, joint..."
              theme={theme}
            />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
              {moodFilters.map((option) => (
                <FilterPill
                  key={option}
                  label={option}
                  active={mood === option}
                  onPress={() => setMood(option)}
                />
              ))}
            </ScrollView>
            <Input
              label="Notes"
              value={notes}
              onChangeText={setNotes}
              placeholder="Flavor, onset time, relief level, activities..."
              theme={theme}
              multiline
            />
            <Pressable
              onPress={handleLogSession}
              style={({ pressed }) => [
                styles.primaryButton,
                { backgroundColor: Colors[theme].tint },
                pressed && styles.pressed,
              ]}>
              <Text style={styles.primaryButtonText}>Save session</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Filters" theme={theme} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
            <FilterPill
              label="All strains"
              active={!filterStrain}
              onPress={() => setFilterStrain(null)}
            />
            {strains.map((strain) => (
              <FilterPill
                key={strain.id}
                label={strain.name}
                active={filterStrain === strain.id}
                onPress={() => setFilterStrain(strain.id)}
              />
            ))}
          </ScrollView>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
            <FilterPill label="Any mood" active={!filterMood} onPress={() => setFilterMood(null)} />
            {moodFilters.map((option) => (
              <FilterPill
                key={option}
                label={option}
                active={filterMood === option}
                onPress={() => setFilterMood(option)}
              />
            ))}
          </ScrollView>
          <View style={styles.filterActions}>
            <Pressable
              onPress={clearJournal}
              style={({ pressed }) => [
                styles.secondaryButton,
                { borderColor: Colors[theme].border },
                pressed && styles.pressed,
              ]}>
              <Text style={[styles.secondaryText, { color: Colors[theme].muted }]}>Clear all</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="History" theme={theme} />
          {filteredEntries.length === 0 ? (
            <ThemedText style={{ color: Colors[theme].muted }}>
              No sessions yet. Start logging to build your personal map.
            </ThemedText>
          ) : (
            filteredEntries.map((entry) => (
              <SessionCard
                key={entry.id}
                entry={entry}
                theme={theme}
                onRemove={() => removeEntry(entry.id)}
                isFavorite={favorites.includes(entry.strainId)}
                onToggleFavorite={() => toggleFavorite(entry.strainId)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function Metric({ label, value, theme }: { label: string; value: number; theme: 'light' | 'dark' }) {
  return (
    <View
      style={[
        styles.metric,
        {
          backgroundColor: theme === 'light' ? Colors.light.surface : Colors.dark.surface,
          borderColor: Colors[theme].border,
        },
      ]}>
      <Text style={[styles.metricValue, { color: Colors[theme].text }]}>{value}</Text>
      <Text style={[styles.metricLabel, { color: Colors[theme].muted }]}>{label}</Text>
    </View>
  );
}

function SectionHeader({ title, theme }: { title: string; theme: 'light' | 'dark' }) {
  return (
    <View style={styles.sectionHeader}>
      <ThemedText type="subtitle" style={styles.sectionTitle}>
        {title}
      </ThemedText>
      <View
        style={[
          styles.sectionBadge,
          { backgroundColor: Colors[theme].card, borderColor: Colors[theme].border },
        ]}>
        <View
          style={[
            styles.sectionDot,
            { backgroundColor: Colors[theme].tint },
          ]}
        />
        <Text style={[styles.sectionBadgeText, { color: Colors[theme].muted }]}>Live</Text>
      </View>
    </View>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  theme: 'light' | 'dark';
  keyboardType?: 'default' | 'numeric';
  multiline?: boolean;
};

function Input({ label, value, onChangeText, placeholder, theme, keyboardType, multiline }: InputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={[styles.label, { color: Colors[theme].muted }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors[theme].muted}
        keyboardType={keyboardType}
        multiline={multiline}
        style={[
          styles.input,
          {
            backgroundColor: Colors[theme].surface,
            borderColor: Colors[theme].border,
            color: Colors[theme].text,
          },
          multiline && styles.multiline,
        ]}
      />
    </View>
  );
}

function SessionCard({
  entry,
  theme,
  onRemove,
  onToggleFavorite,
  isFavorite,
}: {
  entry: ReturnType<typeof useJournal>['entries'][number];
  theme: 'light' | 'dark';
  onRemove: () => void;
  onToggleFavorite: () => void;
  isFavorite: boolean;
}) {
  return (
    <View
      style={[
        styles.card,
        styles.sessionCard,
        {
          backgroundColor: Colors[theme].surface,
          borderColor: Colors[theme].border,
        },
      ]}>
      <View style={styles.sessionHeader}>
        <View style={styles.sessionTitleRow}>
          <Text style={[styles.sessionTitle, { color: Colors[theme].text }]}>
            {entry.strainName}
          </Text>
          <Pressable onPress={onToggleFavorite}>
            <IconSymbol
              name={isFavorite ? 'heart.fill' : 'heart'}
              size={20}
              color={isFavorite ? Colors[theme].tint : Colors[theme].muted}
            />
          </Pressable>
        </View>
        <Text style={[styles.timestamp, { color: Colors[theme].muted }]}>
          {new Date(entry.timestamp).toLocaleString()}
        </Text>
      </View>
      <View style={styles.metaRow}>
        <Tag label={`${entry.rating.toFixed(1)} / 5`} theme={theme} />
        <Tag label={entry.method} theme={theme} />
        <Tag label={entry.dosage} theme={theme} />
        <Tag label={entry.mood} theme={theme} />
      </View>
      {entry.notes ? (
        <Text style={[styles.notes, { color: Colors[theme].text }]}>{entry.notes}</Text>
      ) : null}
      <View style={styles.effectsRow}>
        {entry.effects.map((effect) => (
          <Tag key={effect} label={effect} theme={theme} subtle />
        ))}
      </View>
      <Pressable
        onPress={onRemove}
        style={({ pressed }) => [
          styles.secondaryButton,
          { borderColor: Colors[theme].border },
          pressed && styles.pressed,
        ]}>
        <Text style={[styles.secondaryText, { color: Colors[theme].muted }]}>Remove</Text>
      </Pressable>
    </View>
  );
}

function Tag({
  label,
  theme,
  subtle,
}: {
  label: string;
  theme: 'light' | 'dark';
  subtle?: boolean;
}) {
  return (
    <View
      style={[
        styles.tag,
        {
          backgroundColor: subtle ? Colors[theme].card : Colors[theme].accent,
          borderColor: Colors[theme].border,
        },
      ]}>
      <Text style={[styles.tagText, { color: Colors[theme].muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    padding: 20,
    gap: 18,
  },
  hero: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    gap: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
  },
  heroSubtitle: {
    marginTop: 6,
    lineHeight: 20,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroMetrics: {
    flexDirection: 'row',
    gap: 10,
  },
  metric: {
    flex: 1,
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    gap: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  sectionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  sectionBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  sectionDot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  row: {
    marginHorizontal: -6,
    paddingHorizontal: 6,
  },
  inputGroup: {
    gap: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    fontWeight: '600',
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  primaryButton: {
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 16,
  },
  secondaryButton: {
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 10,
  },
  secondaryText: {
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
  filterActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  sessionCard: {
    gap: 10,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sessionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sessionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  timestamp: {
    fontSize: 12,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  notes: {
    fontSize: 14,
    lineHeight: 20,
  },
  effectsRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
