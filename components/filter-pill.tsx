import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type FilterPillProps = {
  label: string;
  active?: boolean;
  onPress: () => void;
  subtitle?: string;
};

export function FilterPill({ label, active, subtitle, onPress }: FilterPillProps) {
  const theme = useColorScheme() ?? 'light';

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.pill, pressed && styles.pressed]}>
      <View
        style={[
          styles.inner,
          {
            backgroundColor: active
              ? Colors[theme].tint
              : theme === 'light'
                ? Colors.light.card
                : Colors.dark.card,
            borderColor: active ? Colors[theme].tint : Colors[theme].border,
          },
        ]}>
        <Text
          style={[
            styles.label,
            { color: active ? '#fff' : Colors[theme].text },
            subtitle ? styles.labelTight : undefined,
          ]}>
          {label}
        </Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: active ? '#e7fff4' : Colors[theme].muted }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: 14,
    marginRight: 10,
  },
  inner: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minWidth: 80,
    gap: 2,
  },
  label: {
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.2,
  },
  labelTight: {
    lineHeight: 18,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.75,
  },
});
