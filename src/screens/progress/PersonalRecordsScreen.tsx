import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Card, Appbar, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { EmptyState } from '../../components/common/EmptyState';
import { usePersonalRecords } from '../../hooks/usePersonalRecords';
import { useSettingsStore } from '../../store/useSettingsStore';
import { formatWeight } from '../../utils/formatters';
import { spacing } from '../../constants/spacing';

export function PersonalRecordsScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const { personalRecords } = usePersonalRecords();
  const weightUnit = useSettingsStore((s) => s.weightUnit);

  return (
    <View style={[{ flex: 1 }, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Personal Records" />
      </Appbar.Header>

      {personalRecords.length === 0 ? (
        <EmptyState
          icon="trophy-outline"
          title="No PRs yet"
          subtitle="Complete workouts with weighted exercises to set records."
        />
      ) : (
        <FlatList
          data={personalRecords}
          keyExtractor={(pr) => pr.exerciseDefinitionId}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Card style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]} elevation={0}>
              <Card.Content style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleSmall">{item.exerciseName}</Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    {item.achievedAt}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text variant="titleMedium">
                    {formatWeight(item.bestWeightKg, weightUnit)} × {item.bestReps}
                  </Text>
                  <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    est. 1RM: {formatWeight(item.estimatedOneRepMaxKg, weightUnit)}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.base },
  card: { marginVertical: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center' },
});
