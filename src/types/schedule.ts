import { ID } from './common';

export type TimeSlot = 'morning' | 'evening';
export type ScheduledSessionStatus = 'pending' | 'completed' | 'missed' | 'rescheduled' | 'skipped';

export interface DaySchedule {
  dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday
  slots: TimeSlot[];
  morningTime: string; // "HH:MM"
  eveningTime: string; // "HH:MM"
}

export interface WorkoutSchedule {
  id: ID;
  enabled: boolean;
  days: DaySchedule[];
  missedWindowMinutes: number;
  autoSuggestEvening: boolean;
}

export interface ScheduledSession {
  id: ID;
  splitDayIndex: number;
  splitDayLabel: string;
  scheduledDate: string; // YYYY-MM-DD
  scheduledSlot: TimeSlot;
  scheduledTime: string; // "HH:MM"
  status: ScheduledSessionStatus;
  workoutSessionId: ID | null;
  rescheduledTo?: { slot: TimeSlot; time: string };
}
