import { useMemo } from 'react';
import { useNutritionStore } from '../store/useNutritionStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { MealEntry, MicronutrientKey } from '../types/nutrition';
import { todayISO } from '../utils/dateHelpers';

export function useDailyNutrition(date?: string) {
  const targetDate = date ?? todayISO();
  const meals = useNutritionStore((s) => s.meals);
  const waterMl = useNutritionStore((s) => s.todayWaterMl);
  const dailyCalorieGoal = useSettingsStore((s) => s.dailyCalorieGoal);
  const profile = useSettingsStore((s) => s.userProfile);

  const dayMeals = useMemo<MealEntry[]>(
    () => meals.filter((m) => m.date === targetDate),
    [meals, targetDate],
  );

  const totals = useMemo(() => {
    return dayMeals.reduce(
      (acc, m) => {
        acc.calories += m.calories;
        acc.proteinG += m.macros.proteinG;
        acc.carbsG += m.macros.carbsG;
        acc.fatG += m.macros.fatG;
        return acc;
      },
      { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 },
    );
  }, [dayMeals]);

  const microTotals = useMemo(() => {
    const acc: Partial<Record<MicronutrientKey, number>> = {};
    for (const m of dayMeals) {
      for (const [k, v] of Object.entries(m.micronutrients ?? {})) {
        const key = k as MicronutrientKey;
        acc[key] = (acc[key] ?? 0) + (v ?? 0);
      }
    }
    return acc;
  }, [dayMeals]);

  const calorieGoal = profile?.tdeeKcal ?? dailyCalorieGoal;
  const proteinGoal = profile?.proteinTargetG ?? 150;
  const carbsGoal = profile?.carbTargetG ?? 200;
  const fatGoal = profile?.fatTargetG ?? 60;

  return {
    meals: dayMeals,
    totals,
    microTotals,
    waterMl,
    calorieGoal,
    proteinGoal,
    carbsGoal,
    fatGoal,
    remaining: calorieGoal - totals.calories,
  };
}
