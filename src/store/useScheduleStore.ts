import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { nanoid } from 'nanoid/non-secure';

import {
  WorkoutSchedule,
  DaySchedule,
  ScheduledSession,
} from '../types';

interface ScheduleState {
  schedule: WorkoutSchedule | null;
  scheduledSessions: ScheduledSession[];
}

interface ScheduleActions {
  initSchedule(): void;
  updateSchedule(patch: Partial<WorkoutSchedule>): void;
  updateDaySchedule(dayOfWeek: number, patch: Partial<DaySchedule>): void;
  addScheduledSession(session: Omit<ScheduledSession, 'id'>): void;
  updateScheduledSession(id: string, patch: Partial<ScheduledSession>): void;
  markSessionCompleted(id: string, workoutSessionId: string): void;
  markSessionMissed(id: string): void;
  rescheduleToEvening(id: string): void;
  skipSession(id: string): void;
}

type ScheduleStore = ScheduleState & ScheduleActions;

function buildDefaultSchedule(): WorkoutSchedule {
  const days: DaySchedule[] = [0, 1, 2, 3, 4, 5, 6].map((dow) => ({
    dayOfWeek: dow as DaySchedule['dayOfWeek'],
    slots: dow >= 1 && dow <= 5 ? (['morning'] as const) : [],
    morningTime: '07:00',
    eveningTime: '18:00',
  }));

  return {
    id: nanoid(),
    enabled: true,
    days,
    missedWindowMinutes: 60,
    autoSuggestEvening: true,
  };
}

export const useScheduleStore = create<ScheduleStore>()(
  persist(
    immer((set, get) => ({
      schedule: null,
      scheduledSessions: [],

      initSchedule() {
        if (get().schedule) return;
        set((state) => {
          state.schedule = buildDefaultSchedule();
        });
      },

      updateSchedule(patch) {
        set((state) => {
          if (!state.schedule) return;
          Object.assign(state.schedule, patch);
        });
      },

      updateDaySchedule(dayOfWeek, patch) {
        set((state) => {
          if (!state.schedule) return;
          const day = state.schedule.days.find((d) => d.dayOfWeek === dayOfWeek);
          if (!day) return;
          Object.assign(day, patch);
        });
      },

      addScheduledSession(session) {
        set((state) => {
          state.scheduledSessions.push({ ...session, id: nanoid() });
        });
      },

      updateScheduledSession(id, patch) {
        set((state) => {
          const session = state.scheduledSessions.find((s) => s.id === id);
          if (!session) return;
          Object.assign(session, patch);
        });
      },

      markSessionCompleted(id, workoutSessionId) {
        set((state) => {
          const session = state.scheduledSessions.find((s) => s.id === id);
          if (!session) return;
          session.status = 'completed';
          session.workoutSessionId = workoutSessionId;
        });
      },

      markSessionMissed(id) {
        set((state) => {
          const session = state.scheduledSessions.find((s) => s.id === id);
          if (!session) return;
          session.status = 'missed';
        });
      },

      rescheduleToEvening(id) {
        set((state) => {
          if (!state.schedule) return;
          const session = state.scheduledSessions.find((s) => s.id === id);
          if (!session) return;
          const dayOfWeek = new Date(session.scheduledDate).getDay() as DaySchedule['dayOfWeek'];
          const dayConfig = state.schedule.days.find((d) => d.dayOfWeek === dayOfWeek);
          const eveningTime = dayConfig?.eveningTime ?? '18:00';
          session.status = 'rescheduled';
          session.rescheduledTo = { slot: 'evening', time: eveningTime };
          session.scheduledSlot = 'evening';
          session.scheduledTime = eveningTime;
        });
      },

      skipSession(id) {
        set((state) => {
          const session = state.scheduledSessions.find((s) => s.id === id);
          if (!session) return;
          session.status = 'skipped';
        });
      },
    })),
    {
      name: 'fitgym-schedule',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
