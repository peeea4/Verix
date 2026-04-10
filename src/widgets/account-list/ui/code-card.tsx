import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useThemePalette } from '../../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../../shared/lib/i18n/use-texts';

type Props = {
  title: string;
  subtitle?: string;
  code: string;
  progress: number;
  onPressCode: () => void;
  onRemove: () => void;
};

export function CodeCard({ title, subtitle, code, progress, onPressCode, onRemove }: Props) {
  const palette = useThemePalette();
  const texts = useTexts();
  const percent = Math.max(0, Math.min(1, progress));
  const progressColor = percent > 0.5 ? '#22c55e' : '#ef4444';

  return (
    <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <View style={styles.row}>
        <View>
          <Text style={[styles.title, { color: palette.text }]}>{title}</Text>
          {subtitle ? <Text style={[styles.subtitle, { color: palette.mutedText }]}>{subtitle}</Text> : null}
        </View>
        <Pressable onPress={onRemove}>
          <Text style={[styles.remove, { color: palette.danger }]}>{texts.accountList.remove}</Text>
        </Pressable>
      </View>

      <Pressable onPress={onPressCode} accessibilityRole="button">
        <Text style={[styles.code, { color: palette.text }]}>{code}</Text>
      </Pressable>

      <View style={[styles.progressTrack, { backgroundColor: palette.border }]}>
        <View style={[styles.progressFill, { width: `${percent * 100}%`, backgroundColor: progressColor }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 16, fontWeight: '700' },
  subtitle: { marginTop: 2 },
  code: { fontSize: 32, fontWeight: '800', letterSpacing: 1.5 },
  remove: { fontWeight: '600' },
  progressTrack: { height: 6, borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%' },
});
