import { ID, Timestamped } from './common';
import { MuscleGroup } from './workout';

export type SplitTemplateOrigin = 'manual' | 'ai_generated' | 'builtin';
export type DayType = 'training' | 'rest' | 'active_recovery';
export type SplitCategory =
  | 'push_pull_legs' | 'upper_lower' | 'bro_split'
  | 'arnold_split' | 'full_body' | 'phul' | 'custom';

export interface SplitExerciseSlot {
  slotId: ID;
  primaryExerciseId: ID;
  alternativeIds: ID[];
  sets: number;
  repsMin: number;
  repsMax: number;
  restSeconds: number;
  supersetGroupId: string | null;
  weightIncreaseKg: number;
  notes: string;
}

export interface SplitDay {
  dayIndex: number;
  label: string;
  dayType: DayType;
  targetMuscleGroups: MuscleGroup[];
  exerciseSlots: SplitExerciseSlot[];
  estimatedDurationMinutes?: number;
  notes: string;
}

export interface SplitTemplate {
  templateId: ID;
  name: string;
  description: string;
  category: SplitCategory;
  cycleLengthDays: number;
  days: SplitDay[];
  isBuiltIn: boolean;
  origin: SplitTemplateOrigin;
  isUserSaved: boolean;
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  targetFrequencyPerWeek: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ActiveSplit {
  activeSplitId: ID;
  templateId: ID;
  snapshotTemplate: SplitTemplate;
  startDate: string;
  currentCycleDayIndex: number;
  currentCycleNumber: number;
  totalWorkoutsCompleted: number;
  isPaused: boolean;
  pausedAt?: string;
}

export interface SlotRotationEntry {
  slotId: ID;
  lastUsedExerciseId: ID;
  lastUsedAt: string;
  timesCompleted: number;
  rotationIndex: number;
}

export type SlotRotationMap = Record<string, SlotRotationEntry>;

export interface SplitSessionLog {
  logId: ID;
  activeSplitId: ID;
  workoutSessionId: ID;
  cycleDayIndex: number;
  cycleNumber: number;
  completedAt: string;
}

export interface ResolvedExerciseSlot {
  slot: SplitExerciseSlot;
  selectedExerciseId: ID;
  selectedExerciseName: string;
  isAlternative: boolean;
}

export interface ResolvedDayPlan {
  splitDay: SplitDay;
  resolvedExercises: ResolvedExerciseSlot[];
  isToday: boolean;
  calendarDate?: string;
}

export interface SplitBuilderDraft {
  id: ID;
  name: string;
  daysPerWeek: number;
  days: SplitDay[];
  currentStepIndex: number;
  isEditing: boolean;
  sourceTemplateId: ID | null;
}
