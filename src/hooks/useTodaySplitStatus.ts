import { useMemo } from 'react';
import { useSplitStore } from '../store/useSplitStore';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { todayISO } from '../utils/dateHelpers';

export type TodayStatus = 'rest_day' | 'workout_pending' | 'workout_done' | 'no_program';

export function useTodaySplitStatus(): {
  status: TodayStatus;
  dayLabel: string;
  exerciseCount: number;
} {
  const activeSplit = useSplitStore((s) => s.activeSplit);
  const sessions = useWorkoutStore((s) => s.sessions);

  return useMemo(() => {
    if (!activeSplit) return { status: 'no_program', dayLabel: '', exerciseCount: 0 };

    const today = todayISO();
    const day = activeSplit.snapshotTemplate.days[activeSplit.currentCycleDayIndex];

    if (!day || day.dayType !== 'training') {
      return { status: 'rest_day', dayLabel: day?.label ?? 'Rest Day', exerciseCount: 0 };
    }

    const alreadyDoneToday = sessions.some(
      (s) =>
        s.date === today &&
        s.sourceSplitId === activeSplit.activeSplitId,
    );

    return {
      status: alreadyDoneToday ? 'workout_done' : 'workout_pending',
      dayLabel: day.label,
      exerciseCount: day.exerciseSlots.length,
    };
  }, [activeSplit, sessions]);
}
