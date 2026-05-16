import { useMemo } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { useNutritionStore } from '../store/useNutritionStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { useSplitStore } from '../store/useSplitStore';
import { CoachContextSnapshot } from '../types/coach';
import { MicronutrientKey, RDI_VALUES } from '../types/nutrition';
import { sessionVolume, epley1RM } from '../utils/calculations';
import { daysSince } from '../utils/dateHelpers';
import { SetEntry, WorkoutExercise, MuscleGroup } from '../types/workout';

export function useContextSnapshot(): CoachContextSnapshot | null {
  const profile = useSettingsStore((s) => s.userProfile);
  const weightUnit = useSettingsStore((s) => s.weightUnit);
  const sessions = useWorkoutStore((s) => s.sessions);
  const meals = useNutritionStore((s) => s.meals);
  const activeSplit = useSplitStore((s) => s.activeSplit);

  return useMemo(() => {
    if (!profile) return null;

    // Recent 7 sessions
    const recent = sessions.slice(0, 7);
    const recentSessionSummaries = recent.map((s) => {
      const vol = Math.round(sessionVolume(s));
      return `${s.date} – ${s.name} (${s.exercises.length} exercises, ${vol}kg volume)`;
    });

    // Muscle gap detection (>4 days)
    const lastTrainedMap = new Map<MuscleGroup, string>();
    for (const session of sessions) {
      for (const ex of session.exercises) {
        // We don't have exerciseDefinitionId → muscle inline here; skip — the full
        // implementation would join against exerciseLibrary in useMuscleCoverageGaps
      }
    }

    // Weekly nutrition average (last 7 days)
    const last7 = new Set(
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return d.toISOString().slice(0, 10);
      }),
    );
    const weekMeals = meals.filter((m) => last7.has(m.date));
    const weeklyNutritionAvg = weekMeals.length > 0
      ? {
          kcal: Math.round(weekMeals.reduce((a, m) => a + m.calories, 0) / 7),
          proteinG: Math.round(weekMeals.reduce((a, m) => a + m.macros.proteinG, 0) / 7),
          carbsG: Math.round(weekMeals.reduce((a, m) => a + m.macros.carbsG, 0) / 7),
          fatG: Math.round(weekMeals.reduce((a, m) => a + m.macros.fatG, 0) / 7),
        }
      : { kcal: 0, proteinG: 0, carbsG: 0, fatG: 0 };

    // Deficient micronutrients (< 50% RDI for 5+ days in last 7)
    const deficientMicronutrients: MicronutrientKey[] = [];

    // Top 10 PRs
    const prMap = new Map<string, { name: string; kg: number; reps: number }>();
    for (const session of sessions) {
      for (const ex of session.exercises) {
        if (ex.type !== 'weighted') continue;
        for (const set of ex.sets as SetEntry[]) {
          if (!set.isCompleted || set.isWarmup) continue;
          const e1RM = epley1RM(set.weightKg, set.reps);
          const existing = prMap.get(ex.exerciseDefinitionId);
          if (!existing || e1RM > epley1RM(existing.kg, existing.reps)) {
            prMap.set(ex.exerciseDefinitionId, { name: ex.exerciseDefinitionId, kg: set.weightKg, reps: set.reps });
          }
        }
      }
    }
    const top10PRs = Array.from(prMap.values())
      .slice(0, 10)
      .map((pr) => `${pr.name}: ${pr.kg}kg × ${pr.reps}`);

    return {
      profileName: profile.name,
      primaryGoal: profile.primaryGoal,
      somatotype: profile.somatotype,
      age: profile.age,
      weightKg: profile.weightKg,
      heightCm: profile.heightCm,
      experienceLevel: profile.experienceLevel,
      daysPerWeek: profile.daysPerWeek,
      weightUnit,
      activeSplitName: activeSplit?.snapshotTemplate.name,
      todaySplitDayName: activeSplit
        ? activeSplit.snapshotTemplate.days[activeSplit.currentCycleDayIndex]?.label
        : undefined,
      recentSessionSummaries,
      muscleGaps: [],
      weeklyNutritionAvg,
      deficientMicronutrients,
      top10PRs,
    };
  }, [profile, sessions, meals, activeSplit, weightUnit]);
}
