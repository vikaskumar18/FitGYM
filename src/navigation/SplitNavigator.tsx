import React from 'react';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SplitStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<SplitStackParamList>();

function PlaceholderScreen({ route }: any) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route.name}</Text>
    </View>
  );
}

export default function SplitNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SplitHub" component={PlaceholderScreen} />
      <Stack.Screen name="SplitBrowser" component={PlaceholderScreen} />
      <Stack.Screen name="SplitDetail" component={PlaceholderScreen} />
      <Stack.Screen name="SplitDayDetail" component={PlaceholderScreen} />
      <Stack.Screen name="SplitCalendar" component={PlaceholderScreen} />
      <Stack.Screen name="SplitBuilder" component={PlaceholderScreen} />
      <Stack.Screen name="SplitBuilderDayEditor" component={PlaceholderScreen} />
    </Stack.Navigator>
  );
}
