import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WorkoutStackParamList } from '../types/navigation';
import { WorkoutDashboardScreen } from '../screens/workout/WorkoutDashboardScreen';

// History and detail screens are stubs until fully built
import { View, Text } from 'react-native';
function PlaceholderScreen({ route }: any) {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>{route.name}</Text></View>;
}

const Stack = createNativeStackNavigator<WorkoutStackParamList>();

export default function WorkoutNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="WorkoutDashboard" component={WorkoutDashboardScreen} options={{ title: 'Workouts' }} />
      <Stack.Screen name="WorkoutHistory" component={PlaceholderScreen} options={{ title: 'History' }} />
      <Stack.Screen name="ExerciseDetail" component={PlaceholderScreen} options={{ title: 'Exercise' }} />
    </Stack.Navigator>
  );
}
