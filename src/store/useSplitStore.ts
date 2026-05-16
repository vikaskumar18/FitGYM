import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { nanoid } from 'nanoid/non-secure';

import {
  SplitTemplate,
  ActiveSplit,
  SlotRotationMap,
  SplitSessionLog,
  SplitBuilderDraft,
  SplitExerciseSlot,
  SplitDay,
} from '../types';
import { BUILT_IN_TEMPLATES } from '../data/splitTemplates';

const now = () => new Date().toISOString();

interface SplitState {
  builtInTemplates: SplitTemplate[];
  customTemplates: SplitTemplate[];
  activeSplit: ActiveSplit | null;
  slotRotationMap: SlotRotationMap;
  splitSessionLogs: SplitSessionLog[];
  builderDraft: SplitBuilderDraft | null;
  isPreviewMode: boolean;
  previewTemplateId: string | null;
}

interface SplitActions {
  addCustomTemplate(template: Omit<SplitTemplate, 'templateId' | 'createdAt' | 'updatedAt' | 'isBuiltIn'>): void;
  deleteCustomTemplate(templateId: string): void;
  duplicateTemplate(templateId: string): void;
  activateSplit(templateId: string): void;
  deactivateSplit(): void;
  pauseSplit(): void;
  resumeSplit(): void;
  resetSplitProgress(): void;
  advanceSplitDay(): void;
  skipToDay(dayIndex: number): void;
  recordSplitSession(workoutSessionId: string): void;
  advanceSlotRotation(slotId: string, chosenExerciseId: string): void;
  setPreviewMode(templateId: string | null): void;
  startNewDraft(): void;
  startEditDraft(templateId: string): void;
  updateDraftName(name: string): void;
  updateDraftDaysPerWeek(n: number): void;
  addExerciseToDay(dayIndex: number, slot: SplitExerciseSlot): void;
  removeExerciseFromDay(dayIndex: number, slotIndex: number): void;
  updateSlotConfig(dayIndex: number, slotIndex: number, patch: Partial<SplitExerciseSlot>): void;
  setDraftStep(stepIndex: number): void;
  saveDraftAsTemplate(): void;
  discardDraft(): void;
}

type SplitStore = SplitState & SplitActions;

function findTemplate(state: SplitState, templateId: string): SplitTemplate | undefined {
  return (
    state.customTemplates.find((t) => t.templateId === templateId) ??
    state.builtInTemplates.find((t) => t.templateId === templateId)
  );
}

