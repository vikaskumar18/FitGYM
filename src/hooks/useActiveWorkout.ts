import { useRef, useEffect, useState, useCallback } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { exerciseLibrary } from '../data/exerciseLibrary';
import { formatWeight } from '../utils/formatters';
import { shouldSuggestIncrement } from '../utils/calculations';

export function useActiveWorkout() {
  const activeSession = useWorkoutStore((s) => s.activeSession);
  const progressiveOverloadConfigs = useWorkoutStore((s) => s.progressiveOverloadConfigs);
  const weightUnit = useSettingsStore((s) => s.weightUnit);

  const startTimeRef = useRef<number>(Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!activeSession) return;
    startTimeRef.current = Date.now();
    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeSession?.id]);

  const overloadSuggestions = useCallback(() => {
    if (!activeSession) return [];
    return activeSession.exercises
      .filter((ex) => ex.type === 'weighted')
      .map((ex) => {
        const config = progressiveOverloadConfigs[ex.exerciseDefinitionId];
        if (!config || !shouldSuggestIncrement(config.consecutiveSuccesses)) return null;
        const def = exerciseLibrary.find((e) => e.id === ex.exerciseDefinitionId);
        if (!def) return null;
        const lastSet = (ex.sets as Array<{ weightKg: number; reps: number }>)[ex.sets.length - 1];
        if (!lastSet) return null;
        const suggestedWeight = lastSet.weightKg + config.incrementKg;
        return {
          exerciseId: ex.exerciseDefinitionId,
          exerciseName: def.name,
          currentWeightKg: lastSet.weightKg,
          suggestedWeightKg: suggestedWeight,
          label: `Ready for ${formatWeight(suggestedWeight, weightUnit)}?`,
        };
      })
      .filter(Boolean);
  }, [activeSession, progressiveOverloadConfigs, weightUnit]);

  return { activeSession, elapsedSeconds, overloadSuggestions };
}
