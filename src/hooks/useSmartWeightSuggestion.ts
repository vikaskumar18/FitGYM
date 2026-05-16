import { useMemo } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { epley1RM } from '../utils/calculations';
import { SetEntry } from '../types/workout';

export interface WeightSuggestion {
  exerciseId: string;
  suggestedWeightKg: number;
  suggestedReps: number;
  previousWeightKg: number;
  previousReps: number;
  rationale: string;
}

export function useSmartWeightSuggestion(exerciseId: string, targetReps: number): WeightSuggestion | null {
  const sessions = useWorkoutStore((s) => s.sessions);

  return useMemo(() => {
    // Find last session containing this exercise
    for (const session of sessions) {
      const ex = session.exercises.find(
        (e) => e.exerciseDefinitionId === exerciseId && e.type === 'weighted',
      );
      if (!ex) continue;

      const completedSets = (ex.sets as SetEntry[]).filter(
        (s) => s.isCompleted && !s.isWarmup && s.weightKg > 0,
      );
      if (completedSets.length === 0) continue;

      const bestSet = completedSets.reduce((best, s) =>
        epley1RM(s.weightKg, s.reps) > epley1RM(best.weightKg, best.reps) ? s : best,
      );

      const e1RM = epley1RM(bestSet.weightKg, bestSet.reps);
      // Use ~70–80% 1RM for hypertrophy target reps
      const pct = targetReps <= 5 ? 0.85 : targetReps <= 8 ? 0.75 : 0.65;
      const suggested = Math.round((e1RM * pct) / 2.5) * 2.5;

      return {
        exerciseId,
        suggestedWeightKg: suggested,
        suggestedReps: targetReps,
        previousWeightKg: bestSet.weightKg,
        previousReps: bestSet.reps,
        rationale: `Based on last ${bestSet.weightKg}kg × ${bestSet.reps} (est. 1RM: ${Math.round(e1RM)}kg)`,
      };
    }

    return null;
  }, [sessions, exerciseId, targetReps]);
}