export const useSplitStore = create<SplitStore>()(
  persist(
    immer((set, get) => ({
      builtInTemplates: BUILT_IN_TEMPLATES,
      customTemplates: [],
      activeSplit: null,
      slotRotationMap: {},
      splitSessionLogs: [],
      builderDraft: null,
      isPreviewMode: false,
      previewTemplateId: null,

      addCustomTemplate(template) {
        const timestamp = now();
        const newTemplate: SplitTemplate = {
          ...template,
          templateId: nanoid(),
          isBuiltIn: false,
          createdAt: timestamp,
          updatedAt: timestamp,
        };
        set((state) => {
          state.customTemplates.push(newTemplate);
        });
      },

      deleteCustomTemplate(templateId) {
        set((state) => {
          state.customTemplates = state.customTemplates.filter((t) => t.templateId !== templateId);
        });
      },

      duplicateTemplate(templateId) {
        const template = findTemplate(get(), templateId);
        if (!template) return;
        const timestamp = now();
        const copy: SplitTemplate = {
          ...template,
          templateId: nanoid(),
          name: `${template.name} (Copy)`,
          isBuiltIn: false,
          isUserSaved: true,
          origin: 'manual',
          createdAt: timestamp,
          updatedAt: timestamp,
        };
        set((state) => {
          state.customTemplates.push(copy);
        });
      },

      activateSplit(templateId) {
        const template = findTemplate(get(), templateId);
        if (!template) return;
        const timestamp = now();
        const activeSplit: ActiveSplit = {
          activeSplitId: nanoid(),
          templateId,
          snapshotTemplate: template,
          startDate: timestamp,
          currentCycleDayIndex: 0,
          currentCycleNumber: 1,
          totalWorkoutsCompleted: 0,
          isPaused: false,
        };
        set((state) => {
          state.activeSplit = activeSplit;
        });
      },

      deactivateSplit() {
        set((state) => {
          state.activeSplit = null;
        });
      },

      pauseSplit() {
        set((state) => {
          if (!state.activeSplit) return;
          state.activeSplit.isPaused = true;
          state.activeSplit.pausedAt = now();
        });
      },

      resumeSplit() {
        set((state) => {
          if (!state.activeSplit) return;
          state.activeSplit.isPaused = false;
          delete state.activeSplit.pausedAt;
        });
      },

      resetSplitProgress() {
        set((state) => {
          if (!state.activeSplit) return;
          state.activeSplit.currentCycleDayIndex = 0;
          state.activeSplit.currentCycleNumber = 1;
          state.activeSplit.totalWorkoutsCompleted = 0;
          state.activeSplit.isPaused = false;
          delete state.activeSplit.pausedAt;
        });
      },

      advanceSplitDay() {
        set((state) => {
          if (!state.activeSplit) return;
          const cycleLength = state.activeSplit.snapshotTemplate.cycleLengthDays;
          const nextIndex = state.activeSplit.currentCycleDayIndex + 1;
          if (nextIndex >= cycleLength) {
            state.activeSplit.currentCycleDayIndex = 0;
            state.activeSplit.currentCycleNumber += 1;
          } else {
            state.activeSplit.currentCycleDayIndex = nextIndex;
          }
        });
      },

      skipToDay(dayIndex) {
        set((state) => {
          if (!state.activeSplit) return;
          state.activeSplit.currentCycleDayIndex = dayIndex;
        });
      },

      recordSplitSession(workoutSessionId) {
        set((state) => {
          if (!state.activeSplit) return;

          const log: SplitSessionLog = {
            logId: nanoid(),
            activeSplitId: state.activeSplit.activeSplitId,
            workoutSessionId,
            cycleDayIndex: state.activeSplit.currentCycleDayIndex,
            cycleNumber: state.activeSplit.currentCycleNumber,
            completedAt: now(),
          };
          state.splitSessionLogs.push(log);
          state.activeSplit.totalWorkoutsCompleted += 1;

          const cycleLength = state.activeSplit.snapshotTemplate.cycleLengthDays;
          const nextIndex = state.activeSplit.currentCycleDayIndex + 1;
          if (nextIndex >= cycleLength) {
            state.activeSplit.currentCycleDayIndex = 0;
            state.activeSplit.currentCycleNumber += 1;
          } else {
            state.activeSplit.currentCycleDayIndex = nextIndex;
          }

          // Commit pending rotation entries that were set during this session
          // (rotation is already written by advanceSlotRotation; nothing extra needed)
        });
      },

      advanceSlotRotation(slotId, chosenExerciseId) {
        set((state) => {
          const existing = state.slotRotationMap[slotId];
          if (existing) {
            existing.lastUsedExerciseId = chosenExerciseId;
            existing.lastUsedAt = now();
            existing.timesCompleted += 1;
            existing.rotationIndex += 1;
          } else {
            state.slotRotationMap[slotId] = {
              slotId,
              lastUsedExerciseId: chosenExerciseId,
              lastUsedAt: now(),
              timesCompleted: 1,
              rotationIndex: 0,
            };
          }
        });
      },

      setPreviewMode(templateId) {
        set((state) => {
          state.isPreviewMode = templateId !== null;
          state.previewTemplateId = templateId;
        });
      },

      startNewDraft() {
        set((state) => {
          state.builderDraft = {
            id: nanoid(),
            name: '',
            daysPerWeek: 3,
            days: [],
            currentStepIndex: 0,
            isEditing: false,
            sourceTemplateId: null,
          };
        });
      },

      startEditDraft(templateId) {
        const template = findTemplate(get(), templateId);
        if (!template) return;
        set((state) => {
          state.builderDraft = {
            id: nanoid(),
            name: template.name,
            daysPerWeek: template.targetFrequencyPerWeek,
            days: template.days.map((d) => ({ ...d })),
            currentStepIndex: 0,
            isEditing: true,
            sourceTemplateId: templateId,
          };
        });
      },

      updateDraftName(name) {
        set((state) => {
          if (!state.builderDraft) return;
          state.builderDraft.name = name;
        });
      },

      updateDraftDaysPerWeek(n) {
        set((state) => {
          if (!state.builderDraft) return;
          state.builderDraft.daysPerWeek = n;
        });
      },

      addExerciseToDay(dayIndex, slot) {
        set((state) => {
          if (!state.builderDraft) return;
          const day = state.builderDraft.days[dayIndex];
          if (day) {
            day.exerciseSlots.push(slot);
          } else {
            const newDay: SplitDay = {
              dayIndex,
              label: `Day ${dayIndex + 1}`,
              dayType: 'training',
              targetMuscleGroups: [],
              exerciseSlots: [slot],
              notes: '',
            };
            state.builderDraft.days[dayIndex] = newDay;
          }
        });
      },

      removeExerciseFromDay(dayIndex, slotIndex) {
        set((state) => {
          if (!state.builderDraft) return;
          const day = state.builderDraft.days[dayIndex];
          if (!day) return;
          day.exerciseSlots.splice(slotIndex, 1);
        });
      },

      updateSlotConfig(dayIndex, slotIndex, patch) {
        set((state) => {
          if (!state.builderDraft) return;
          const day = state.builderDraft.days[dayIndex];
          if (!day) return;
          const slot = day.exerciseSlots[slotIndex];
          if (!slot) return;
          Object.assign(slot, patch);
        });
      },

      setDraftStep(stepIndex) {
        set((state) => {
          if (!state.builderDraft) return;
          state.builderDraft.currentStepIndex = stepIndex;
        });
      },

      saveDraftAsTemplate() {
        const { builderDraft } = get();
        if (!builderDraft) return;
        const timestamp = now();
        const template: SplitTemplate = {
          templateId: nanoid(),
          name: builderDraft.name || 'My Split',
          description: '',
          category: 'custom',
          cycleLengthDays: builderDraft.days.length,
          days: builderDraft.days,
          isBuiltIn: false,
          origin: 'manual',
          isUserSaved: true,
          difficultyLevel: 3,
          targetFrequencyPerWeek: builderDraft.daysPerWeek,
          tags: [],
          createdAt: timestamp,
          updatedAt: timestamp,
        };
        set((state) => {
          if (builderDraft.isEditing && builderDraft.sourceTemplateId) {
            const idx = state.customTemplates.findIndex(
              (t) => t.templateId === builderDraft.sourceTemplateId,
            );
            if (idx !== -1) {
              state.customTemplates[idx] = { ...template, templateId: builderDraft.sourceTemplateId };
            } else {
              state.customTemplates.push(template);
            }
          } else {
            state.customTemplates.push(template);
          }
          state.builderDraft = null;
        });
      },

      discardDraft() {
        set((state) => {
          state.builderDraft = null;
        });
      },
    })),
    {
      name: 'fitgym-split',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        customTemplates: state.customTemplates,
        activeSplit: state.activeSplit,
        slotRotationMap: state.slotRotationMap,
        splitSessionLogs: state.splitSessionLogs,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.builtInTemplates = BUILT_IN_TEMPLATES;
          state.isPreviewMode = false;
          state.previewTemplateId = null;
          state.builderDraft = null;
        }
      },
    },
  ),
);
