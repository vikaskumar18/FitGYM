import { ID, Timestamped } from './common';

export type MuscleGroup =
  | 'chest' | 'back' | 'shoulders'
  | 'biceps' | 'triceps' | 'forearms'
  | 'quads' | 'hamstrings' | 'glutes' | 'calves'
  | 'core' | 'full_body' | 'cardio';

export type ExerciseType = 'weighted' | 'cardio' | 'bodyweight';

export interface ExerciseDefinition {
  id: ID;
  name: string;
  exerciseType: ExerciseType;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  description: string;
  instructions: string[];
  alternativeIds: ID[];
  equipment: string;
  isCustom: boolean;
}

export interface SetEntry {
  id: ID;
  reps: number;
  weightKg: number;
  isWarmup: boolean;
  isCompleted: boolean;
  rpe: number | null;
  rir: number | null;
  completedAt: string | null;
  supersetGroupId: string | null;
}

export interface CardioSetEntry {
  id: ID;
  targetDurationSeconds: number | null;
  targetDistanceMeters: number | null;
  actualDurationSeconds: number | null;
  actualDistanceMeters: number | null;
  caloriesBurned: number | null;
  avgHeartRate: number | null;
  isCompleted: boolean;
}

export interface WeightedWorkoutExercise {
  id: ID;
  type: 'weighted';
  exerciseDefinitionId: ID;
  sets: SetEntry[];
  notes: string;
  orderIndex: number;
  supersetGroupId: string | null;
}

export interface CardioWorkoutExercise {
  id: ID;
  type: 'cardio';
  exerciseDefinitionId: ID;
  sets: CardioSetEntry[];
  notes: string;
  orderIndex: number;
}

export type WorkoutExercise = WeightedWorkoutExercise | CardioWorkoutExercise;

export interface WorkoutSession extends Timestamped {
  id: ID;
  date: string;
  name: string;
  exercises: WorkoutExercise[];
  durationSeconds: number;
  notes: string;
  isTemplate: boolean;
  sourceSplitId: ID | null;
  sourceSplitDayIndex: number | null;
}

export interface ProgressiveOverloadConfig {
  exerciseId: ID;
  incrementKg: number;
  lastSuggestedAt: string | null;
  lastAcceptedAt: string | null;
  consecutiveSuccesses: number;
}
