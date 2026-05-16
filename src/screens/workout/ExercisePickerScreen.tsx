import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Searchbar, Text, useTheme, SegmentedButtons } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ExerciseCard } from '../../components/workout/ExerciseCard';
import { MuscleGroupChip } from '../../components/common/MuscleGroupChip';
import { useExerciseLibrary } from '../../hooks/useExerciseLibrary';
import { useWorkoutStore } from '../../store/useWorkoutStore';
import { RootStackParamList } from '../../types/navigation';
import { MuscleGroup } from '../../types/workout';
import { spacing } from '../../constants/spacing';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const MUSCLE_FILTERS: MuscleGroup[] = [
  'chest', 'back', 'shoulders', 'biceps', 'triceps',
  'quads', 'hamstrings', 'glutes', 'core', 'cardio',
];

export function ExercisePickerScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const [query, setQuery] = useState('');
  const [muscleFilter, setMuscleFilter] = useState<MuscleGroup | null>(null);
  const { exercises } = useExerciseLibrary(query, muscleFilter);
  const addExercise = useWorkoutStore((s) => s.addExercise);

  const handleSelect = (exerciseId: string, type: 'weighted' | 'cardio') => {
    addExercise(exerciseId, type);
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder="Search exercises..."
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />
      <FlatList
        data={MUSCLE_FILTERS}
        keyExtractor={(m) => m}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterList}
        renderItem={({ item }) => (
          <MuscleGroupChip
            muscle={item}
            selected={muscleFilter === item}
            onPress={() => setMuscleFilter(muscleFilter === item ? null : item)}
          />
        )}
      />
      <FlatList
        data={exercises}
        keyExtractor={(e) => e.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onPress={() => handleSelect(item.id, item.exerciseType === 'cardio' ? 'cardio' : 'weighted')}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  search: { margin: spacing.base },
  filterList: { paddingHorizontal: spacing.base, paddingBottom: spacing.sm, gap: spacing.xs },
  list: { paddingHorizontal: spacing.base, paddingBottom: spacing.xl },
});
