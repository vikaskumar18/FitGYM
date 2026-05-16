import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { spacing } from '../../constants/spacing';

interface MacroEntry {
  label: string;
  current: number;
  target: number;
  color: string;
}

interface Props {
  protein: MacroEntry;
  carbs: MacroEntry;
  fat: MacroEntry;
  compact?: boolean;
}

function MacroSegment({ entry, compact }: { entry: MacroEntry; compact: boolean }) {
  const pct = Math.min(1, entry.target > 0 ? entry.current / entry.target : 0);
  return (
    <View style={styles.segment}>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: entry.color }]} />
      </View>
      {!compact && (
        <View style={styles.labels}>
          <Text variant="labelSmall" style={{ color: entry.color }}>
            {entry.label}
          </Text>
          <Text variant="labelSmall">
            {Math.round(entry.current)}g
          </Text>
        </View>
      )}
    </View>
  );
}

export function MacroBar({ protein, carbs, fat, compact = false }: Props) {
  const theme = useTheme();
  return (
    <View style={styles.container}>
      <MacroSegment entry={protein} compact={compact} />
      <MacroSegment entry={carbs} compact={compact} />
      <MacroSegment entry={fat} compact={compact} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  segment: { flex: 1 },
  barTrack: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 99,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 99 },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
});
