import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../../app/navigation/types';
import { useAddAccount } from '../../../features/add-account/model/use-add-account';
import { useThemePalette } from '../../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../../shared/lib/i18n/use-texts';

type Props = StackScreenProps<RootStackParamList, 'AddAccount'>;

export function AddAccountScreen({ navigation }: Props) {
  const [issuer, setIssuer] = useState('');
  const [label, setLabel] = useState('');
  const [secret, setSecret] = useState('');
  const { submit, loading, error } = useAddAccount();
  const palette = useThemePalette();
  const insets = useSafeAreaInsets();
  const texts = useTexts();

  async function onSubmit() {
    const ok = await submit({ issuer, label, secret });
    if (ok) {
      navigation.goBack();
    }
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: palette.background, paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 12) },
      ]}
    >
      <Text style={[styles.label, { color: palette.mutedText }]}>{texts.addAccount.issuer}</Text>
      <TextInput
        style={[styles.input, { backgroundColor: palette.card, borderColor: palette.border, color: palette.text }]}
        value={issuer}
        onChangeText={setIssuer}
        placeholder={texts.addAccount.issuerPlaceholder}
        placeholderTextColor="#64748b"
      />

      <Text style={[styles.label, { color: palette.mutedText }]}>{texts.addAccount.label}</Text>
      <TextInput
        style={[styles.input, { backgroundColor: palette.card, borderColor: palette.border, color: palette.text }]}
        value={label}
        onChangeText={setLabel}
        placeholder={texts.addAccount.labelPlaceholder}
        placeholderTextColor="#64748b"
      />

      <Text style={[styles.label, { color: palette.mutedText }]}>{texts.addAccount.secret}</Text>
      <TextInput
        style={[styles.input, { backgroundColor: palette.card, borderColor: palette.border, color: palette.text }]}
        value={secret}
        onChangeText={setSecret}
        autoCapitalize="characters"
        autoCorrect={false}
        placeholder={texts.addAccount.secretPlaceholder}
        placeholderTextColor="#64748b"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={[styles.button, { backgroundColor: palette.primary }]} onPress={() => void onSubmit()} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? texts.addAccount.saving : texts.addAccount.save}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { marginBottom: 6, marginTop: 10, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  error: { color: '#f87171', marginTop: 12 },
  button: { marginTop: 18, backgroundColor: '#2563eb', padding: 12, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#f8fafc', fontWeight: '700' },
});
