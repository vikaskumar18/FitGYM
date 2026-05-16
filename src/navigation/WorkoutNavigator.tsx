import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { WorkoutStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<WorkoutStackParamList>();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route.name}</Text>
    </View>
  );
}

export default function WorkoutNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="WorkoutDashboard" component={PlaceholderScreen} />
      <Stack.Screen name="WorkoutHistory" component={PlaceholderScreen} />
      <Stack.Screen name="ExerciseDetail" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
