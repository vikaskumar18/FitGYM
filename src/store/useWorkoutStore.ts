import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { nanoid } from 'nanoid/non-secure';

import {
  WorkoutSession,
  WorkoutExercise,
  SetEntry,
  CardioSetEntry,
  ProgressiveOverloadConfig,
} from '../types';
import { exerciseLibrary } from '../data/exerciseLibrary';

interface WorkoutState {
  sessions: WorkoutSession[];
  activeSession: WorkoutSession | null;
  progressiveOverloadConfigs: Record<string, ProgressiveOverloadConfig>;
}

interface WorkoutActions {
  startSession(
    prefillExerciseIds?: string[],
    sourceSplitActiveSplitId?: string,
    sourceSplitDayIndex?: number,
  ): void;
  endSession(durationSeconds: number): void;
  discardSession(): void;
  updateSessionName(name: string): void;
  updateSessionNotes(notes: string): void;
  addExercise(exerciseDefinitionId: string, type: 'weighted' | 'cardio'): void;
  removeExercise(workoutExerciseId: string): void;
  reorderExercises(from: number, to: number): void;
  addSet(workoutExerciseId: string): void;
  updateSet(workoutExerciseId: string, setId: string, updates: Partial<SetEntry>): void;
  deleteSet(workoutExerciseId: string, setId: string): void;
  toggleSetComplete(workoutExerciseId: string, setId: string): void;
  updateExerciseNotes(workoutExerciseId: string, notes: string): void;
  updateOverloadConfig(exerciseId: string, patch: Partial<ProgressiveOverloadConfig>): void;
}

type WorkoutStore = WorkoutState & WorkoutActions;

const now = () => new Date().toISOString();

function buildDefaultWeightedSet(): SetEntry {
  return {
    id: nanoid(),
    reps: 0,
    weightKg: 0,
    isWarmup: false,
    isCompleted: false,
    rpe: null,
    rir: null,
    completedAt: null,
    supersetGroupId: null,
  };
}

function buildDefaultCardioSet(): CardioSetEntry {
  return {
    id: nanoid(),
    targetDurationSeconds: null,
    targetDistanceMeters: null,
    actualDurationSeconds: null,
    actualDistanceMeters: null,
    caloriesBurned: null,
    avgHeartRate: null,
    isCompleted: false,
  };
}

function buildExercise(exerciseDefinitionId: string, type: 'weighted' | 'cardio', orderIndex: number): WorkoutExercise {
  if (type === 'cardio') {
    return {
      id: nanoid(),
      type: 'cardio',
      exerciseDefinitionId,
      sets: [buildDefaultCardioSet()],
      notes: '',
      orderIndex,
    };
  }
  return {
    id: nanoid(),
    type: 'weighted',
    exerciseDefinitionId,
    sets: [buildDefaultWeightedSet()],
    notes: '',
    orderIndex,
    supersetGroupId: null,
  };
}

