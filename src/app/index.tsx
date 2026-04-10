import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Appearance, StyleSheet, Text, View } from 'react-native';
import { RootNavigator } from './navigation/root-navigator';
import { useSubscriptionLifecycle } from '../processes/subscription/use-subscription-lifecycle';
import { useBiometricGate } from '../processes/security/use-biometric-gate';
import { useTimeSync } from '../processes/timer/use-time-sync';
import { useEffect } from 'react';
import { useThemePalette } from '../shared/lib/theme/use-theme-palette';
import { useThemeStore } from '../features/theme/model/use-theme-store';
import { useTexts } from '../shared/lib/i18n/use-texts';
import { useLocaleStore } from '../features/i18n/model/use-locale-store';
import { PremiumTag } from '../shared/ui/premium-tag';
import Toast from 'react-native-toast-message';

export function AppRoot() {
  useSubscriptionLifecycle();
  useTimeSync();
  const { unlocked, reason } = useBiometricGate();
  const palette = useThemePalette();
  const syncSystemTheme = useThemeStore((state) => state.syncSystemTheme);
  const syncSystemLocale = useLocaleStore((state) => state.syncSystemLocale);
  const texts = useTexts();

  useEffect(() => {
    const subscription = Appearance.addChangeListener(() => {
      syncSystemTheme();
      syncSystemLocale();
    });
    return () => subscription.remove();
  }, [syncSystemTheme, syncSystemLocale]);

  if (!unlocked) {
    return (
      <View style={[styles.locked, { backgroundColor: palette.background }]}>
        <View style={styles.lockHeader}>
          <Text style={[styles.lockedText, { color: palette.text }]}>{texts.lock.required}</Text>
          <PremiumTag compact />
        </View>
        {reason ? (
          <Text style={[styles.reasonText, { color: palette.mutedText }]}>
            {texts.lock.reasonPrefix}: {reason}
          </Text>
        ) : null}
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={palette.isDark ? DarkTheme : DefaultTheme}>
        <StatusBar style={palette.isDark ? 'light' : 'dark'} />
        <RootNavigator />
      </NavigationContainer>
      <Toast />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  locked: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#020617' },
  lockHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 16 },
  lockedText: { color: '#f8fafc', fontWeight: '700', fontSize: 18 },
  reasonText: { marginTop: 8, paddingHorizontal: 24, textAlign: 'center' },
});
