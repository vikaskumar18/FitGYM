import { z } from 'zod';

export const weightKgSchema = z.number().positive().max(1000);
export const repsSchema = z.number().int().min(1).max(999);
export const rpeSchema = z.number().min(1).max(10).nullable();
export const rirSchema = z.number().int().min(0).max(5).nullable();

export const userProfileSchema = z.object({
  name: z.string().min(1).max(60),
  age: z.number().int().min(13).max(100),
  weightKg: z.number().positive().max(500),
  heightCm: z.number().positive().max(300),
  daysPerWeek: z.number().int().min(1).max(7),
});

export const mealEntrySchema = z.object({
  name: z.string().min(1).max(100),
  kcal: z.number().min(0).max(10000),
  proteinG: z.number().min(0).max(1000),
  carbsG: z.number().min(0).max(2000),
  fatG: z.number().min(0).max(1000),
});

export const apiKeySchema = z.string().min(10).max(200);

export function isValidAPIKey(key: string): boolean {
  return apiKeySchema.safeParse(key).success;
}

export function clampRpe(v: number): number {
  return Math.min(10, Math.max(1, Math.round(v * 2) / 2));
}

export function clampRir(v: number): number {
  return Math.min(5, Math.max(0, Math.round(v)));
}
