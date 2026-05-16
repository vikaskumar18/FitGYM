import {
  format,
  parseISO,
  isToday,
  isYesterday,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  subWeeks,
  differenceInCalendarDays,
  isSameDay,
} from 'date-fns';

export function todayISO(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function nowISO(): string {
  return new Date().toISOString();
}

export function toDateOnlyISO(iso: string): string {
  return iso.slice(0, 10);
}

export function relativeDay(isoDate: string): string {
  const date = parseISO(isoDate.length === 10 ? `${isoDate}T00:00:00` : isoDate);
  if (isToday(date)) return 'Today';
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'EEE, d MMM');
}

export function weekDays(weekStartsOn: 0 | 1 = 1): Date[] {
  const now = new Date();
  const start = startOfWeek(now, { weekStartsOn });
  const end = endOfWeek(now, { weekStartsOn });
  return eachDayOfInterval({ start, end });
}

export function last7Days(): Date[] {
  const today = new Date();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    return d;
  });
}

export function last4WeekStarts(weekStartsOn: 0 | 1 = 1): Date[] {
  const now = new Date();
  return Array.from({ length: 4 }, (_, i) =>
    startOfWeek(subWeeks(now, 3 - i), { weekStartsOn }),
  );
}

export function daysBetween(isoA: string, isoB: string): number {
  return differenceInCalendarDays(
    parseISO(isoB.length === 10 ? `${isoB}T00:00:00` : isoB),
    parseISO(isoA.length === 10 ? `${isoA}T00:00:00` : isoA),
  );
}

export function daysSince(isoDate: string): number {
  return daysBetween(isoDate, todayISO());
}

export function isSameDayISO(a: string, b: string): boolean {
  return isSameDay(
    parseISO(a.length === 10 ? `${a}T00:00:00` : a),
    parseISO(b.length === 10 ? `${b}T00:00:00` : b),
  );
}

export function formatCalendarDate(isoDate: string): string {
  return format(parseISO(`${isoDate}T00:00:00`), 'MMMM d, yyyy');
}

export function formatShortDate(isoDate: string): string {
  return format(parseISO(`${isoDate}T00:00:00`), 'd MMM');
}

export function formatTime(isoDateTime: string): string {
  return format(parseISO(isoDateTime), 'h:mm a');
}

export function formatHHMM(timeString: string): string {
  const [h, m] = timeString.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}
