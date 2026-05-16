import { useSplitStore } from '../store/useSplitStore';

export function useSplitBuilder() {
  const draft = useSplitStore((s) => s.builderDraft);
  const startNewDraft = useSplitStore((s) => s.startNewDraft);
  const startEditDraft = useSplitStore((s) => s.startEditDraft);
  const updateDraftName = useSplitStore((s) => s.updateDraftName);
  const updateDraftDaysPerWeek = useSplitStore((s) => s.updateDraftDaysPerWeek);
  const addExerciseToDay = useSplitStore((s) => s.addExerciseToDay);
  const removeExerciseFromDay = useSplitStore((s) => s.removeExerciseFromDay);
  const updateSlotConfig = useSplitStore((s) => s.updateSlotConfig);
  const setDraftStep = useSplitStore((s) => s.setDraftStep);
  const saveDraftAsTemplate = useSplitStore((s) => s.saveDraftAsTemplate);
  const discardDraft = useSplitStore((s) => s.discardDraft);

  const isValid = draft !== null && draft.name.trim().length > 0 && draft.days.length > 0;

  return {
    draft,
    isValid,
    startNewDraft,
    startEditDraft,
    updateDraftName,
    updateDraftDaysPerWeek,
    addExerciseToDay,
    removeExerciseFromDay,
    updateSlotConfig,
    setDraftStep,
    saveDraftAsTemplate,
    discardDraft,
  };
}
