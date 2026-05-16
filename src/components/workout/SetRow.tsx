import React from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
import { Text, useTheme, IconButton } from 'react-native-paper';
import { SetEntry } from '../../types/workout';
import { HoldableCheckbox } from '../common/HoldableCheckbox';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useFeatureFlag } from '../../hooks/useFeatureFlag';
import { convertWeightForDisplay, convertWeightToKg } from '../../utils/unitConversion';
import { spacing } from '../../constants/spacing';

interface Props {
  set: SetEntry;
  setNumber: number;
  onUpdate: (updates: Partial<SetEntry>) => void;
  onDelete: () => void;
  onToggleComplete: () => void;
}

export function SetRow({ set, setNumber, onUpdate, onDelete, onToggleComplete }: Props) {
  const theme = useTheme();
  const weightUnit = useSettingsStore((s) => s.weightUnit);
  const showRpeRir = useFeatureFlag('rpeRirTracking');

  const displayWeight = convertWeightForDisplay(set.weightKg, weightUnit);

  const inputStyle = [
    styles.input,
    {
      color: theme.colors.onSurface,
      borderBottomColor: theme.colors.outlineVariant,
      backgroundColor: set.isCompleted ? theme.colors.primaryContainer : 'transparent',
    },
  ];

  return (
    <View style={[styles.row, set.isWarmup && styles.warmup]}>
      <Text variant="labelMedium" style={[styles.num, { color: theme.colors.onSurfaceVariant }]}>
        {set.isWarmup ? 'W' : setNumber}
      </Text>

      <TextInput
        style={inputStyle}
        value={displayWeight > 0 ? String(displayWeight) : ''}
        placeholder="0"
        placeholderTextColor={theme.colors.onSurfaceVariant}
        keyboardType="decimal-pad"
        onChangeText={(t) => {
          const kg = convertWeightToKg(parseFloat(t) || 0, weightUnit);
          onUpdate({ weightKg: kg });
        }}
      />
      <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, width: 28 }}>
        {weightUnit}
      </Text>

      <TextInput
        style={inputStyle}
        value={set.reps > 0 ? String(set.reps) : ''}
        placeholder="0"
        placeholderTextColor={theme.colors.onSurfaceVariant}
        keyboardType="number-pad"
        onChangeText={(t) => onUpdate({ reps: parseInt(t) || 0 })}
      />
      <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, width: 28 }}>
        reps
      </Text>

      {showRpeRir && (
        <TextInput
          style={[inputStyle, { width: 40 }]}
          value={set.rpe != null ? String(set.rpe) : ''}
          placeholder="RPE"
          placeholderTextColor={theme.colors.onSurfaceVariant}
          keyboardType="decimal-pad"
          onChangeText={(t) => onUpdate({ rpe: parseFloat(t) || null })}
        />
      )}

      <HoldableCheckbox checked={set.isCompleted} onToggle={onToggleComplete} />
      <IconButton icon="delete-outline" size={18} onPress={onDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  warmup: { opacity: 0.7 },
  num: { width: 20, textAlign: 'center' },
  input: {
    width: 56,
    textAlign: 'center',
    borderBottomWidth: 1,
    paddingVertical: 4,
    fontSize: 14,
    borderRadius: 4,
    paddingHorizontal: 4,
  },
});
