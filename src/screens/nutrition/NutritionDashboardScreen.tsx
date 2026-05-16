import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, FAB, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { SectionHeader } from '../../components/common/SectionHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { MacroSummaryCard } from '../../components/nutrition/MacroSummaryCard';
import { MealCard } from '../../components/nutrition/MealCard';
import { WaterTracker } from '../../components/nutrition/WaterTracker';
import { useDailyNutrition } from '../../hooks/useDailyNutrition';
import { useFeatureFlag } from '../../hooks/useFeatureFlag';
import { useNutritionStore } from '../../store/useNutritionStore';
import { RootStackParamList } from '../../types/navigation';
import { spacing } from '../../constants/spacing';
import { todayISO } from '../../utils/dateHelpers';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function NutritionDashboardScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const { meals, totals, calorieGoal, proteinGoal, carbsGoal, fatGoal } = useDailyNutrition();
  const deleteMeal = useNutritionStore((s) => s.deleteMeal);
  const showWater = useFeatureFlag('waterTracking');

  return (
    <ScreenWrapper>
      <Text variant="headlineSmall" style={{ marginBottom: spacing.md }}>Nutrition</Text>

      <MacroSummaryCard
        calories={totals.calories}
        calorieGoal={calorieGoal}
        proteinG={totals.proteinG}
        proteinGoal={proteinGoal}
        carbsG={totals.carbsG}
        carbsGoal={carbsGoal}
        fatG={totals.fatG}
        fatGoal={fatGoal}
      />

      {showWater && (
        <View style={{ marginTop: spacing.md }}>
          <WaterTracker />
        </View>
      )}

      <SectionHeader title="Today's Meals" />

      {meals.length === 0 ? (
        <EmptyState
          icon="food-apple-outline"
          title="No meals logged yet"
          subtitle="Tap + to log your first meal"
        />
      ) : (
        meals.map((meal) => (
          <MealCard
            key={meal.id}
            meal={meal}
            onEdit={() => navigation.navigate('LogMeal', { date: todayISO(), editId: meal.id })}
            onDelete={() => deleteMeal(meal.id)}
          />
        ))
      )}

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color={theme.colors.onPrimary}
        onPress={() => navigation.navigate('LogMeal', { date: todayISO() })}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  fab: { position: 'absolute', bottom: spacing.xl, right: spacing.base, margin: 0 },
});
