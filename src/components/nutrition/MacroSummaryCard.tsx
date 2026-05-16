import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { ProgressRing } from '../common/ProgressRing';
import { spacing } from '../../constants/spacing';

interface Props {
  calories: number;
  calorieGoal: number;
  proteinG: number;
  proteinGoal: number;
  carbsG: number;
  carbsGoal: number;
  fatG: number;
  fatGoal: number;
}

interface MacroItemProps {
  label: string;
  current: number;
  target: number;
  color: string;
}

function MacroItem({ label, current, target, color }: MacroItemProps) {
  const theme = useTheme();
  return (
    <View style={styles.macroItem}>
      <Text variant="labelSmall" style={{ color }}>{label}</Text>
      <Text variant="titleSmall">{Math.round(current)}g</Text>
      <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>/ {target}g</Text>
    </View>
  );
}

export function MacroSummaryCard({
  calories, calorieGoal,
  proteinG, proteinGoal,
  carbsG, carbsGoal,
  fatG, fatGoal,
}: Props) {
  const theme = useTheme();
  const remaining = Math.max(0, calorieGoal - calories);

  return (
    <Card style={{ backgroundColor: theme.colors.surface }}>
      <Card.Content style={styles.content}>
        <ProgressRing
          progress={calorieGoal > 0 ? calories / calorieGoal : 0}
          size={100}
          label={String(Math.round(calories))}
          sublabel="kcal"
        />
        <View style={styles.macros}>
          <MacroItem label="Protein" current={proteinG} target={proteinGoal} color="#FF6B6B" />
          <MacroItem label="Carbs" current={carbsG} target={carbsGoal} color="#4ECDC4" />
          <MacroItem label="Fat" current={fatG} target={fatGoal} color="#FFE66D" />
        </View>
        <View style={styles.remaining}>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>Remaining</Text>
          <Text variant="titleMedium">{remaining} kcal</Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.base },
  macros: { flex: 1, gap: spacing.xs },
  macroItem: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs },
  remaining: { alignItems: 'center' },
});
