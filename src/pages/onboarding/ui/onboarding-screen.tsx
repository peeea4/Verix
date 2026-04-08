import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../../app/navigation/types';
import { useThemePalette } from '../../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../../shared/lib/i18n/use-texts';
import { setOnboardingDone } from '../../../shared/lib/storage/secure-storage';

type Props = StackScreenProps<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  const [index, setIndex] = useState(0);
  const palette = useThemePalette();
  const texts = useTexts();
  const insets = useSafeAreaInsets();

  const slides = useMemo(
    () => [
      { title: texts.onboarding.title1, description: texts.onboarding.desc1 },
      { title: texts.onboarding.title2, description: texts.onboarding.desc2 },
      { title: texts.onboarding.title3, description: texts.onboarding.desc3 },
    ],
    [texts],
  );

  const isLast = index === slides.length - 1;

  async function finish() {
    await setOnboardingDone();
    navigation.replace('MainTabs');
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.background,
          paddingTop: Math.max(insets.top, 12),
          paddingBottom: Math.max(insets.bottom, 12),
        },
      ]}
    >
      <View style={styles.header}>
        <Pressable onPress={() => void finish()}>
          <Text style={[styles.skip, { color: palette.mutedText }]}>{texts.onboarding.skip}</Text>
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <Text style={[styles.title, { color: palette.text }]}>{slides[index].title}</Text>
        <Text style={[styles.description, { color: palette.mutedText }]}>{slides[index].description}</Text>
      </View>

      <View style={styles.dots}>
        {slides.map((_, dotIndex) => (
          <View
            key={dotIndex}
            style={[
              styles.dot,
              {
                backgroundColor: dotIndex === index ? palette.primary : palette.border,
              },
            ]}
          />
        ))}
      </View>

      <Pressable
        onPress={() => (isLast ? void finish() : setIndex((prev) => prev + 1))}
        style={[styles.primaryButton, { backgroundColor: palette.primary }]}
      >
        <Text style={styles.primaryButtonText}>{isLast ? texts.onboarding.start : texts.onboarding.next}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { alignItems: 'flex-end' },
  skip: { fontWeight: '600' },
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginTop: 12,
  },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 10 },
  description: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 18, marginBottom: 14 },
  dot: { width: 8, height: 8, borderRadius: 999 },
  primaryButton: { borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  primaryButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
