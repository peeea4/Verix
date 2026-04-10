import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useThemePalette } from '../lib/theme/use-theme-palette';
import { useTexts } from '../lib/i18n/use-texts';

type Props = {
  compact?: boolean;
};

export function PremiumTag({ compact }: Props) {
  const palette = useThemePalette();
  const texts = useTexts();

  return (
    <View
      style={[
        styles.wrap,
        compact && styles.wrapCompact,
        {
          borderColor: palette.primary,
          backgroundColor: palette.isDark ? 'rgba(37, 99, 235, 0.2)' : 'rgba(37, 99, 235, 0.12)',
        },
      ]}
    >
      <Text style={[styles.label, compact && styles.labelCompact, { color: palette.primary }]}>{texts.premium.badge}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  wrapCompact: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  label: {
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 0.4,
  },
  labelCompact: {
    fontSize: 10,
  },
});
