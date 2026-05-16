import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, Appbar, FAB, Button, useTheme, TextInput } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SetRow } from '../../components/workout/SetRow';
import { RestTimer } from '../../components/workout/RestTimer';
import { EmptyState } from '../../components/common/EmptyState';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { useWorkoutIntegration } from '../../hooks/useWorkoutIntegration';
import { useActiveWorkout } from '../../hooks/useActiveWorkout';
import { useFeatureFlag } from '../../hooks/useFeatureFlag';
import { RootStackParamList } from '../../types/navigation';
import { WorkoutExercise, SetEntry } from '../../types/workout';
import { exerciseLibrary } from '../../data/exerciseLibrary';
import { formatDuration } from '../../utils/formatters';
import { spacing } from '../../constants/spacing';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'ActiveWorkout'>;

function ExerciseSection({ exercise }: { exercise: WorkoutExercise }) {
  const theme = useTheme();
  const updateSet = useWorkoutStore((s) => s.updateSet);
  const deleteSet = useWorkoutStore((s) => s.deleteSet);
  const toggleSetComplete = useWorkoutStore((s) => s.toggleSetComplete);
  const addSet = useWorkoutStore((s) => s.addSet);
  const showRestTimer = useFeatureFlag('restTimer');
  const [showTimer, setShowTimer] = useState(false);
  const def = exerciseLibrary.find((e) => e.id === exercise.exerciseDefinitionId);

  return (
    <View style={[styles.exerciseSection, { borderLeftColor: theme.colors.primary }]}>
      <Text variant="titleSmall" style={{ marginBottom: spacing.xs }}>
        {def?.name ?? 'Unknown Exercise'}
      </Text>
      {exercise.type === 'weighted' &&
        (exercise.sets as SetEntry[]).map((set, idx) => (
          <SetRow
            key={set.id}
            set={set}
            setNumber={idx + 1}
            onUpdate={(updates) => updateSet(exercise.id, set.id, updates)}
            onDelete={() => deleteSet(exercise.id, set.id)}
            onToggleComplete={() => {
              toggleSetComplete(exercise.id, set.id);
              if (!set.isCompleted && showRestTimer) {
                setShowTimer(true);
              }
            }}
          />
        ))}
      {showTimer && <RestTimer onDismiss={() => setShowTimer(false)} />}
      <Button
        mode="text"
        onPress={() => addSet(exercise.id)}
        style={{ alignSelf: 'flex-start' }}
        icon="plus"
      >
        Add Set
      </Button>
    </View>
  );
}

export function ActiveWorkoutScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { prefillExerciseIds, sourceSplitActiveSplitId, sourceSplitDayIndex } = route.params ?? {};

  const startSession = useWorkoutStore((s) => s.startSession);
  const discardSession = useWorkoutStore((s) => s.discardSession);
  const updateSessionName = useWorkoutStore((s) => s.updateSessionName);
  const { activeSession, elapsedSeconds } = useActiveWorkout();
  const { completeWorkout } = useWorkoutIntegration();

  useEffect(() => {
    if (!activeSession) {
      startSession(prefillExerciseIds, sourceSplitActiveSplitId, sourceSplitDayIndex);
    }
  }, []);

  if (!activeSession) {
    return <View style={{ flex: 1, backgroundColor: theme.colors.background }} />;
  }

  const handleFinish = () => {
    Alert.alert('Finish Workout?', 'Your workout will be saved.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Finish',
        onPress: async () => {
          await completeWorkout(elapsedSeconds);
          navigation.goBack();
        },
      },
    ]);
  };

  const handleDiscard = () => {
    Alert.alert('Discard Workout?', 'All progress will be lost.', [
      { text: 'Keep Going', style: 'cancel' },
      {
        text: 'Discard',
        style: 'destructive',
        onPress: () => {
          discardSession();
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Action icon="close" onPress={handleDiscard} />
        <Appbar.Content
          title={
            <TextInput
              value={activeSession.name}
              onChangeText={updateSessionName}
              style={styles.nameInput}
              dense
              underlineColor="transparent"
              activeUnderlineColor={theme.colors.primary}
            />
          }
          subtitle={formatDuration(elapsedSeconds)}
        />
        <Appbar.Action icon="plus" onPress={() => navigation.navigate('ExercisePicker', { sessionId: activeSession.id })} />
      </Appbar.Header>

      {activeSession.exercises.length === 0 ? (
        <EmptyState
          icon="dumbbell"
          title="No exercises yet"
          subtitle="Tap + to add exercises"
          actionLabel="Add Exercise"
          onAction={() => navigation.navigate('ExercisePicker', { sessionId: activeSession.id })}
        />
      ) : (
        <FlatList
          data={activeSession.exercises}
          keyExtractor={(ex) => ex.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <ExerciseSection exercise={item} />}
        />
      )}

      <View style={[styles.footer, { backgroundColor: theme.colors.surface }]}>
        <Button mode="contained" onPress={handleFinish} style={{ flex: 1 }}>
          Finish Workout
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  nameInput: { backgroundColor: 'transparent', fontSize: 16 },
  list: { padding: spacing.base, paddingBottom: 100 },
  exerciseSection: {
    marginBottom: spacing.lg,
    paddingLeft: spacing.sm,
    borderLeftWidth: 3,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.base,
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
