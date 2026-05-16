import { useMemo } from 'react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { sessionVolume } from '../utils/calculations';
import { last4WeekStarts } from '../utils/dateHelpers';
import { format, endOfWeek, isWithinInterval } from 'date-fns';

export interface WeekVolumePoint {
  weekLabel: string;
  volumeKg: number;
  sessionCount: number;
}

export function useWeeklyVolume(): WeekVolumePoint[] {
  const sessions = useWorkoutStore((s) => s.sessions);

  return useMemo(() => {
    const weekStarts = last4WeekStarts(1);
    return weekStarts.map((start) => {
      const end = endOfWeek(start, { weekStartsOn: 1 });
      const weekSessions = sessions.filter((s) => {
        const d = new Date(`${s.date}T00:00:00`);
        return isWithinInterval(d, { start, end });
      });
      return {
        weekLabel: format(start, 'MMM d'),
        volumeKg: weekSessions.reduce((acc, s) => acc + sessionVolume(s), 0),
        sessionCount: weekSessions.length,
      };
    });
  }, [sessions]);
}
