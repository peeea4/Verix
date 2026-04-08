import React from 'react';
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
          tabBarLabel: texts.tabs.scanner,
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
  const texts = useTexts();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: palette.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="AddAccount" component={AddAccountScreen} />
      <Stack.Screen name="Paywall" component={PaywallScreen} />
      <Stack.Screen name="Scanner" component={ScannerModal} />
    </Stack.Navigator>
  );
}
