import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, IconButton, useTheme } from 'react-native-paper';
import { useNutritionStore } from '../../store/useNutritionStore';
import { spacing } from '../../constants/spacing';

const STEP_ML = 250;
const GOAL_ML = 2500;

export function WaterTracker() {
  const theme = useTheme();
  const waterMl = useNutritionStore((s) => s.todayWaterMl);
  const addWater = useNutritionStore((s) => s.addWater);
  const removeWater = useNutritionStore((s) => s.removeWater);

  const glasses = Math.round(waterMl / STEP_ML);
  const pct = Math.min(1, waterMl / GOAL_ML);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.secondaryContainer }]}>
      <Text variant="titleSmall" style={{ color: theme.colors.onSecondaryContainer }}>
        💧 Water
      </Text>
      <View style={styles.controls}>
        <IconButton
          icon="minus"
          size={20}
          onPress={() => removeWater(STEP_ML)}
          disabled={waterMl === 0}
          iconColor={theme.colors.onSecondaryContainer}
        />
        <View style={styles.reading}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSecondaryContainer }}>
            {(waterMl / 1000).toFixed(1)}L
          </Text>
          <Text variant="labelSmall" style={{ color: theme.colors.onSecondaryContainer, opacity: 0.7 }}>
            {Math.round(pct * 100)}% of goal
          </Text>
        </View>
        <IconButton
          icon="plus"
          size={20}
          onPress={() => addWater(STEP_ML)}
          iconColor={theme.colors.onSecondaryContainer}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  controls: { flexDirection: 'row', alignItems: 'center' },
  reading: { alignItems: 'center', minWidth: 60 },
});
