export interface FeatureFlags {
  // Tabs
  nutritionTab: boolean;
  progressTab: boolean;
  splitTab: boolean;
  coachTab: boolean;

  // Workout features
  exerciseAlternatives: boolean;
  workoutNotes: boolean;
  personalRecordsTracking: boolean;
  progressiveOverload: boolean;
  rpeRirTracking: boolean;
  supersetSupport: boolean;
  cardioExerciseType: boolean;
  holdableSetCompletion: boolean;
  restTimer: boolean;

  // Split features
  splitExerciseRotation: boolean;
  splitManualBuilder: boolean;
  splitCalendarView: boolean;

  // Nutrition features
  macroTracking: boolean;
  micronutrientTracking: boolean;
  waterTracking: boolean;
  mealTimingBadges: boolean;
  tdeeCalculation: boolean;

  // Progress features
  bodyMeasurements: boolean;
  weightHistory: boolean;
  volumeCharts: boolean;

  // AI / Coach features
  aiCoachChat: boolean;
  aiProgramGenerator: boolean;
  aiMealPlanner: boolean;
  aiWeeklyInsights: boolean;
  aiSmartWeightSuggestion: boolean;

  // Home features
  homeDailySummaryCard: boolean;
  homeUpcomingWorkoutCard: boolean;
  homeMuscleGapWarning: boolean;

  // Advanced
  workoutScheduling: boolean;
  multiAIProvider: boolean;
  healthKitExport: boolean;
}

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  nutritionTab: true,
  progressTab: true,
  splitTab: true,
  coachTab: true,
  exerciseAlternatives: true,
  workoutNotes: true,
  personalRecordsTracking: true,
  progressiveOverload: true,
  rpeRirTracking: false,
  supersetSupport: false,
  cardioExerciseType: true,
  holdableSetCompletion: true,
  restTimer: true,
  splitExerciseRotation: true,
  splitManualBuilder: true,
  splitCalendarView: true,
  macroTracking: true,
  micronutrientTracking: false,
  waterTracking: true,
  mealTimingBadges: true,
  tdeeCalculation: true,
  bodyMeasurements: true,
  weightHistory: true,
  volumeCharts: true,
  aiCoachChat: true,
  aiProgramGenerator: true,
  aiMealPlanner: true,
  aiWeeklyInsights: true,
  aiSmartWeightSuggestion: true,
  homeDailySummaryCard: true,
  homeUpcomingWorkoutCard: true,
  homeMuscleGapWarning: true,
  workoutScheduling: true,
  multiAIProvider: false,
  healthKitExport: true,
};
