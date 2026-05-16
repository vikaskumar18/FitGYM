import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  UserProfile,
  FeatureFlags,
  AIProviderSettings,
  AIProviderID,
  AIFeatureTask,
  AIModelTier,
} from '../types';
import { DEFAULT_FEATURE_FLAGS } from '../types/featureFlags';

interface SettingsState {
  weightUnit: 'kg' | 'lbs';
  measurementUnit: 'cm' | 'in';
  themeMode: 'light' | 'dark' | 'system';
  userProfile: UserProfile | null;
  featureFlags: FeatureFlags;
  aiProviderSettings: AIProviderSettings;
  aiProviderKeyStatus: Record<string, boolean>;
  dailyCalorieGoal: number;
  restTimerDefaultSeconds: number;
  exportToHealthPlatform: boolean;
}

interface SettingsActions {
  setWeightUnit(unit: 'kg' | 'lbs'): void;
  setMeasurementUnit(unit: 'cm' | 'in'): void;
  setThemeMode(mode: 'light' | 'dark' | 'system'): void;
  setUserProfile(profile: UserProfile): void;
  updateUserProfile(partial: Partial<UserProfile>): void;
  setFeatureFlag<K extends keyof FeatureFlags>(key: K, value: boolean): void;
  resetFeatureFlags(): void;
  setActiveAIProvider(id: AIProviderID): void;
  setPreferredTierForTask(task: AIFeatureTask, tier: AIModelTier): void;
  setKeyStatus(providerId: string, hasKey: boolean): void;
  setDailyCalorieGoal(kcal: number): void;
  setRestTimerDefault(seconds: number): void;
  setExportToHealthPlatform(v: boolean): void;
}

type SettingsStore = SettingsState & SettingsActions;

const DEFAULT_AI_PROVIDER_SETTINGS: AIProviderSettings = {
  activeProviderId: 'anthropic',
  preferredTierByTask: {},
  providerOverrideByTask: {},
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    immer((set) => ({
      weightUnit: 'kg',
      measurementUnit: 'cm',
      themeMode: 'system',
      userProfile: null,
      featureFlags: DEFAULT_FEATURE_FLAGS,
      aiProviderSettings: DEFAULT_AI_PROVIDER_SETTINGS,
      aiProviderKeyStatus: {},
      dailyCalorieGoal: 2000,
      restTimerDefaultSeconds: 90,
      exportToHealthPlatform: false,

      setWeightUnit(unit) {
        set((state) => {
          state.weightUnit = unit;
        });
      },

      setMeasurementUnit(unit) {
        set((state) => {
          state.measurementUnit = unit;
        });
      },

      setThemeMode(mode) {
        set((state) => {
          state.themeMode = mode;
        });
      },

      setUserProfile(profile) {
        set((state) => {
          state.userProfile = profile;
        });
      },

      updateUserProfile(partial) {
        set((state) => {
          if (!state.userProfile) return;
          Object.assign(state.userProfile, partial);
        });
      },

      setFeatureFlag(key, value) {
        set((state) => {
          state.featureFlags[key] = value;
        });
      },

      resetFeatureFlags() {
        set((state) => {
          state.featureFlags = DEFAULT_FEATURE_FLAGS;
        });
      },

      setActiveAIProvider(id) {
        set((state) => {
          state.aiProviderSettings.activeProviderId = id;
        });
      },

      setPreferredTierForTask(task, tier) {
        set((state) => {
          state.aiProviderSettings.preferredTierByTask[task] = tier;
        });
      },

      setKeyStatus(providerId, hasKey) {
        set((state) => {
          state.aiProviderKeyStatus[providerId] = hasKey;
        });
      },

      setDailyCalorieGoal(kcal) {
        set((state) => {
          state.dailyCalorieGoal = kcal;
        });
      },

      setRestTimerDefault(seconds) {
        set((state) => {
          state.restTimerDefaultSeconds = seconds;
        });
      },

      setExportToHealthPlatform(v) {
        set((state) => {
          state.exportToHealthPlatform = v;
        });
      },
    })),
    {
      name: 'fitgym-settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        weightUnit: state.weightUnit,
        measurementUnit: state.measurementUnit,
        themeMode: state.themeMode,
        userProfile: state.userProfile,
        featureFlags: state.featureFlags,
        aiProviderSettings: state.aiProviderSettings,
        dailyCalorieGoal: state.dailyCalorieGoal,
        restTimerDefaultSeconds: state.restTimerDefaultSeconds,
        exportToHealthPlatform: state.exportToHealthPlatform,
      }),
    },
  ),
);
