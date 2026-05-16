import { useMemo } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { exerciseLibrary } from '../data/exerciseLibrary';
import { MuscleGroup } from '../types/workout';
import { daysSince } from '../utils/dateHelpers';

const TRAINING_MUSCLES: MuscleGroup[] = [
  'chest', 'back', 'shoulders', 'biceps', 'triceps',
  'quads', 'hamstrings', 'glutes', 'calves', 'core',
];

const GAP_THRESHOLD_DAYS = 4;

export function useMuscleCoverageGaps(): Array<{ muscle: MuscleGroup; daysSince: number }> {
  const sessions = useWorkoutStore((s) => s.sessions);

  return useMemo(() => {
    const lastTrained = new Map<MuscleGroup, string>();

    for (const session of [...sessions].reverse()) {
      for (const ex of session.exercises) {
        const def = exerciseLibrary.find((e) => e.id === ex.exerciseDefinitionId);
        if (!def) continue;
        const muscles: MuscleGroup[] = [def.primaryMuscle, ...def.secondaryMuscles];
        for (const m of muscles) {
          if (!lastTrained.has(m)) {
            lastTrained.set(m, session.date);
          }
        }
      }
    }

    return TRAINING_MUSCLES
      .map((muscle) => {
        const lastDate = lastTrained.get(muscle);
        const days = lastDate ? daysSince(lastDate) : 999;
        return { muscle, daysSince: days };
      })
      .filter((g) => g.daysSince >= GAP_THRESHOLD_DAYS)
      .sort((a, b) => b.daysSince - a.daysSince);
  }, [sessions]);
}