export const useWorkoutStore = create<WorkoutStore>()(
  persist(
    immer((set, get) => ({
      sessions: [],
      activeSession: null,
      progressiveOverloadConfigs: {},

      startSession(prefillExerciseIds, sourceSplitActiveSplitId, sourceSplitDayIndex) {
        const timestamp = now();
        const exercises: WorkoutExercise[] = (prefillExerciseIds ?? []).map((id, idx) => {
          const def = exerciseLibrary.find((e) => e.id === id);
          const type = def?.exerciseType === 'cardio' ? 'cardio' : 'weighted';
          return buildExercise(id, type, idx);
        });

        const session: WorkoutSession = {
          id: nanoid(),
          date: timestamp.slice(0, 10),
          name: 'Workout',
          exercises,
          durationSeconds: 0,
          notes: '',
          isTemplate: false,
          sourceSplitId: sourceSplitActiveSplitId ?? null,
          sourceSplitDayIndex: sourceSplitDayIndex ?? null,
          createdAt: timestamp,
          updatedAt: timestamp,
        };

        set((state) => {
          state.activeSession = session;
        });
      },

      endSession(durationSeconds) {
        set((state) => {
          if (!state.activeSession) return;
          const timestamp = now();
          state.activeSession.durationSeconds = durationSeconds;
          state.activeSession.updatedAt = timestamp;
          state.sessions.unshift(state.activeSession);
          state.activeSession = null;
        });
      },

      discardSession() {
        set((state) => {
          state.activeSession = null;
        });
      },

      updateSessionName(name) {
        set((state) => {
          if (!state.activeSession) return;
          state.activeSession.name = name;
          state.activeSession.updatedAt = now();
        });
      },

      updateSessionNotes(notes) {
        set((state) => {
          if (!state.activeSession) return;
          state.activeSession.notes = notes;
          state.activeSession.updatedAt = now();
        });
      },

      addExercise(exerciseDefinitionId, type) {
        set((state) => {
          if (!state.activeSession) return;
          const orderIndex = state.activeSession.exercises.length;
          state.activeSession.exercises.push(buildExercise(exerciseDefinitionId, type, orderIndex));
          state.activeSession.updatedAt = now();
        });
      },

      removeExercise(workoutExerciseId) {
        set((state) => {
          if (!state.activeSession) return;
          state.activeSession.exercises = state.activeSession.exercises
            .filter((e) => e.id !== workoutExerciseId)
            .map((e, idx) => ({ ...e, orderIndex: idx }));
          state.activeSession.updatedAt = now();
        });
      },

      reorderExercises(from, to) {
        set((state) => {
          if (!state.activeSession) return;
          const exercises = state.activeSession.exercises;
          if (from < 0 || to < 0 || from >= exercises.length || to >= exercises.length) return;
          const [moved] = exercises.splice(from, 1);
          exercises.splice(to, 0, moved);
          exercises.forEach((e, idx) => { e.orderIndex = idx; });
          state.activeSession.updatedAt = now();
        });
      },

      addSet(workoutExerciseId) {
        set((state) => {
          if (!state.activeSession) return;
          const exercise = state.activeSession.exercises.find((e) => e.id === workoutExerciseId);
          if (!exercise) return;

          if (exercise.type === 'cardio') {
            (exercise.sets as CardioSetEntry[]).push(buildDefaultCardioSet());
          } else {
            const weightedSets = exercise.sets as SetEntry[];
            const last = weightedSets[weightedSets.length - 1];
            const newSet: SetEntry = last
              ? { ...last, id: nanoid(), isCompleted: false, completedAt: null }
              : buildDefaultWeightedSet();
            weightedSets.push(newSet);
          }

          state.activeSession.updatedAt = now();
        });
      },

      updateSet(workoutExerciseId, setId, updates) {
        set((state) => {
          if (!state.activeSession) return;
          const exercise = state.activeSession.exercises.find((e) => e.id === workoutExerciseId);
          if (!exercise || exercise.type !== 'weighted') return;
          const sets = exercise.sets as SetEntry[];
          const setIndex = sets.findIndex((s) => s.id === setId);
          if (setIndex === -1) return;
          Object.assign(sets[setIndex], updates);
          state.activeSession.updatedAt = now();
        });
      },

      deleteSet(workoutExerciseId, setId) {
        set((state) => {
          if (!state.activeSession) return;
          const exercise = state.activeSession.exercises.find((e) => e.id === workoutExerciseId);
          if (!exercise) return;
          (exercise.sets as Array<{ id: string }>).splice(
            (exercise.sets as Array<{ id: string }>).findIndex((s) => s.id === setId),
            1,
          );
          state.activeSession.updatedAt = now();
        });
      },

      toggleSetComplete(workoutExerciseId, setId) {
        set((state) => {
          if (!state.activeSession) return;
          const exercise = state.activeSession.exercises.find((e) => e.id === workoutExerciseId);
          if (!exercise) return;

          if (exercise.type === 'weighted') {
            const sets = exercise.sets as SetEntry[];
            const s = sets.find((x) => x.id === setId);
            if (!s) return;
            s.isCompleted = !s.isCompleted;
            s.completedAt = s.isCompleted ? now() : null;
          } else {
            const sets = exercise.sets as CardioSetEntry[];
            const s = sets.find((x) => x.id === setId);
            if (!s) return;
            s.isCompleted = !s.isCompleted;
          }

          state.activeSession.updatedAt = now();
        });
      },

      updateExerciseNotes(workoutExerciseId, notes) {
        set((state) => {
          if (!state.activeSession) return;
          const exercise = state.activeSession.exercises.find((e) => e.id === workoutExerciseId);
          if (!exercise) return;
          exercise.notes = notes;
          state.activeSession.updatedAt = now();
        });
      },

      updateOverloadConfig(exerciseId, patch) {
        set((state) => {
          const existing = state.progressiveOverloadConfigs[exerciseId];
          state.progressiveOverloadConfigs[exerciseId] = existing
            ? { ...existing, ...patch }
            : {
                exerciseId,
                incrementKg: 2.5,
                lastSuggestedAt: null,
                lastAcceptedAt: null,
                consecutiveSuccesses: 0,
                ...patch,
              };
        });
      },
    })),
    {
      name: 'fitgym-workout',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
