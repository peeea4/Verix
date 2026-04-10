import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemeMode, useThemeStore } from '../../../features/theme/model/use-theme-store';
import { useThemePalette } from '../../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../../shared/lib/i18n/use-texts';
import { LocaleMode, useLocaleStore } from '../../../features/i18n/model/use-locale-store';
import { resetOnboardingDone } from '../../../shared/lib/storage/secure-storage';
import { MainTabParamList, RootStackParamList } from '../../../app/navigation/types';
import { PremiumTag } from '../../../shared/ui/premium-tag';
import { useSubscriptionStore } from '../../../features/subscription/model/use-subscription-store';
import { DEV_BYPASS_PREMIUM } from '../../../shared/config/constants';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Settings'>,
  StackScreenProps<RootStackParamList>
>;

export function SettingsScreen({ navigation }: Props) {
  const texts = useTexts();
  const isPremium = useSubscriptionStore((state) => state.isPremium);
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);
  const localeMode = useLocaleStore((state) => state.mode);
  const setLocaleMode = useLocaleStore((state) => state.setMode);
  const palette = useThemePalette();
  const insets = useSafeAreaInsets();
  const options: Array<{ value: ThemeMode; label: string }> = [
    { value: 'light', label: texts.settings.light },
    { value: 'dark', label: texts.settings.dark },
    { value: 'system', label: texts.settings.system },
  ];
  const localeOptions: Array<{ value: LocaleMode; label: string }> = [
    { value: 'ru', label: texts.settings.russian },
    { value: 'en', label: texts.settings.english },
    { value: 'system', label: texts.settings.system },
  ];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: palette.background, paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 12) },
      ]}
    >
      <Text style={[styles.title, { color: palette.text }]}>{texts.settings.title}</Text>
      {options.map((option) => {
        const selected = option.value === mode;
        return (
          <Pressable
            key={option.value}
            onPress={() => setMode(option.value)}
            style={[
              styles.option,
              {
                backgroundColor: selected ? palette.primary : palette.card,
                borderColor: palette.border,
              },
            ]}
          >
            <Text style={[styles.optionText, { color: selected ? '#fff' : palette.text }]}>{option.label}</Text>
          </Pressable>
        );
      })}
      <Text style={[styles.title, { color: palette.text, marginTop: 12 }]}>{texts.settings.faceIdTitle}</Text>
      <View style={[styles.premiumRow, { borderColor: palette.border, backgroundColor: palette.card }]}>
        <View style={styles.premiumRowTop}>
          <PremiumTag />
        </View>
        <Text style={[styles.premiumDesc, { color: palette.mutedText }]}>{texts.settings.faceIdDescription}</Text>
        {!isPremium && !DEV_BYPASS_PREMIUM ? (
          <Pressable
            onPress={() => navigation.getParent()?.navigate('Paywall')}
            style={[styles.secondaryBtn, { borderColor: palette.primary }]}
          >
            <Text style={[styles.secondaryBtnText, { color: palette.primary }]}>{texts.paywall.purchase}</Text>
          </Pressable>
        ) : null}
      </View>
      <Text style={[styles.title, { color: palette.text, marginTop: 12 }]}>{texts.settings.languageTitle}</Text>
      {localeOptions.map((option) => {
        const selected = option.value === localeMode;
        return (
          <Pressable
            key={option.value}
            onPress={() => setLocaleMode(option.value)}
            style={[
              styles.option,
              {
                backgroundColor: selected ? palette.primary : palette.card,
                borderColor: palette.border,
              },
            ]}
          >
            <Text style={[styles.optionText, { color: selected ? '#fff' : palette.text }]}>{option.label}</Text>
          </Pressable>
        );
      })}
      <Text style={[styles.title, { color: palette.text, marginTop: 12 }]}>{texts.settings.onboardingTitle}</Text>
      <Pressable
        onPress={() => {
          void resetOnboardingDone().then(() => {
            const parent = navigation.getParent();
            if (parent) {
              parent.navigate('Onboarding' as never);
              return;
            }
            navigation.navigate('Onboarding');
          });
        }}
        style={[styles.option, { backgroundColor: palette.card, borderColor: palette.border }]}
      >
        <Text style={[styles.optionText, { color: palette.text }]}>{texts.settings.replayOnboarding}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  option: { borderWidth: 1, borderRadius: 10, padding: 12 },
  optionText: { fontWeight: '600' },
  premiumRow: { borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 },
  premiumRowTop: { flexDirection: 'row', alignItems: 'center' },
  premiumDesc: { fontSize: 14, lineHeight: 20 },
  secondaryBtn: { marginTop: 4, borderWidth: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  secondaryBtnText: { fontWeight: '700' },
});
