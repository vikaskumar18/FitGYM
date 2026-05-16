import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '../types/navigation';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { ProfileScreen } from '../screens/settings/ProfileScreen';
import { FeatureFlagsScreen } from '../screens/settings/FeatureFlagsScreen';
import { AIProviderSelectorScreen } from '../screens/settings/AIProviderSelectorScreen';
import { AIKeyEntryScreen } from '../screens/settings/AIKeyEntryScreen';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

function PlaceholderScreen({ route }: any) {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>{route.name}</Text></View>;
}

export default function SettingsNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
      <Stack.Screen name="FeatureFlagsHome" component={FeatureFlagsScreen} options={{ title: 'Features' }} />
      <Stack.Screen name="FeatureFlagsTabs" component={PlaceholderScreen} options={{ title: 'Tab Features' }} />
      <Stack.Screen name="FeatureFlagsWorkout" component={PlaceholderScreen} options={{ title: 'Workout Features' }} />
      <Stack.Screen name="FeatureFlagsNutrition" component={PlaceholderScreen} options={{ title: 'Nutrition Features' }} />
      <Stack.Screen name="FeatureFlagsProgress" component={PlaceholderScreen} options={{ title: 'Progress Features' }} />
      <Stack.Screen name="FeatureFlagsCoach" component={PlaceholderScreen} options={{ title: 'Coach Features' }} />
      <Stack.Screen name="FeatureFlagsAdvanced" component={PlaceholderScreen} options={{ title: 'Advanced' }} />
      <Stack.Screen name="AIProviderSelector" component={AIProviderSelectorScreen} options={{ title: 'AI Provider' }} />
      <Stack.Screen name="AIKeyEntry" component={AIKeyEntryScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ScheduleSettings" component={PlaceholderScreen} options={{ title: 'Schedule' }} />
    </Stack.Navigator>
  );
}
