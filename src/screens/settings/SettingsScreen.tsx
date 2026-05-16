import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, List, Switch, Divider, useTheme, SegmentedButtons } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { useSettingsStore } from '../../store/useSettingsStore';
import { SettingsStackParamList } from '../../types/navigation';
import { spacing } from '../../constants/spacing';

type Nav = NativeStackNavigationProp<SettingsStackParamList>;

export function SettingsScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const {
    weightUnit, setWeightUnit,
    measurementUnit, setMeasurementUnit,
    themeMode, setThemeMode,
    featureFlags, setFeatureFlag,
  } = useSettingsStore();

  return (
    <ScreenWrapper>
      <Text variant="headlineSmall" style={{ marginBottom: spacing.md }}>Settings</Text>

      <List.Section>
        <List.Subheader>Profile</List.Subheader>
        <List.Item
          title="My Profile"
          description="Goals, body stats, experience"
          left={(p) => <List.Icon {...p} icon="account-outline" />}
          right={(p) => <List.Icon {...p} icon="chevron-right" />}
          onPress={() => navigation.navigate('Profile')}
        />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>Units</List.Subheader>
        <List.Item
          title="Weight Unit"
          description={weightUnit === 'kg' ? 'Kilograms' : 'Pounds'}
          left={(p) => <List.Icon {...p} icon="weight" />}
          right={() => (
            <SegmentedButtons
              value={weightUnit}
              onValueChange={(v) => setWeightUnit(v as 'kg' | 'lbs')}
              buttons={[
                { value: 'kg', label: 'kg' },
                { value: 'lbs', label: 'lbs' },
              ]}
              density="small"
            />
          )}
        />
        <List.Item
          title="Measurement Unit"
          description={measurementUnit === 'cm' ? 'Centimeters' : 'Inches'}
          left={(p) => <List.Icon {...p} icon="ruler" />}
          right={() => (
            <SegmentedButtons
              value={measurementUnit}
              onValueChange={(v) => setMeasurementUnit(v as 'cm' | 'in')}
              buttons={[
                { value: 'cm', label: 'cm' },
                { value: 'in', label: 'in' },
              ]}
              density="small"
            />
          )}
        />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>Appearance</List.Subheader>
        <List.Item
          title="Theme"
          left={(p) => <List.Icon {...p} icon="palette-outline" />}
          right={() => (
            <SegmentedButtons
              value={themeMode}
              onValueChange={(v) => setThemeMode(v as 'light' | 'dark' | 'system')}
              buttons={[
                { value: 'light', label: 'Light' },
                { value: 'dark', label: 'Dark' },
                { value: 'system', label: 'System' },
              ]}
              density="small"
            />
          )}
        />
      </List.Section>

      <Divider />

      <List.Section>
        <List.Subheader>Features</List.Subheader>
        <List.Item
          title="Feature Flags"
          description="Enable or disable optional features"
          left={(p) => <List.Icon {...p} icon="toggle-switch-outline" />}
          right={(p) => <List.Icon {...p} icon="chevron-right" />}
          onPress={() => navigation.navigate('FeatureFlagsHome')}
        />
        <List.Item
          title="AI Provider"
          description="Manage API keys and AI settings"
          left={(p) => <List.Icon {...p} icon="robot-outline" />}
          right={(p) => <List.Icon {...p} icon="chevron-right" />}
          onPress={() => navigation.navigate('AIProviderSelector')}
        />
      </List.Section>
    </ScreenWrapper>
  );
}
