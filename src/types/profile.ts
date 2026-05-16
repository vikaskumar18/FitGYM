export type PrimaryGoal = 'lose_fat' | 'build_muscle' | 'maintain' | 'athletic';
export type Somatotype = 'ectomorph' | 'mesomorph' | 'endomorph';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type Sex = 'male' | 'female' | 'prefer_not_to_say';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type WeightUnit = 'kg' | 'lbs';
export type MeasurementUnit = 'cm' | 'in';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface UserProfile {
  name: string;
  age: number;
  sex: Sex;
  weightKg: number;
  heightCm: number;
  primaryGoal: PrimaryGoal;
  somatotype: Somatotype;
  experienceLevel: ExperienceLevel;
  activityLevel: ActivityLevel;
  daysPerWeek: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  tdeeKcal: number;
  proteinTargetG: number;
  carbTargetG: number;
  fatTargetG: number;
  onboardingComplete: boolean;
  onboardingStep: 0 | 1 | 2 | 3 | 4;
  createdAt: string;
  updatedAt: string;
}
