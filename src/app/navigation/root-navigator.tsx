import React, { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { HomeScreen } from '../../pages/home/ui/home-screen';
import { AddAccountScreen } from '../../pages/add-account/ui/add-account-screen';
import { PaywallScreen } from '../../pages/paywall/ui/paywall-screen';
import { ScannerModal } from '../../pages/scanner/ui/scanner-modal';
import { MainTabParamList, RootStackParamList } from './types';
import { SettingsScreen } from '../../pages/settings/ui/settings-screen';
import { useThemePalette } from '../../shared/lib/theme/use-theme-palette';
import { useTexts } from '../../shared/lib/i18n/use-texts';
import { isOnboardingDone } from '../../shared/lib/storage/secure-storage';
import { OnboardingScreen } from '../../pages/onboarding/ui/onboarding-screen';
import { Text, View } from 'react-native';
import { PremiumTag } from '../../shared/ui/premium-tag';

const Stack = createStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  const palette = useThemePalette();
  const texts = useTexts();

  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: palette.card, borderTopColor: palette.border },
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: palette.mutedText,
      }}
    >
      <Tabs.Screen
        name="Codes"
        component={HomeScreen}
        options={{
          tabBarLabel: texts.tabs.codes,
          tabBarIcon: ({ color, size }) => <Ionicons name="keypad-outline" size={size ?? 20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="ScannerTab"
        component={ScannerModal}
        options={{
          tabBarLabel: ({ color }) => (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={{ color, fontSize: 10, fontWeight: '600' }}>{texts.tabs.scanner}</Text>
              <PremiumTag compact />
            </View>
          ),
          tabBarIcon: ({ color, size }) => <Ionicons name="scan-outline" size={size ?? 20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: texts.tabs.settings,
          tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size ?? 20} color={color} />,
        }}
      />
    </Tabs.Navigator>
  );
}

export function RootNavigator() {
  const palette = useThemePalette();
  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      const done = await isOnboardingDone();
      if (mounted) {
        setOnboardingDone(done);
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  if (onboardingDone === null) {
    return <View style={{ flex: 1, backgroundColor: palette.background }} />;
  }

  return (
    <Stack.Navigator
      initialRouteName={onboardingDone ? 'MainTabs' : 'Onboarding'}
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: palette.background },
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="AddAccount" component={AddAccountScreen} />
      <Stack.Screen name="Paywall" component={PaywallScreen} />
      <Stack.Screen name="Scanner" component={ScannerModal} />
    </Stack.Navigator>
  );
}
