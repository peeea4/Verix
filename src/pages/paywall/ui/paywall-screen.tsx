import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSubscriptionStore } from '../../../features/subscription/model/use-subscription-store';
import { useThemePalette } from '../../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../../shared/lib/i18n/use-texts';

export function PaywallScreen() {
  const offerings = useSubscriptionStore((state) => state.offerings);
  const purchase = useSubscriptionStore((state) => state.purchase);
  const restore = useSubscriptionStore((state) => state.restore);
  const palette = useThemePalette();
  const insets = useSafeAreaInsets();
  const texts = useTexts();

  const currentOffering = offerings[0];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: palette.background, paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 12) },
      ]}
    >
      <Text style={[styles.title, { color: palette.text }]}>{texts.paywall.title}</Text>
      <Text style={[styles.subtitle, { color: palette.mutedText }]}>{texts.paywall.benefits}</Text>

      <Pressable
        style={[styles.button, { backgroundColor: palette.primary }, !currentOffering && styles.buttonDisabled]}
        disabled={!currentOffering}
        onPress={() => currentOffering && void purchase(currentOffering)}
      >
        <Text style={styles.buttonText}>{texts.paywall.purchase}</Text>
      </Pressable>

      <Pressable style={styles.restoreBtn} onPress={() => void restore()}>
        <Text style={[styles.restoreText, { color: palette.primary }]}>{texts.paywall.restore}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '800', marginBottom: 8 },
  subtitle: { lineHeight: 22, marginBottom: 20 },
  button: { borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: '#f8fafc', fontWeight: '700' },
  restoreBtn: { marginTop: 12, alignItems: 'center', padding: 10 },
  restoreText: { fontWeight: '600' },
});
