import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplitStackParamList } from '../types/navigation';
import { SplitHubScreen } from '../screens/split/SplitHubScreen';
import { SplitBrowserScreen } from '../screens/split/SplitBrowserScreen';

const Stack = createNativeStackNavigator<SplitStackParamList>();

function PlaceholderScreen({ route }: any) {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>{route.name}</Text></View>;
}

export default function SplitNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SplitHub" component={SplitHubScreen} options={{ title: 'My Program' }} />
      <Stack.Screen name="SplitBrowser" component={SplitBrowserScreen} options={{ title: 'Programs' }} />
      <Stack.Screen name="SplitDetail" component={PlaceholderScreen} options={{ title: 'Program Detail' }} />
      <Stack.Screen name="SplitDayDetail" component={PlaceholderScreen} options={{ title: 'Day Detail' }} />
      <Stack.Screen name="SplitCalendar" component={PlaceholderScreen} options={{ title: 'Calendar' }} />
      <Stack.Screen name="SplitBuilder" component={PlaceholderScreen} options={{ title: 'Build Program' }} />
      <Stack.Screen name="SplitBuilderDayEditor" component={PlaceholderScreen} options={{ title: 'Edit Day' }} />
    </Stack.Navigator>
  );
}
