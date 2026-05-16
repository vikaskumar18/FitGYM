import { ID, Timestamped } from './common';
import { MuscleGroup } from './workout';

export interface BodyMeasurement extends Timestamped {
  id: ID;
  date: string;
  weightKg: number;
  chest?: number;
  waist?: number;
  hips?: number;
  leftArmCm?: number;
  rightArmCm?: number;
  leftThighCm?: number;
  rightThighCm?: number;
  bodyFatPercent?: number;
}

export interface PersonalRecord {
  exerciseDefinitionId: ID;
  exerciseName: string;
  bestWeightKg: number;
  bestReps: number;
  estimatedOneRepMaxKg: number;
  achievedAt: string;
  sessionId: ID;
}

export interface WeeklyVolumeSummary {
  weekStartDate: string;
  volumeByMuscle: Partial<Record<MuscleGroup, number>>;
}
