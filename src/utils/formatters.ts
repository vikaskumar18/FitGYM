import { MuscleGroup } from '../types';
import { kgToLbs } from './unitConversion';

export function formatWeight(kg: number, unit: 'kg' | 'lbs'): string {
  if (unit === 'lbs') {
    const lbs = kgToLbs(kg);
    return `${Math.round(lbs * 10) / 10} lbs`;
  }
  return `${Math.round(kg * 10) / 10} kg`;
}

export function formatDate(isoDate: string): string {
  // Append time to avoid timezone shifting when only YYYY-MM-DD is provided
  const date = new Date(isoDate.length === 10 ? `${isoDate}T00:00:00` : isoDate);
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }); // e.g. "Mon, 16 May"
}

export function formatDuration(seconds: number): string {
  const totalMinutes = Math.floor(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h`;
  return `${minutes}m`;
}

export function formatReps(min: number, max: number): string {
  if (min === max) return `${min}`;
  return `${min}–${max}`;
}

export function formatMuscleGroup(m: MuscleGroup): string {
  return m
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
