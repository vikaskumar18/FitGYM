import { useMemo, useState } from 'react';
import { exerciseLibrary } from '../data/exerciseLibrary';
import { ExerciseDefinition, MuscleGroup } from '../types/workout';

export function useExerciseLibrary(query = '', muscleFilter: MuscleGroup | null = null) {
  const filtered = useMemo(() => {
    let list = exerciseLibrary;
    if (muscleFilter) {
      list = list.filter(
        (e) => e.primaryMuscle === muscleFilter || e.secondaryMuscles.includes(muscleFilter),
      );
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((e) => e.name.toLowerCase().includes(q));
    }
    return list;
  }, [query, muscleFilter]);

  function getById(id: string): ExerciseDefinition | undefined {
    return exerciseLibrary.find((e) => e.id === id);
  }

  function getAlternatives(id: string): ExerciseDefinition[] {
    const def = getById(id);
    if (!def) return [];
    return def.alternativeIds
      .map((altId) => getById(altId))
      .filter((e): e is ExerciseDefinition => e !== undefined);
  }

  return { exercises: filtered, getById, getAlternatives };
}
