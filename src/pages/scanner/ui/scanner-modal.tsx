import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { StackNavigationProp } from '@react-navigation/stack';
import { parseOtpAuthUri } from '../../../features/scan-qr/lib/parse-otpauth';
import { useAccountsStore } from '../../../entities/account/model/account.store';
import { useTexts } from '../../../shared/lib/i18n/use-texts';
import { useSubscriptionStore } from '../../../features/subscription/model/use-subscription-store';
import { DEV_BYPASS_PREMIUM } from '../../../shared/config/constants';
import { MainTabParamList, RootStackParamList } from '../../../app/navigation/types';

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'ScannerTab'>,
  StackNavigationProp<RootStackParamList>
>;

export function ScannerModal() {
  const navigation = useNavigation<Nav>();
  const isPremium = useSubscriptionStore((state) => state.isPremium);
  const [permission, requestPermission] = useCameraPermissions();
  const [locked, setLocked] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const scanInFlightRef = useRef(false);
  const lastScanRef = useRef<{ data: string; ts: number } | null>(null);
  const addAccount = useAccountsStore((state) => state.addAccount);
  const insets = useSafeAreaInsets();
  const texts = useTexts();

  useFocusEffect(
    useCallback(() => {
      if (isPremium || DEV_BYPASS_PREMIUM) {
        return;
      }
      navigation.navigate('Codes');
      const id = setTimeout(() => {
        navigation.getParent()?.navigate('Paywall');
      }, 0);
      return () => clearTimeout(id);
    }, [isPremium, navigation]),
  );

  const canScan = useMemo(() => !!permission?.granted && !locked, [permission?.granted, locked]);
  const canUseScanner = isPremium || DEV_BYPASS_PREMIUM;

  function closeScanner() {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Codes');
  }

  if (!canUseScanner) {
    return (
      <View style={[styles.center, { paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Text style={styles.text}>{texts.paywall.title}</Text>
      </View>
    );
  }

  if (!permission) {
    return (
      <View style={[styles.center, { paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Text style={styles.text}>{texts.scanner.requestPermission}</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.center, { paddingTop: Math.max(insets.top, 12), paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Text style={styles.text}>{texts.scanner.permissionRequired}</Text>
        <Pressable style={styles.button} onPress={() => void requestPermission()}>
          <Text style={styles.buttonText}>{texts.scanner.grantPermission}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={
          canScan
            ? async ({ data }) => {
                const now = Date.now();
                if (scanInFlightRef.current) {
                  return;
                }
                if (lastScanRef.current && lastScanRef.current.data === data && now - lastScanRef.current.ts < 2500) {
                  return;
                }
                try {
                  scanInFlightRef.current = true;
                  setLocked(true);
                  setScanError(null);
                  const parsed = parseOtpAuthUri(data);
                  await addAccount(parsed);
                  lastScanRef.current = { data, ts: now };
                  closeScanner();
                } catch (error) {
                  const message =
                    error instanceof Error ? error.message : texts.scanner.unknownError;
                  setScanError(message);
                  setLocked(false);
                  scanInFlightRef.current = false;
                }
              }
            : undefined
        }
      />
      <View style={[styles.overlay, { bottom: Math.max(insets.bottom + 16, 32) }]}>
        <Text style={styles.text}>{texts.scanner.hint}</Text>
        {scanError ? <Text style={styles.errorText}>{scanError}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#020617', padding: 16 },
  text: { color: '#f8fafc', textAlign: 'center' },
  button: { marginTop: 12, backgroundColor: '#2563eb', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
  overlay: { position: 'absolute', alignSelf: 'center', backgroundColor: '#020617aa', padding: 10, borderRadius: 8 },
  errorText: { color: '#fda4af', marginTop: 6, textAlign: 'center' },
});
