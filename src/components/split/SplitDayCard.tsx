import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Button, useTheme } from 'react-native-paper';
import { ResolvedDayPlan } from '../../types/split';
import { MuscleGroupChip } from '../common/MuscleGroupChip';
import { spacing } from '../../constants/spacing';

interface Props {
  plan: ResolvedDayPlan;
  isToday?: boolean;
  onStart?: () => void;
  onPreview?: () => void;
}

export function SplitDayCard({ plan, isToday, onStart, onPreview }: Props) {
  const theme = useTheme();
  const { splitDay, resolvedExercises } = plan;

  return (
    <Card
      style={[
        styles.card,
        {
          backgroundColor: isToday ? theme.colors.primaryContainer : theme.colors.surfaceVariant,
        },
      ]}
      elevation={0}
      onPress={onPreview}
    >
      <Card.Content>
        <View style={styles.header}>
          <Text
            variant="titleMedium"
            style={{ color: isToday ? theme.colors.onPrimaryContainer : theme.colors.onSurface }}
          >
            {splitDay.label}
          </Text>
          {isToday && (
            <Text variant="labelSmall" style={{ color: theme.colors.onPrimaryContainer }}>
              TODAY
            </Text>
          )}
        </View>

        <View style={styles.muscles}>
          {splitDay.targetMuscleGroups.slice(0, 3).map((m) => (
            <MuscleGroupChip key={m} muscle={m} />
          ))}
        </View>

        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.xs }}
        >
          {resolvedExercises.length} exercises
        </Text>

        {isToday && onStart && (
          <Button
            mode="contained"
            onPress={onStart}
            style={styles.startBtn}
            contentStyle={{ paddingVertical: 2 }}
          >
            Start Today's Workout
          </Button>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: spacing.xs },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  muscles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.xs },
  startBtn: { marginTop: spacing.md },
});
