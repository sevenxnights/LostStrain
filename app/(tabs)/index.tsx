import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { FilterPill } from '@/components/filter-pill';
import { StrainCard } from '@/components/strain-card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { Strain, StrainCategory, strains } from '@/constants/strains';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useJournal } from '@/providers/journal-provider';

export default function HomeScreen() {
  const theme = useColorScheme() ?? 'light';
  const { favorites, stats, logSession, toggleFavorite } = useJournal();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<StrainCategory | 'all'>('all');
  const [effectFilter, setEffectFilter] = useState<string | null>(null);
  const [selectedStrain, setSelectedStrain] = useState<Strain | null>(strains[0]);
  const [showDetail, setShowDetail] = useState(false);

  const [sessionMood, setSessionMood] = useState('Focused');
  const [sessionMethod, setSessionMethod] = useState('Dry herb vaporizer');
  const [sessionDosage, setSessionDosage] = useState('0.25g');
  const [sessionRating, setSessionRating] = useState('4.5');
  const [sessionNotes, setSessionNotes] = useState('');

  const effectTags = useMemo(() => {
    const set = new Set<string>();
    strains.forEach((strain) => {
      [...strain.effects.mind, ...strain.effects.body].forEach((effect) => set.add(effect));
    });
    return Array.from(set).slice(0, 12);
  }, []);

  const filteredStrains = useMemo(() => {
    return strains.filter((strain) => {
      if (category !== 'all' && strain.category !== category) return false;
      if (effectFilter) {
        const allEffects = [...strain.effects.mind, ...strain.effects.body];
        if (!allEffects.some((effect) => effect.toLowerCase().includes(effectFilter.toLowerCase())))
          return false;
      }

      if (!search.trim()) return true;

      const haystack = `${strain.name} ${strain.aromas.join(' ')} ${strain.flavors.join(' ')} ${strain.effects.mind.join(' ')} ${strain.effects.body.join(' ')} ${strain.idealFor.join(' ')}`.toLowerCase();
      return haystack.includes(search.toLowerCase());
    });
  }, [category, effectFilter, search]);

  const featured = filteredStrains.slice(0, 3);
  const discoveries = filteredStrains.slice(3);

  const handleSelect = (strain: Strain) => {
    setSelectedStrain(strain);
    setShowDetail(true);
  };

  const handleLog = () => {
    if (!selectedStrain) return;
    const parsedRating = Number(sessionRating) || 0;

    logSession({
      strainId: selectedStrain.id,
      strainName: selectedStrain.name,
      rating: Math.min(5, Math.max(0, parsedRating)),
      dosage: sessionDosage,
      method: sessionMethod,
      mood: sessionMood,
      notes: sessionNotes,
      tags: [selectedStrain.category, ...selectedStrain.idealFor.slice(0, 2)],
      effects: selectedStrain.effects.mind.slice(0, 3),
    });

    setSessionNotes('');
  };

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingBottom: 30 }]}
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
            <View style={{ flex: 1 }}>
              <ThemedText type="title" style={styles.title}>
                LostStrain
              </ThemedText>
              <ThemedText style={styles.subtitle}>
                Discover cultivars, study terpene stories, and log every session.
              </ThemedText>
              <View style={styles.badgeRow}>
                <Badge label="Discovery" theme={theme} />
                <Badge label="Journal" theme={theme} />
                <Badge label="Favorites" theme={theme} />
              </View>
            </View>
            <View style={styles.heroIcon}>
              <IconSymbol name="leaf.fill" size={46} color={Colors[theme].tint} />
            </View>
          </View>
          <View style={styles.metrics}>
            <Metric label="Saved strains" value={favorites.length} theme={theme} />
            <Metric label="Sessions logged" value={stats.totalSessions} theme={theme} />
            <Metric label="Avg rating" value={stats.averageRating} theme={theme} />
          </View>
          <View
            style={[
              styles.searchRow,
              { borderColor: Colors[theme].border, backgroundColor: Colors[theme].surface },
            ]}>
            <IconSymbol name="magnifyingglass" size={18} color={Colors[theme].muted} />
            <TextInput
              placeholder="Search for flavor, aroma, or strain name"
              value={search}
              onChangeText={setSearch}
              placeholderTextColor={Colors[theme].muted}
              style={[
                styles.searchInput,
                {
                  color: Colors[theme].text,
                },
              ]}
            />
          </View>
        </ThemedView>

        <View style={styles.section}>
          <SectionHeader title="Filters" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
            {['all', 'sativa', 'hybrid', 'indica'].map((value) => (
              <FilterPill
                key={value}
                label={value === 'all' ? 'All styles' : value.toUpperCase()}
                active={category === value}
                onPress={() => setCategory(value as StrainCategory | 'all')}
              />
            ))}
          </ScrollView>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
            <FilterPill
              label="Any effect"
              active={!effectFilter}
              onPress={() => setEffectFilter(null)}
            />
            {effectTags.map((effect) => (
              <FilterPill
                key={effect}
                label={effect}
                active={effectFilter === effect}
                onPress={() => setEffectFilter(effect)}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Featured picks" />
          <View style={styles.grid}>
            {featured.map((strain) => (
              <StrainCard
                key={strain.id}
                strain={strain}
                isFavorite={favorites.includes(strain.id)}
                onToggleFavorite={() => toggleFavorite(strain.id)}
                onPress={() => handleSelect(strain)}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Library" />
          {discoveries.length === 0 ? (
            <ThemedText style={{ color: Colors[theme].muted }}>
              No results match your filters yet. Try loosening the search.
            </ThemedText>
          ) : (
            <View style={styles.list}>
              {discoveries.map((strain) => (
                <StrainCard
                  key={strain.id}
                  strain={strain}
                  isFavorite={favorites.includes(strain.id)}
                  onToggleFavorite={() => toggleFavorite(strain.id)}
                  onPress={() => handleSelect(strain)}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <Modal visible={showDetail} animationType="slide" transparent>
        <Pressable style={styles.modalOverlay} onPress={() => setShowDetail(false)} />
        {selectedStrain ? (
          <View
            style={[
              styles.sheet,
              {
                backgroundColor: Colors[theme].surface,
                borderColor: Colors[theme].border,
              },
            ]}>
            <View style={styles.sheetHeader}>
              <ThemedText type="title" style={{ fontSize: 24 }}>
                {selectedStrain.name}
              </ThemedText>
              <Pressable onPress={() => toggleFavorite(selectedStrain.id)}>
                <IconSymbol
                  name={favorites.includes(selectedStrain.id) ? 'heart.fill' : 'heart'}
                  size={24}
                  color={
                    favorites.includes(selectedStrain.id) ? Colors[theme].tint : Colors[theme].muted
                  }
                />
              </Pressable>
            </View>
            <ThemedText style={{ color: Colors[theme].muted }}>
              {selectedStrain.lineage}
            </ThemedText>
            <View style={styles.metaRow}>
              <Badge label={`${selectedStrain.thc}% THC`} theme={theme} />
              <Badge label={`${selectedStrain.cbd}% CBD`} theme={theme} />
              <Badge label={selectedStrain.category.toUpperCase()} theme={theme} />
            </View>
            <ThemedText style={styles.description}>{selectedStrain.description}</ThemedText>

            <View style={styles.sectionBlock}>
              <Text style={[styles.label, { color: Colors[theme].muted }]}>Terpene story</Text>
              <View style={styles.tagRow}>
                {selectedStrain.terpenes.map((terpene) => (
                  <Tag
                    key={terpene.name}
                    label={`${terpene.name} • ${terpene.impact}`}
                    theme={theme}
                  />
                ))}
              </View>
            </View>

            <View style={styles.sectionBlock}>
              <Text style={[styles.label, { color: Colors[theme].muted }]}>Ideal for</Text>
              <View style={styles.tagRow}>
                {selectedStrain.idealFor.map((item) => (
                  <Tag key={item} label={item} theme={theme} subtle />
                ))}
              </View>
            </View>

            <View style={styles.sectionBlock}>
              <Text style={[styles.label, { color: Colors[theme].muted }]}>Log this strain</Text>
              <View style={styles.row}>
                <SmallInput
                  label="Rating"
                  value={sessionRating}
                  onChangeText={setSessionRating}
                  theme={theme}
                />
                <SmallInput
                  label="Dosage"
                  value={sessionDosage}
                  onChangeText={setSessionDosage}
                  theme={theme}
                />
              </View>
              <SmallInput
                label="Method"
                value={sessionMethod}
                onChangeText={setSessionMethod}
                theme={theme}
              />
              <SmallInput
                label="Mood"
                value={sessionMood}
                onChangeText={setSessionMood}
                theme={theme}
              />
              <View style={styles.notesBox}>
                <TextInput
                  placeholder="Flavor, body feel, onset..."
                  value={sessionNotes}
                  onChangeText={setSessionNotes}
                  placeholderTextColor={Colors[theme].muted}
                  style={[
                    styles.notesInput,
                    {
                      color: Colors[theme].text,
                      borderColor: Colors[theme].border,
                    },
                  ]}
                  multiline
                />
              </View>
              <Pressable
                onPress={handleLog}
                style={({ pressed }) => [
                  styles.primaryButton,
                  { backgroundColor: Colors[theme].tint },
                  pressed && styles.pressed,
                ]}>
                <Text style={styles.primaryButtonText}>Save to journal</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </Modal>
    </ThemedView>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <ThemedText type="subtitle" style={styles.sectionTitle}>
        {title}
      </ThemedText>
      <View style={styles.sectionLine} />
    </View>
  );
}

function Metric({ label, value, theme }: { label: string; value: number; theme: 'light' | 'dark' }) {
  return (
    <View
      style={[
        styles.metric,
        {
          backgroundColor: Colors[theme].surface,
          borderColor: Colors[theme].border,
        },
      ]}>
      <Text style={[styles.metricValue, { color: Colors[theme].text }]}>{value}</Text>
      <Text style={[styles.metricLabel, { color: Colors[theme].muted }]}>{label}</Text>
    </View>
  );
}

function Badge({ label, theme }: { label: string; theme: 'light' | 'dark' }) {
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: Colors[theme].accent,
          borderColor: Colors[theme].border,
        },
      ]}>
      <Text style={[styles.badgeText, { color: Colors[theme].muted }]}>{label}</Text>
    </View>
  );
}

function Tag({ label, theme, subtle }: { label: string; theme: 'light' | 'dark'; subtle?: boolean }) {
  return (
    <View
      style={[
        styles.tag,
        {
          backgroundColor: subtle ? Colors[theme].surface : Colors[theme].accent,
          borderColor: Colors[theme].border,
        },
      ]}>
      <Text style={[styles.tagText, { color: Colors[theme].muted }]}>{label}</Text>
    </View>
  );
}

function SmallInput({
  label,
  value,
  onChangeText,
  theme,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  theme: 'light' | 'dark';
}) {
  return (
    <View style={styles.smallInput}>
      <Text style={[styles.label, { color: Colors[theme].muted }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={[
          styles.smallInputField,
          {
            color: Colors[theme].text,
            borderColor: Colors[theme].border,
          },
        ]}
        placeholderTextColor={Colors[theme].muted}
      />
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
    padding: 16,
    gap: 12,
  },
  heroTopRow: {
    flexDirection: 'row',
    gap: 16,
  },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff10',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 6,
    lineHeight: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  metrics: {
    flexDirection: 'row',
    gap: 10,
  },
  metric: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
  badge: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontWeight: '700',
    fontSize: 12,
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  sectionLine: {
    height: 1,
    backgroundColor: '#00000012',
    flex: 1,
  },
  row: {
    marginHorizontal: -6,
    paddingHorizontal: 6,
  },
  grid: {
    gap: 12,
  },
  list: {
    gap: 12,
  },
  modalOverlay: {
    backgroundColor: '#00000066',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    marginTop: 'auto',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  tag: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
  },
  sectionBlock: {
    gap: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  notesBox: {
    borderRadius: 12,
    borderWidth: 1,
  },
  notesInput: {
    padding: 10,
    fontSize: 14,
    fontWeight: '600',
    minHeight: 70,
  },
  primaryButton: {
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
  pressed: {
    opacity: 0.85,
  },
  smallInput: {
    gap: 6,
  },
  smallInputField: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    fontWeight: '600',
  },
});
