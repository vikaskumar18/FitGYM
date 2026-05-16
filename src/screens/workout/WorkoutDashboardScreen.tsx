import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, useTheme, Chip } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { SectionHeader } from '../../components/common/SectionHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { useWeeklyVolume } from '../../hooks/useWeeklyVolume';
import { WorkoutStackParamList } from '../../types/navigation';
import { WorkoutSession } from '../../types/workout';
import { formatWeight } from '../../utils/formatters';
import { relativeDay } from '../../utils/dateHelpers';
import { sessionVolume } from '../../utils/calculations';
import { useSettingsStore } from '../../store/useSettingsStore';
import { spacing } from '../../constants/spacing';

type Nav = NativeStackNavigationProp<WorkoutStackParamList>;

function SessionRow({ session, onPress }: { session: WorkoutSession; onPress: () => void }) {
  const theme = useTheme();
  const weightUnit = useSettingsStore((s) => s.weightUnit);
  const vol = sessionVolume(session);
  return (
    <Card onPress={onPress} style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]} elevation={0}>
      <Card.Content style={styles.cardContent}>
        <View style={{ flex: 1 }}>
          <Text variant="titleSmall">{session.name}</Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {session.exercises.length} exercises · {formatWeight(vol, weightUnit)} volume
          </Text>
        </View>
        <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
          {relativeDay(session.date)}
        </Text>
      </Card.Content>
    </Card>
  );
}

export function WorkoutDashboardScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const sessions = useWorkoutStore((s) => s.sessions);
  const weeklyVolume = useWeeklyVolume();

  if (sessions.length === 0) {
    return (
      <ScreenWrapper>
        <EmptyState
          icon="dumbbell"
          title="No workouts yet"
          subtitle="Start your first workout to track your progress."
        />
      </ScreenWrapper>
    );
  }

  const totalThisWeek = weeklyVolume[weeklyVolume.length - 1]?.sessionCount ?? 0;

  return (
    <ScreenWrapper scrollable={false} padded={false}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.title}>Workouts</Text>
        <View style={styles.chips}>
          <Chip icon="fire">{totalThisWeek} this week</Chip>
        </View>
      </View>
      <FlatList
        data={sessions}
        keyExtractor={(s) => s.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <SessionRow
            session={item}
            onPress={() => navigation.navigate('WorkoutHistory')}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.base, paddingBottom: 0 },
  title: { marginBottom: spacing.sm },
  chips: { flexDirection: 'row', gap: spacing.xs, marginBottom: spacing.sm },
  list: { paddingHorizontal: spacing.base, paddingBottom: spacing.xl },
  card: { marginVertical: spacing.xs },
  cardContent: { flexDirection: 'row', alignItems: 'center' },
});
