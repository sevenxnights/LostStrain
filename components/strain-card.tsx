import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { Strain } from '@/constants/strains';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';

type Props = {
  strain: Strain;
  onPress: () => void;
  onToggleFavorite: () => void;
  isFavorite?: boolean;
};

const categoryCopy: Record<Strain['category'], string> = {
  sativa: 'Energy • Focus',
  indica: 'Calm • Relief',
  hybrid: 'Balanced • Versatile',
};

export const StrainCard = memo(function StrainCard({
  strain,
  onPress,
  onToggleFavorite,
  isFavorite,
}: Props) {
  const theme = useColorScheme() ?? 'light';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: Colors[theme].surface,
          borderColor: Colors[theme].border,
        },
        pressed && styles.pressed,
      ]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={[styles.name, { color: Colors[theme].text }]}>{strain.name}</Text>
          <View
            style={[
              styles.category,
              {
                backgroundColor: Colors[theme].card,
                borderColor: Colors[theme].border,
              },
            ]}>
            <Text style={[styles.categoryText, { color: Colors[theme].muted }]}>
              {strain.category.toUpperCase()}
            </Text>
          </View>
        </View>
        <Pressable onPress={onToggleFavorite} hitSlop={10}>
          <IconSymbol
            name={isFavorite ? 'heart.fill' : 'heart'}
            size={22}
            color={isFavorite ? Colors[theme].tint : Colors[theme].muted}
          />
        </Pressable>
      </View>

      <Text style={[styles.subtitle, { color: Colors[theme].muted }]}>{strain.lineage}</Text>

      <View style={styles.metaRow}>
        <Pill label={`${strain.thc}% THC`} theme={theme} />
        <Pill label={`${strain.cbd}% CBD`} theme={theme} />
        <Pill label={categoryCopy[strain.category]} theme={theme} />
      </View>

      <View style={styles.effects}>
        {strain.effects.mind.slice(0, 2).map((effect) => (
          <Text key={effect} style={[styles.effect, { color: Colors[theme].text }]}>
            • {effect}
          </Text>
        ))}
      </View>

      <View style={styles.flavorRow}>
        {strain.flavors.slice(0, 3).map((flavor) => (
          <Text
            key={flavor}
            style={[
              styles.flavor,
              {
                color: Colors[theme].muted,
                backgroundColor: Colors[theme].accent,
              },
            ]}>
            {flavor}
          </Text>
        ))}
      </View>
    </Pressable>
  );
});

function Pill({ label, theme }: { label: string; theme: 'light' | 'dark' }) {
  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: Colors[theme].card,
          borderColor: Colors[theme].border,
        },
      ]}>
      <Text style={[styles.pillText, { color: Colors[theme].muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { height: 6, width: 0 },
    shadowRadius: 12,
  },
  pressed: {
    transform: [{ translateY: 1 }],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
  },
  category: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  pill: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  effects: {
    flexDirection: 'column',
    gap: 4,
  },
  effect: {
    fontSize: 14,
    fontWeight: '500',
  },
  flavorRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  flavor: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
});
