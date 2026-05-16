import { useMemo } from 'react';
import { useSplitStore } from '../store/useSplitStore';
import { exerciseLibrary } from '../data/exerciseLibrary';
import { ResolvedDayPlan, ResolvedExerciseSlot, SplitDay } from '../types/split';
import { todayISO } from '../utils/dateHelpers';

function resolveDay(
  day: SplitDay,
  rotationMap: ReturnType<typeof useSplitStore.getState>['slotRotationMap'],
  isToday: boolean,
  date?: string,
): ResolvedDayPlan {
  const resolved: ResolvedExerciseSlot[] = day.exerciseSlots.map((slot) => {
    const rotation = rotationMap[slot.slotId];
    const pool = [slot.primaryExerciseId, ...slot.alternativeIds];
    const rotIdx = rotation ? (rotation.rotationIndex % pool.length) : 0;
    const selectedId = pool[rotIdx] ?? slot.primaryExerciseId;
    const def = exerciseLibrary.find((e) => e.id === selectedId);
    return {
      slot,
      selectedExerciseId: selectedId,
      selectedExerciseName: def?.name ?? 'Unknown Exercise',
      isAlternative: selectedId !== slot.primaryExerciseId,
    };
  });

  return { splitDay: day, resolvedExercises: resolved, isToday, calendarDate: date };
}

export function useSplitDayPlan(dayIndex?: number): ResolvedDayPlan | null {
  const activeSplit = useSplitStore((s) => s.activeSplit);
  const rotationMap = useSplitStore((s) => s.slotRotationMap);

  return useMemo(() => {
    if (!activeSplit) return null;
    const idx = dayIndex ?? activeSplit.currentCycleDayIndex;
    const day = activeSplit.snapshotTemplate.days[idx];
    if (!day) return null;
    const isToday = idx === activeSplit.currentCycleDayIndex;
    return resolveDay(day, rotationMap, isToday, isToday ? todayISO() : undefined);
  }, [activeSplit, rotationMap, dayIndex]);
}
