import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { MainTabParamList } from '../types/navigation';
import { useSettingsStore } from '../store/useSettingsStore';

import WorkoutNavigator from './WorkoutNavigator';
import NutritionNavigator from './NutritionNavigator';
import ProgressNavigator from './ProgressNavigator';
import SplitNavigator from './SplitNavigator';
import CoachNavigator from './CoachNavigator';
import SettingsNavigator from './SettingsNavigator';

// Placeholder home screen — replaced in Task 5
import { View, Text } from 'react-native';
function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator<MainTabParamList>();

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

const TAB_ICONS: Record<keyof MainTabParamList, { focused: IconName; unfocused: IconName }> = {
  Home: { focused: 'home', unfocused: 'home-outline' },
  Workout: { focused: 'dumbbell', unfocused: 'dumbbell' },
  Nutrition: { focused: 'food-apple', unfocused: 'food-apple-outline' },
  Progress: { focused: 'chart-line', unfocused: 'chart-line' },
  Split: { focused: 'calendar-check', unfocused: 'calendar-check-outline' },
  Coach: { focused: 'robot', unfocused: 'robot-outline' },
  Settings: { focused: 'cog', unfocused: 'cog-outline' },
};

export default function MainNavigator() {
  const theme = useTheme();
  const flags = useSettingsStore((s) => s.featureFlags);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.outlineVariant,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name as keyof MainTabParamList];
          const name = focused ? icons.focused : icons.unfocused;
          return <MaterialCommunityIcons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Workout" component={WorkoutNavigator} />
      {flags.nutritionTab && (
        <Tab.Screen name="Nutrition" component={NutritionNavigator} />
      )}
      {flags.progressTab && (
        <Tab.Screen name="Progress" component={ProgressNavigator} />
      )}
      {flags.splitTab && (
        <Tab.Screen name="Split" component={SplitNavigator} />
      )}
      {flags.coachTab && (
        <Tab.Screen name="Coach" component={CoachNavigator} />
      )}
      <Tab.Screen name="Settings" component={SettingsNavigator} />
    </Tab.Navigator>
  );
}
