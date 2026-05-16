import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProgressStackParamList } from '../types/navigation';
import { ProgressDashboardScreen } from '../screens/progress/ProgressDashboardScreen';
import { BodyMeasurementsScreen } from '../screens/progress/BodyMeasurementsScreen';
import { PersonalRecordsScreen } from '../screens/progress/PersonalRecordsScreen';

const Stack = createNativeStackNavigator<ProgressStackParamList>();

function PlaceholderScreen({ route }: any) {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>{route.name}</Text></View>;
}

export default function ProgressNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProgressDashboard" component={ProgressDashboardScreen} options={{ title: 'Progress' }} />
      <Stack.Screen name="BodyMeasurements" component={BodyMeasurementsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="PersonalRecords" component={PersonalRecordsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="WeightHistory" component={PlaceholderScreen} options={{ title: 'Weight History' }} />
    </Stack.Navigator>
  );
}
