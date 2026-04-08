import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MainTabParamList, RootStackParamList } from '../../../app/navigation/types';
import { useAccountsStore } from '../../../entities/account/model/account.store';
import { useGlobalTimer } from '../../../processes/timer/use-global-timer';
import { AccountList } from '../../../widgets/account-list/ui/account-list';
import { useAccountCodes } from '../../../features/totp/model/use-account-codes';
import { useThemePalette } from '../../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../../shared/lib/i18n/use-texts';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Codes'>,
  StackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const load = useAccountsStore((state) => state.load);
  const removeAccount = useAccountsStore((state) => state.removeAccount);
  const codes = useAccountCodes();
  const palette = useThemePalette();
  const texts = useTexts();
  const insets = useSafeAreaInsets();

  useGlobalTimer();

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <View style={[styles.container, { backgroundColor: palette.background, paddingTop: Math.max(insets.top, 12) }]}>
      <View style={styles.actions}>
        <Pressable
          style={[styles.primaryBtn, { backgroundColor: palette.primary }]}
          onPress={() => navigation.navigate('AddAccount')}
        >
          <Text style={styles.primaryBtnText}>{texts.home.addAccount}</Text>
        </Pressable>
      </View>

      <AccountList data={codes} onRemove={(id) => void removeAccount(id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  actions: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  primaryBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  primaryBtnText: { color: '#f8fafc', fontWeight: '700' },
});
