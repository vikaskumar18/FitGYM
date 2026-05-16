import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, useTheme, List } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { SectionHeader } from '../../components/common/SectionHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { usePersonalRecords } from '../../hooks/usePersonalRecords';
import { useWeeklyVolume } from '../../hooks/useWeeklyVolume';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useProgressStore } from '../../store/useProgressStore';
import { formatWeight } from '../../utils/formatters';
import { ProgressStackParamList } from '../../types/navigation';
import { spacing } from '../../constants/spacing';

type Nav = NativeStackNavigationProp<ProgressStackParamList>;

export function ProgressDashboardScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const { personalRecords } = usePersonalRecords();
  const weeklyVolume = useWeeklyVolume();
  const weightUnit = useSettingsStore((s) => s.weightUnit);
  const measurements = useProgressStore((s) => s.measurements);

  const currentWeek = weeklyVolume[weeklyVolume.length - 1];
  const prevWeek = weeklyVolume[weeklyVolume.length - 2];
  const volumeDelta = currentWeek && prevWeek
    ? ((currentWeek.volumeKg - prevWeek.volumeKg) / Math.max(1, prevWeek.volumeKg)) * 100
    : 0;

  return (
    <ScreenWrapper>
      <Text variant="headlineSmall" style={{ marginBottom: spacing.md }}>Progress</Text>

      <SectionHeader title="This Week" />
      <Card style={{ backgroundColor: theme.colors.surfaceVariant }} elevation={0}>
        <Card.Content style={styles.weekCard}>
          <View style={styles.stat}>
            <Text variant="headlineMedium">{currentWeek?.sessionCount ?? 0}</Text>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Sessions</Text>
          </View>
          <View style={styles.stat}>
            <Text variant="headlineMedium">
              {formatWeight(currentWeek?.volumeKg ?? 0, weightUnit)}
            </Text>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Volume</Text>
          </View>
          <View style={styles.stat}>
            <Text variant="headlineMedium" style={{ color: volumeDelta >= 0 ? '#2E7D32' : '#C62828' }}>
              {volumeDelta >= 0 ? '+' : ''}{Math.round(volumeDelta)}%
            </Text>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>vs last week</Text>
          </View>
        </Card.Content>
      </Card>

      <SectionHeader
        title="Personal Records"
        action={
          <Text
            variant="labelSmall"
            style={{ color: theme.colors.primary }}
            onPress={() => navigation.navigate('PersonalRecords')}
          >
            See all
          </Text>
        }
      />
      {personalRecords.length === 0 ? (
        <EmptyState icon="trophy-outline" title="No PRs yet" subtitle="Complete workouts to track your best lifts." />
      ) : (
        personalRecords.slice(0, 5).map((pr) => (
          <Card key={pr.exerciseDefinitionId} style={{ backgroundColor: theme.colors.surfaceVariant, marginBottom: spacing.xs }} elevation={0}>
            <Card.Content style={styles.prRow}>
              <Text variant="bodyMedium" style={{ flex: 1 }}>{pr.exerciseName}</Text>
              <Text variant="titleSmall">{formatWeight(pr.bestWeightKg, weightUnit)} × {pr.bestReps}</Text>
            </Card.Content>
          </Card>
        ))
      )}

      <SectionHeader
        title="Measurements"
        action={
          <Text
            variant="labelSmall"
            style={{ color: theme.colors.primary }}
            onPress={() => navigation.navigate('BodyMeasurements')}
          >
            Add
          </Text>
        }
      />
      {measurements.length === 0 ? (
        <EmptyState icon="tape-measure" title="No measurements" subtitle="Track your body weight and measurements." />
      ) : (
        <Card style={{ backgroundColor: theme.colors.surfaceVariant }} elevation={0}>
          <Card.Content>
            <Text variant="bodyMedium">
              Latest: {measurements[0].weightKg}kg on {measurements[0].date}
            </Text>
          </Card.Content>
        </Card>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  weekCard: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: spacing.md },
  stat: { alignItems: 'center' },
  prRow: { flexDirection: 'row', alignItems: 'center' },
});
