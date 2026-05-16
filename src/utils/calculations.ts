import { ActivityLevel, PrimaryGoal, Sex, UserProfile } from '../types/profile';
import { SetEntry, WorkoutExercise, WorkoutSession } from '../types/workout';

// ─── 1RM ────────────────────────────────────────────────────────────────────

export function epley1RM(weightKg: number, reps: number): number {
  if (reps === 1) return weightKg;
  return weightKg * (1 + reps / 30);
}

// ─── Volume ──────────────────────────────────────────────────────────────────

export function setVolume(set: SetEntry): number {
  return set.weightKg * set.reps;
}

export function exerciseVolume(exercise: WorkoutExercise): number {
  if (exercise.type === 'cardio') return 0;
  return exercise.sets
    .filter((s) => s.isCompleted && !s.isWarmup)
    .reduce((acc, s) => acc + setVolume(s), 0);
}

export function sessionVolume(session: WorkoutSession): number {
  return session.exercises.reduce((acc, ex) => acc + exerciseVolume(ex), 0);
}

// ─── TDEE / Macros ───────────────────────────────────────────────────────────

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calculateBMR(profile: Pick<UserProfile, 'sex' | 'weightKg' | 'heightCm' | 'age'>): number {
  const { sex, weightKg, heightCm, age } = profile;
  if (sex === 'male') {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  }
  // female and prefer_not_to_say use the female formula
  return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

export function calculateTDEE(
  profile: Pick<UserProfile, 'sex' | 'weightKg' | 'heightCm' | 'age' | 'activityLevel'>,
): number {
  return calculateBMR(profile) * ACTIVITY_MULTIPLIERS[profile.activityLevel];
}

const GOAL_KCAL_DELTA: Record<PrimaryGoal, number> = {
  lose_fat: -500,
  build_muscle: 300,
  maintain: 0,
  athletic: 200,
};

export function calculateCalorieTarget(tdee: number, goal: PrimaryGoal): number {
  return Math.round(tdee + GOAL_KCAL_DELTA[goal]);
}

export function calculateMacroTargets(
  profile: Pick<UserProfile, 'weightKg' | 'primaryGoal'>,
  kcalTarget: number,
): { proteinG: number; carbsG: number; fatG: number } {
  const { weightKg, primaryGoal } = profile;

  const proteinPerKg: Record<PrimaryGoal, number> = {
    lose_fat: 2.4,
    build_muscle: 2.2,
    maintain: 1.8,
    athletic: 2.0,
  };

  const proteinG = Math.round(weightKg * proteinPerKg[primaryGoal]);
  const fatG = Math.round((kcalTarget * 0.27) / 9);
  const carbsG = Math.round((kcalTarget - proteinG * 4 - fatG * 9) / 4);

  return { proteinG, carbsG, fatG };
}

// ─── Progressive Overload ────────────────────────────────────────────────────

export function shouldSuggestIncrement(consecutiveSuccesses: number): boolean {
  return consecutiveSuccesses >= 2;
}

// ─── Rest Timer ───────────────────────────────────────────────────────────────

export function recommendedRestSeconds(reps: number): number {
  if (reps <= 5) return 180; // strength
  if (reps <= 8) return 120; // hypertrophy
  return 60;                  // endurance
}
