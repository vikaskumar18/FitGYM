import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme, IconButton } from 'react-native-paper';
import { MealEntry } from '../../types/nutrition';
import { Badge } from '../common/Badge';
import { spacing } from '../../constants/spacing';

interface Props {
  meal: MealEntry;
  onEdit?: () => void;
  onDelete?: () => void;
}

const MEAL_TIMING_LABELS: Record<string, { label: string; variant: 'primary' | 'secondary' | 'success' }> = {
  pre_workout: { label: 'PRE', variant: 'primary' },
  post_workout: { label: 'POST', variant: 'success' },
  neutral: { label: '', variant: 'secondary' },
};

export function MealCard({ meal, onEdit, onDelete }: Props) {
  const theme = useTheme();
  const timing = MEAL_TIMING_LABELS[meal.mealTiming];

  return (
    <Card style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]} elevation={0}>
      <Card.Content style={styles.content}>
        <View style={styles.top}>
          <View style={styles.nameRow}>
            <Text variant="titleSmall" numberOfLines={1} style={{ flex: 1 }}>
              {meal.name}
            </Text>
            {timing.label ? <Badge label={timing.label} variant={timing.variant} /> : null}
          </View>
          <View style={styles.actions}>
            {onEdit && <IconButton icon="pencil-outline" size={18} onPress={onEdit} />}
            {onDelete && <IconButton icon="delete-outline" size={18} onPress={onDelete} />}
          </View>
        </View>
        <View style={styles.macros}>
          <Text variant="bodySmall">{Math.round(meal.calories)} kcal</Text>
          <Text variant="bodySmall" style={{ color: '#FF6B6B' }}>
            P {Math.round(meal.macros.proteinG)}g
          </Text>
          <Text variant="bodySmall" style={{ color: '#4ECDC4' }}>
            C {Math.round(meal.macros.carbsG)}g
          </Text>
          <Text variant="bodySmall" style={{ color: '#FFE66D' }}>
            F {Math.round(meal.macros.fatG)}g
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: spacing.xs },
  content: { paddingVertical: spacing.sm },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nameRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  actions: { flexDirection: 'row' },
  macros: { flexDirection: 'row', gap: spacing.base, marginTop: spacing.xs },
});
