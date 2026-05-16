import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from '../types/navigation';
import MainNavigator from './MainNavigator';
import { ActiveWorkoutScreen } from '../screens/workout/ActiveWorkoutScreen';
import { ExercisePickerScreen } from '../screens/workout/ExercisePickerScreen';
import { LogMealScreen } from '../screens/nutrition/LogMealScreen';

function ProgramBuilderPreviewScreen() {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Program Preview</Text></View>;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={MainNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ActiveWorkout"
        component={ActiveWorkoutScreen}
        options={{ presentation: 'modal', headerShown: false }}
      />
      <Stack.Screen
        name="ExercisePicker"
        component={ExercisePickerScreen}
        options={{ presentation: 'modal', title: 'Add Exercise' }}
      />
      <Stack.Screen
        name="LogMeal"
        component={LogMealScreen}
        options={{ presentation: 'modal', title: 'Log Meal' }}
      />
      <Stack.Screen
        name="ProgramBuilderPreview"
        component={ProgramBuilderPreviewScreen}
        options={{ presentation: 'modal', title: 'Program Preview' }}
      />
    </Stack.Navigator>
  );
}
