import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SettingsStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route.name}</Text>
    </View>
  );
}

export default function SettingsNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Settings" component={PlaceholderScreen} />
      <Stack.Screen name="Profile" component={PlaceholderScreen} />
      <Stack.Screen name="FeatureFlagsHome" component={PlaceholderScreen} />
      <Stack.Screen name="FeatureFlagsTabs" component={PlaceholderScreen} />
      <Stack.Screen name="FeatureFlagsWorkout" component={PlaceholderScreen} />
      <Stack.Screen name="FeatureFlagsNutrition" component={PlaceholderScreen} />
      <Stack.Screen name="FeatureFlagsProgress" component={PlaceholderScreen} />
      <Stack.Screen name="FeatureFlagsCoach" component={PlaceholderScreen} />
      <Stack.Screen name="FeatureFlagsAdvanced" component={PlaceholderScreen} />
      <Stack.Screen name="AIProviderSelector" component={PlaceholderScreen} />
      <Stack.Screen name="AIKeyEntry" component={PlaceholderScreen} />
      <Stack.Screen name="ScheduleSettings" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
