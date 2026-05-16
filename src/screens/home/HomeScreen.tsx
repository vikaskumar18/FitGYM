import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, FAB, Card, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { SectionHeader } from '../../components/common/SectionHeader';
import { useDailyNutrition } from '../../hooks/useDailyNutrition';
import { useTodaySplitStatus } from '../../hooks/useTodaySplitStatus';
import { useMuscleCoverageGaps } from '../../hooks/useMuscleCoverageGaps';
import { useFeatureFlag } from '../../hooks/useFeatureFlag';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { RootStackParamList } from '../../types/navigation';
import { ProgressRing } from '../../components/common/ProgressRing';
import { spacing } from '../../constants/spacing';
import { formatDuration } from '../../utils/formatters';
import { todayISO } from '../../utils/dateHelpers';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const { totals, calorieGoal } = useDailyNutrition();
  const { status, dayLabel, exerciseCount } = useTodaySplitStatus();
  const gaps = useMuscleCoverageGaps();
  const showSummary = useFeatureFlag('homeDailySummaryCard');
  const showUpcoming = useFeatureFlag('homeUpcomingWorkoutCard');
  const showGaps = useFeatureFlag('homeMuscleGapWarning');
  const sessions = useWorkoutStore((s) => s.sessions);
  const todaySession = sessions.find((s) => s.date === todayISO());

  return (
    <ScreenWrapper>
      <Text variant="headlineMedium" style={styles.greeting}>
        Ready to train?
      </Text>

      {showSummary && (
        <>
          <SectionHeader title="Today" />
          <Card style={{ backgroundColor: theme.colors.surfaceVariant }}>
            <Card.Content style={styles.summaryRow}>
              <ProgressRing
                progress={calorieGoal > 0 ? totals.calories / calorieGoal : 0}
                size={70}
                label={`${Math.round(totals.calories)}`}
                sublabel="kcal"
              />
              <View style={{ flex: 1 }}>
                <Text variant="bodyMedium">
                  P {Math.round(totals.proteinG)}g · C {Math.round(totals.carbsG)}g · F {Math.round(totals.fatG)}g
                </Text>
                {todaySession && (
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.xs }}>
                    Workout: {todaySession.name} ({formatDuration(todaySession.durationSeconds)})
                  </Text>
                )}
              </View>
            </Card.Content>
          </Card>
        </>
      )}

      {showUpcoming && status !== 'no_program' && (
        <>
          <SectionHeader title="Up Next" />
          <Card
            style={{ backgroundColor: theme.colors.surfaceVariant }}
            onPress={() => {
              if (status === 'workout_pending') {
                navigation.navigate('ActiveWorkout', {});
              }
            }}
          >
            <Card.Content>
              <Text variant="titleSmall">{dayLabel}</Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {status === 'workout_done'
                  ? '✓ Completed today'
                  : status === 'rest_day'
                  ? 'Rest day'
                  : `${exerciseCount} exercises planned`}
              </Text>
            </Card.Content>
          </Card>
        </>
      )}

      {showGaps && gaps.length > 0 && (
        <>
          <SectionHeader title="Muscle Gaps" />
          <Card style={{ backgroundColor: theme.colors.errorContainer }}>
            <Card.Content>
              <Text variant="bodySmall" style={{ color: theme.colors.onErrorContainer }}>
                {gaps.slice(0, 3).map((g) => `${g.muscle} (${g.daysSince}d)`).join(' · ')} not trained recently
              </Text>
            </Card.Content>
          </Card>
        </>
      )}

      <FAB
        icon="dumbbell"
        label="Start Workout"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color={theme.colors.onPrimary}
        onPress={() => navigation.navigate('ActiveWorkout', {})}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  greeting: { marginBottom: spacing.md },
  summaryRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  fab: { position: 'absolute', bottom: spacing.xl, right: spacing.base, margin: 0 },
});
