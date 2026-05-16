import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CoachStackParamList } from '../types/navigation';
import { CoachHomeScreen } from '../screens/coach/CoachHomeScreen';

const Stack = createNativeStackNavigator<CoachStackParamList>();

function PlaceholderScreen({ route }: any) {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>{route.name}</Text></View>;
}

export default function CoachNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CoachHome" component={CoachHomeScreen} options={{ title: 'Coach' }} />
      <Stack.Screen name="NutrientDetail" component={PlaceholderScreen} options={{ title: 'Nutrient Detail' }} />
    </Stack.Navigator>
  );
}
