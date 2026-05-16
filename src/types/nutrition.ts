import { ID, Timestamped } from './common';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'other';
export type MealTiming = 'pre_workout' | 'post_workout' | 'neutral';

export type MicronutrientKey =
  | 'vitamin_a' | 'vitamin_c' | 'vitamin_d' | 'vitamin_b12'
  | 'iron' | 'calcium' | 'zinc' | 'magnesium' | 'potassium';

export interface Macros {
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface MealEntry extends Timestamped {
  id: ID;
  date: string;
  mealType: MealType;
  name: string;
  calories: number;
  macros: Macros;
  notes: string;
  mealTiming: MealTiming;
  micronutrients: Partial<Record<MicronutrientKey, number>>;
}

export interface DailyNutritionGoal {
  calories: number;
  macros: Macros;
  waterMl: number;
  micronutrientTargets: Partial<Record<MicronutrientKey, number>>;
}

export interface DailyMicronutrients {
  date: string;
  nutrients: Partial<Record<MicronutrientKey, number>>;
}

export const RDI_VALUES: Record<MicronutrientKey, { amount: number; unit: string }> = {
  vitamin_a:   { amount: 900,   unit: 'μg' },
  vitamin_c:   { amount: 90,    unit: 'mg' },
  vitamin_d:   { amount: 20,    unit: 'μg' },
  vitamin_b12: { amount: 2.4,   unit: 'μg' },
  iron:        { amount: 8,     unit: 'mg' },
  calcium:     { amount: 1000,  unit: 'mg' },
  zinc:        { amount: 11,    unit: 'mg' },
  magnesium:   { amount: 420,   unit: 'mg' },
  potassium:   { amount: 4700,  unit: 'mg' },
};
