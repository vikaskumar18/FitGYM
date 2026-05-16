import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Card, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { SectionHeader } from '../../components/common/SectionHeader';
import { SplitDayCard } from '../../components/split/SplitDayCard';
import { EmptyState } from '../../components/common/EmptyState';
import { useSplitDayPlan } from '../../hooks/useSplitDayPlan';
import { useTodaySplitStatus } from '../../hooks/useTodaySplitStatus';
import { useSplitTemplates } from '../../hooks/useSplitTemplates';
import { useSplitBuilder } from '../../hooks/useSplitBuilder';
import { SplitStackParamList } from '../../types/navigation';
import { spacing } from '../../constants/spacing';

// Navigate within Split stack; use useNavigation<any> for cross-stack (ActiveWorkout lives in Root)
type SplitNav = NativeStackNavigationProp<SplitStackParamList>;

export function SplitHubScreen() {
  const theme = useTheme();
  const navigation = useNavigation<any>();
  const todayPlan = useSplitDayPlan();
  const { status, dayLabel } = useTodaySplitStatus();
  const { activeSplit, deactivateSplit } = useSplitTemplates();
  const { startNewDraft } = useSplitBuilder();

  if (!activeSplit) {
    return (
      <ScreenWrapper>
        <EmptyState
          icon="calendar-check-outline"
          title="No program selected"
          subtitle="Pick a training program to follow daily recommendations."
          actionLabel="Browse Programs"
          onAction={() => navigation.navigate('SplitBrowser')}
        />
        <Button
          mode="outlined"
          onPress={() => { startNewDraft(); navigation.navigate('SplitBuilder', {}); }}
          style={styles.buildBtn}
          icon="plus"
        >
          Build My Own
        </Button>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text variant="headlineSmall">{activeSplit.snapshotTemplate.name}</Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Cycle {activeSplit.currentCycleNumber} · Day {activeSplit.currentCycleDayIndex + 1}
          </Text>
        </View>
        <Button mode="text" onPress={() => deactivateSplit()} textColor={theme.colors.error}>
          End
        </Button>
      </View>

      {todayPlan && (
        <>
          <SectionHeader title="Today" />
          <SplitDayCard
            plan={todayPlan}
            isToday
            onStart={() =>
              navigation.navigate('ActiveWorkout', {
                prefillExerciseIds: todayPlan.resolvedExercises.map((r) => r.selectedExerciseId),
                sourceSplitActiveSplitId: activeSplit.activeSplitId,
                sourceSplitDayIndex: activeSplit.currentCycleDayIndex,
              })
            }
            onPreview={() =>
              navigation.navigate('SplitDayDetail', {
                dayIndex: activeSplit.currentCycleDayIndex,
              })
            }
          />
        </>
      )}

      <View style={styles.actions}>
        <Button
          mode="outlined"
          icon="calendar"
          onPress={() => navigation.navigate('SplitCalendar')}
          style={{ flex: 1 }}
        >
          Calendar
        </Button>
        <Button
          mode="outlined"
          icon="book-open"
          onPress={() => navigation.navigate('SplitDetail', { templateId: activeSplit.templateId })}
          style={{ flex: 1 }}
        >
          Full Program
        </Button>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.sm },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  buildBtn: { marginTop: spacing.md },
});
