import { useCallback } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { useSplitStore } from '../store/useSplitStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { sessionVolume } from '../utils/calculations';

export function useWorkoutIntegration() {
  const endSession = useWorkoutStore((s) => s.endSession);
  const activeSession = useWorkoutStore((s) => s.activeSession);
  const recordSplitSession = useSplitStore((s) => s.recordSplitSession);
  const featureFlags = useSettingsStore((s) => s.featureFlags);

  const completeWorkout = useCallback(
    async (durationSeconds: number) => {
      if (!activeSession) return;

      endSession(durationSeconds);

      // If this session was started from a split, advance the split counter
      if (activeSession.sourceSplitId) {
        recordSplitSession(activeSession.id);
      }

      // Health export is handled via platform service (see healthExportService)
    },
    [activeSession, endSession, recordSplitSession],
  );

  const currentVolume = activeSession ? sessionVolume(activeSession) : 0;

  return { completeWorkout, currentVolume };
}
