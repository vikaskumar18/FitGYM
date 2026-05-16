import { ID } from './common';
import { MicronutrientKey } from './nutrition';
import { MuscleGroup } from './workout';

export type MessageRole = 'user' | 'assistant';

export interface BaseCoachMessage {
  id: ID;
  role: MessageRole;
  timestamp: string;
  isStreaming?: boolean;
}

export interface TextCoachMessage extends BaseCoachMessage {
  type: 'text';
  content: string;
}

export interface CardCoachMessage extends BaseCoachMessage {
  type: 'card';
  card: CoachCard;
}

export type CoachMessage = TextCoachMessage | CardCoachMessage;

export interface ProgramDayExercise {
  exerciseId: string;
  exerciseName: string;
  sets: number;
  reps: number | string;
  restSeconds: number;
  notes?: string;
}

export interface ProgramDay {
  name: string;
  focusMuscles: string[];
  exercises: ProgramDayExercise[];
}

export interface ProgramCard {
  type: 'program';
  name: string;
  description: string;
  daysPerWeek: number;
  days: ProgramDay[];
  rationale: string;
}

export interface MealItem {
  name: string;
  time: string;
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  ingredients: Array<{ name: string; amountG: number }>;
}

export interface MealPlanCard {
  type: 'meal_plan';
  totalKcal: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
  meals: MealItem[];
  notes?: string;
}

export type InsightSeverity = 'info' | 'warning' | 'positive';

export interface WorkoutInsight {
  type: 'gap' | 'pr_approaching' | 'volume_trend' | 'consistency';
  muscleGroup?: MuscleGroup;
  daysSinceLastTrained?: number;
  message: string;
  severity: InsightSeverity;
}

export interface InsightCard {
  type: 'insight';
  weekLabel: string;
  summary: string;
  insights: WorkoutInsight[];
  sessionsCompleted: number;
  sessionsPlanned: number;
  volumeChangePercent?: number;
}

export interface ExerciseSuggestion {
  exerciseId: string;
  exerciseName: string;
  suggestedWeightKg: number;
  suggestedReps: number;
  previousWeightKg: number;
  previousReps: number;
}

export interface WorkoutSuggestionCard {
  type: 'workout_suggestion';
  suggestions: ExerciseSuggestion[];
}

export interface CoachingTipCard {
  type: 'coaching_tip';
  tip: string;
  context: string;
}

export type CoachCard =
  | ProgramCard
  | MealPlanCard
  | InsightCard
  | WorkoutSuggestionCard
  | CoachingTipCard;

export type AIFeatureTask =
  | 'chat'
  | 'programGeneration'
  | 'mealPlanning'
  | 'weeklyInsight'
  | 'historyAnalysis'
  | 'coachingTip';

export interface CoachContextSnapshot {
  profileName: string;
  primaryGoal: string;
  somatotype: string;
  age: number;
  weightKg: number;
  heightCm: number;
  experienceLevel: string;
  daysPerWeek: number;
  weightUnit: string;
  activeSplitName?: string;
  todaySplitDayName?: string;
  recentSessionSummaries: string[];
  muscleGaps: Array<{ muscle: string; daysSince: number }>;
  weeklyNutritionAvg: { kcal: number; proteinG: number; carbsG: number; fatG: number };
  deficientMicronutrients: MicronutrientKey[];
  top10PRs: string[];
}
