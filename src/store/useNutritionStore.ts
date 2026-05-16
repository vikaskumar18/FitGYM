import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { nanoid } from 'nanoid/non-secure';

import {
  MealEntry,
  DailyMicronutrients,
  MicronutrientKey,
} from '../types';

interface NutritionState {
  meals: MealEntry[];
  todayWaterMl: number;
  dailyMicronutrients: Record<string, DailyMicronutrients>;
}

interface NutritionActions {
  addMeal(meal: Omit<MealEntry, 'id' | 'createdAt' | 'updatedAt'>): void;
  updateMeal(id: string, updates: Partial<MealEntry>): void;
  deleteMeal(id: string): void;
  addWater(ml: number): void;
  removeWater(ml: number): void;
  resetWaterForDay(): void;
  logMicronutrients(date: string, nutrients: Partial<Record<MicronutrientKey, number>>): void;
}

type NutritionStore = NutritionState & NutritionActions;

const now = () => new Date().toISOString();

export const useNutritionStore = create<NutritionStore>()(
  persist(
    immer((set) => ({
      meals: [],
      todayWaterMl: 0,
      dailyMicronutrients: {},

      addMeal(meal) {
        const timestamp = now();
        const entry: MealEntry = {
          ...meal,
          id: nanoid(),
          createdAt: timestamp,
          updatedAt: timestamp,
        };
        set((state) => {
          state.meals.unshift(entry);
        });
      },

      updateMeal(id, updates) {
        set((state) => {
          const idx = state.meals.findIndex((m) => m.id === id);
          if (idx === -1) return;
          Object.assign(state.meals[idx], { ...updates, updatedAt: now() });
        });
      },

      deleteMeal(id) {
        set((state) => {
          state.meals = state.meals.filter((m) => m.id !== id);
        });
      },

      addWater(ml) {
        set((state) => {
          state.todayWaterMl = Math.max(0, state.todayWaterMl + ml);
        });
      },

      removeWater(ml) {
        set((state) => {
          state.todayWaterMl = Math.max(0, state.todayWaterMl - ml);
        });
      },

      resetWaterForDay() {
        set((state) => {
          state.todayWaterMl = 0;
        });
      },

      logMicronutrients(date, nutrients) {
        set((state) => {
          const existing = state.dailyMicronutrients[date];
          state.dailyMicronutrients[date] = {
            date,
            nutrients: existing
              ? { ...existing.nutrients, ...nutrients }
              : { ...nutrients },
          };
        });
      },
    })),
    {
      name: 'fitgym-nutrition',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
