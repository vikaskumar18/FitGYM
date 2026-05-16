import { useMemo } from 'react';
import { useSplitStore } from '../store/useSplitStore';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { addDays, format, parseISO } from 'date-fns';
import { SplitDay } from '../types/split';

export interface CalendarDay {
  date: string;
  day: SplitDay | null;
  isCompleted: boolean;
  isMissed: boolean;
  isToday: boolean;
}

export function useSplitCalendar(weeksAhead = 4): CalendarDay[] {
  const activeSplit = useSplitStore((s) => s.activeSplit);
  const sessions = useWorkoutStore((s) => s.sessions);

  return useMemo(() => {
    if (!activeSplit) return [];

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const startDate = parseISO(activeSplit.startDate.slice(0, 10) + 'T00:00:00');
    const totalDays = weeksAhead * 7;
    const template = activeSplit.snapshotTemplate;
    const completedDates = new Set(
      sessions
        .filter((s) => s.sourceSplitId === activeSplit.activeSplitId)
        .map((s) => s.date),
    );

    return Array.from({ length: totalDays }, (_, i) => {
      const date = addDays(startDate, i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const daysSinceStart = Math.floor((date.getTime() - startDate.getTime()) / 86400000);
      const cycleDayIndex = daysSinceStart % template.cycleLengthDays;
      const day = template.days[cycleDayIndex] ?? null;
      const isToday = date.getTime() === today.getTime();
      const isPast = date < today;
      const isCompleted = completedDates.has(dateStr);
      const isMissed = isPast && !isToday && !isCompleted && day?.dayType === 'training';

      return { date: dateStr, day, isCompleted, isMissed, isToday };
    });
  }, [activeSplit, sessions, weeksAhead]);
}
