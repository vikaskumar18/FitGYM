import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, useTheme, IconButton } from 'react-native-paper';
import { ExerciseDefinition } from '../../types/workout';
import { MuscleGroupChip } from '../common/MuscleGroupChip';
import { spacing } from '../../constants/spacing';

interface Props {
  exercise: ExerciseDefinition;
  onPress?: () => void;
  onAlternatives?: () => void;
  compact?: boolean;
}

export function ExerciseCard({ exercise, onPress, onAlternatives, compact = false }: Props) {
  const theme = useTheme();
  return (
    <Card
      onPress={onPress}
      style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]}
      elevation={0}
    >
      <Card.Content style={styles.content}>
        <View style={styles.main}>
          <Text variant="titleSmall" numberOfLines={1} style={{ flex: 1 }}>
            {exercise.name}
          </Text>
          {!compact && (
            <View style={styles.chips}>
              <MuscleGroupChip muscle={exercise.primaryMuscle} />
            </View>
          )}
        </View>
        {!compact && (
          <View style={styles.meta}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {exercise.equipment}
            </Text>
            {onAlternatives && exercise.alternativeIds.length > 0 && (
              <TouchableOpacity onPress={onAlternatives} style={styles.altBtn}>
                <Text variant="labelSmall" style={{ color: theme.colors.primary }}>
                  {exercise.alternativeIds.length} alternatives
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: spacing.xs },
  content: { paddingVertical: spacing.sm },
  main: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  chips: { flexDirection: 'row', gap: spacing.xs },
  meta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xs },
  altBtn: { paddingVertical: 2 },
});
