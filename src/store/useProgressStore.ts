import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { nanoid } from 'nanoid/non-secure';

import { BodyMeasurement, PersonalRecord } from '../types';

interface ProgressState {
  measurements: BodyMeasurement[];
  personalRecords: PersonalRecord[];
}

interface ProgressActions {
  addMeasurement(m: Omit<BodyMeasurement, 'id' | 'createdAt' | 'updatedAt'>): void;
  deleteMeasurement(id: string): void;
  upsertPR(pr: PersonalRecord): void;
}

type ProgressStore = ProgressState & ProgressActions;

const now = () => new Date().toISOString();

export const useProgressStore = create<ProgressStore>()(
  persist(
    immer((set) => ({
      measurements: [],
      personalRecords: [],

      addMeasurement(m) {
        const timestamp = now();
        const entry: BodyMeasurement = {
          ...m,
          id: nanoid(),
          createdAt: timestamp,
          updatedAt: timestamp,
        };
        set((state) => {
          state.measurements.unshift(entry);
        });
      },

      deleteMeasurement(id) {
        set((state) => {
          state.measurements = state.measurements.filter((m) => m.id !== id);
        });
      },

      upsertPR(pr) {
        set((state) => {
          const idx = state.personalRecords.findIndex(
            (r) => r.exerciseDefinitionId === pr.exerciseDefinitionId,
          );
          if (idx === -1) {
            state.personalRecords.push(pr);
          } else {
            state.personalRecords[idx] = pr;
          }
        });
      },
    })),
    {
      name: 'fitgym-progress',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
