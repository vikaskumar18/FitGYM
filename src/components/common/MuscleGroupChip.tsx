import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MuscleGroup } from '../../types/workout';
import { formatMuscleGroup } from '../../utils/formatters';
import { MUSCLE_COLORS } from '../../constants/theme';
import { spacing } from '../../constants/spacing';

interface Props {
  muscle: MuscleGroup;
  selected?: boolean;
  onPress?: () => void;
}

export function MuscleGroupChip({ muscle, selected, onPress }: Props) {
  const theme = useTheme();
  const color = MUSCLE_COLORS[muscle] ?? theme.colors.primary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? color : theme.colors.surfaceVariant,
          borderColor: color,
        },
      ]}
    >
      <Text
        variant="labelSmall"
        style={{ color: selected ? '#fff' : color }}
      >
        {formatMuscleGroup(muscle)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 99,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
});
