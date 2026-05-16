import { NavigatorScreenParams } from '@react-navigation/native';
import { ID } from './common';
import { ProgramCard } from './coach';
import { AIProviderID } from './aiProvider';

export type WorkoutStackParamList = {
  WorkoutDashboard: undefined;
  WorkoutHistory: undefined;
  ExerciseDetail: { exerciseId: ID };
};

export type NutritionStackParamList = {
  NutritionDashboard: undefined;
  MealHistory: undefined;
};

export type ProgressStackParamList = {
  ProgressDashboard: undefined;
  BodyMeasurements: undefined;
  PersonalRecords: undefined;
  WeightHistory: undefined;
};

export type SplitStackParamList = {
  SplitHub: undefined;
  SplitBrowser: undefined;
  SplitDetail: { templateId: ID; readonly?: boolean };
  SplitDayDetail: { dayIndex: number; preview?: boolean };
  SplitCalendar: undefined;
  SplitBuilder: { existingTemplateId?: ID };
  SplitBuilderDayEditor: { dayIndex: number };
};

export type CoachStackParamList = {
  CoachHome: undefined;
  NutrientDetail: undefined;
};

export type SettingsStackParamList = {
  Settings: undefined;
  Profile: undefined;
  FeatureFlagsHome: undefined;
  FeatureFlagsTabs: undefined;
  FeatureFlagsWorkout: undefined;
  FeatureFlagsNutrition: undefined;
  FeatureFlagsProgress: undefined;
  FeatureFlagsCoach: undefined;
  FeatureFlagsAdvanced: undefined;
  AIProviderSelector: undefined;
  AIKeyEntry: { providerId: AIProviderID };
  ScheduleSettings: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Workout: NavigatorScreenParams<WorkoutStackParamList>;
  Nutrition: NavigatorScreenParams<NutritionStackParamList>;
  Progress: NavigatorScreenParams<ProgressStackParamList>;
  Split: NavigatorScreenParams<SplitStackParamList>;
  Coach: NavigatorScreenParams<CoachStackParamList>;
  Settings: NavigatorScreenParams<SettingsStackParamList>;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  ActiveWorkout: {
    prefillExerciseIds?: ID[];
    sourceSplitActiveSplitId?: ID;
    sourceSplitDayIndex?: number;
  };
  ExercisePicker: { sessionId: ID };
  LogMeal: { date: string; editId?: ID };
  ProgramBuilderPreview: { programCard: ProgramCard };
};
