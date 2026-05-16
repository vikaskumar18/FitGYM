import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CoachStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<CoachStackParamList>();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route.name}</Text>
    </View>
  );
}

export default function CoachNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CoachHome" component={PlaceholderScreen} />
      <Stack.Screen name="NutrientDetail" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
