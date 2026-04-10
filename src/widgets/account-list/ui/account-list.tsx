import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import Toast from 'react-native-toast-message';
import { OTP_PERIOD_SECONDS } from '../../../shared/config/constants';
import { useTimerStore } from '../../../stores/useTimerStore';
import { CodeCard } from './code-card';
import { AccountCode } from '../../../features/totp/model/use-account-codes';
import { useThemePalette } from '../../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../../shared/lib/i18n/use-texts';

type Props = {
  data: AccountCode[];
  onRemove: (id: string) => void;
};

export function AccountList({ data, onRemove }: Props) {
  const palette = useThemePalette();
  const texts = useTexts();
  const nowMs = useTimerStore((state) => state.nowMs);
  const secondInPeriod = Math.floor(nowMs / 1000) % OTP_PERIOD_SECONDS;
  const progress = (OTP_PERIOD_SECONDS - secondInPeriod) / OTP_PERIOD_SECONDS;

  const handleCopyCode = React.useCallback(async (rawCode: string) => {
    await Clipboard.setStringAsync(rawCode);
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      /* unsupported platform */
    }
    Toast.show({
      type: 'success',
      text1: texts.accountList.copied,
      position: 'top',
      topOffset: 60,
      visibilityTime: 1800,
    });
  }, [texts.accountList.copied]);

  if (!data.length) {
    return (
      <View style={[styles.empty, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <Text style={[styles.emptyTitle, { color: palette.text }]}>{texts.accountList.emptyTitle}</Text>
        <Text style={[styles.emptyText, { color: palette.mutedText }]}>{texts.accountList.emptyDescription}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      contentContainerStyle={styles.content}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CodeCard
          title={item.label}
          subtitle={item.issuer}
          code={item.code.replace(/(\d{3})(\d{3})/, '$1 $2')}
          progress={progress}
          onPressCode={() => void handleCopyCode(item.code)}
          onRemove={() => onRemove(item.id)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { gap: 12, paddingBottom: 24 },
  empty: { padding: 16, borderRadius: 12, borderWidth: 1 },
  emptyTitle: { fontWeight: '700', fontSize: 18, marginBottom: 4 },
  emptyText: {},
});
