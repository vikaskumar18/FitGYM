import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NutritionStackParamList } from '../types/navigation';
import { NutritionDashboardScreen } from '../screens/nutrition/NutritionDashboardScreen';

const Stack = createNativeStackNavigator<NutritionStackParamList>();

function PlaceholderScreen({ route }: any) {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>{route.name}</Text></View>;
}

export default function NutritionNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="NutritionDashboard" component={NutritionDashboardScreen} options={{ title: 'Nutrition' }} />
      <Stack.Screen name="MealHistory" component={PlaceholderScreen} options={{ title: 'Meal History' }} />
    </Stack.Navigator>
  );
}
