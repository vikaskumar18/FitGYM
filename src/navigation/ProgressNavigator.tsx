import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ProgressStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<ProgressStackParamList>();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route.name}</Text>
    </View>
  );
}

export default function ProgressNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProgressDashboard" component={PlaceholderScreen} />
      <Stack.Screen name="BodyMeasurements" component={PlaceholderScreen} />
      <Stack.Screen name="PersonalRecords" component={PlaceholderScreen} />
      <Stack.Screen name="WeightHistory" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
