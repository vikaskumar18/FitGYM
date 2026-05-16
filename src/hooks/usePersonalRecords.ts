import { useMemo } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { useProgressStore } from '../store/useProgressStore';
import { epley1RM } from '../utils/calculations';
import { SetEntry, WorkoutExercise } from '../types/workout';
import { PersonalRecord } from '../types/progress';

function bestSetVolume(exercises: WorkoutExercise[]): Map<string, { weightKg: number; reps: number; e1RM: number }> {
  const map = new Map<string, { weightKg: number; reps: number; e1RM: number }>();
  for (const ex of exercises) {
    if (ex.type !== 'weighted') continue;
    for (const set of ex.sets as SetEntry[]) {
      if (!set.isCompleted || set.isWarmup) continue;
      const e1RM = epley1RM(set.weightKg, set.reps);
      const existing = map.get(ex.exerciseDefinitionId);
      if (!existing || e1RM > existing.e1RM) {
        map.set(ex.exerciseDefinitionId, { weightKg: set.weightKg, reps: set.reps, e1RM });
      }
    }
  }
  return map;
}

export function usePersonalRecords() {
  const sessions = useWorkoutStore((s) => s.sessions);
  const storedPRs = useProgressStore((s) => s.personalRecords);
  const upsertPR = useProgressStore((s) => s.upsertPR);

  const derivedPRs = useMemo<PersonalRecord[]>(() => {
    const best = new Map<string, { weightKg: number; reps: number; e1RM: number; date: string }>();

    for (const session of sessions) {
      const bests = bestSetVolume(session.exercises);
      for (const [exId, data] of bests) {
        const existing = best.get(exId);
        if (!existing || data.e1RM > existing.e1RM) {
          best.set(exId, { ...data, date: session.date });
        }
      }
    }

    return Array.from(best.entries()).map(([exId, data]) => ({
      id: exId,
      exerciseDefinitionId: exId,
      weightKg: data.weightKg,
      reps: data.reps,
      estimatedOneRepMaxKg: data.e1RM,
      achievedDate: data.date,
      createdAt: data.date,
      updatedAt: data.date,
    }));
  }, [sessions]);

  function getPR(exerciseId: string): PersonalRecord | undefined {
    return derivedPRs.find((pr) => pr.exerciseDefinitionId === exerciseId);
  }

  return { personalRecords: derivedPRs, getPR };
}
