import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, Appbar, useTheme, SegmentedButtons } from 'react-native-paper';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNutritionStore } from '../../store/useNutritionStore';
import { RootStackParamList } from '../../types/navigation';
import { MealType, MealTiming } from '../../types/nutrition';
import { spacing } from '../../constants/spacing';
import { todayISO } from '../../utils/dateHelpers';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Route = RouteProp<RootStackParamList, 'LogMeal'>;

export function LogMealScreen() {
  const theme = useTheme();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { date, editId } = route.params;

  const meals = useNutritionStore((s) => s.meals);
  const addMeal = useNutritionStore((s) => s.addMeal);
  const updateMeal = useNutritionStore((s) => s.updateMeal);

  const existing = editId ? meals.find((m) => m.id === editId) : null;

  const [name, setName] = useState(existing?.name ?? '');
  const [calories, setCalories] = useState(String(existing?.calories ?? ''));
  const [protein, setProtein] = useState(String(existing?.macros.proteinG ?? ''));
  const [carbs, setCarbs] = useState(String(existing?.macros.carbsG ?? ''));
  const [fat, setFat] = useState(String(existing?.macros.fatG ?? ''));
  const [mealType, setMealType] = useState<MealType>(existing?.mealType ?? 'other');

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter a meal name.');
      return;
    }
    const data = {
      date,
      name: name.trim(),
      calories: parseFloat(calories) || 0,
      macros: {
        proteinG: parseFloat(protein) || 0,
        carbsG: parseFloat(carbs) || 0,
        fatG: parseFloat(fat) || 0,
      },
      mealType,
      notes: '',
      mealTiming: 'neutral' as MealTiming,
      micronutrients: {},
    };

    if (editId) {
      updateMeal(editId, data);
    } else {
      addMeal(data);
    }
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={editId ? 'Edit Meal' : 'Log Meal'} />
        <Appbar.Action icon="check" onPress={handleSave} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TextInput
          label="Meal name"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
        />

        <SegmentedButtons
          value={mealType}
          onValueChange={(v) => setMealType(v as MealType)}
          buttons={[
            { value: 'breakfast', label: 'Breakfast' },
            { value: 'lunch', label: 'Lunch' },
            { value: 'dinner', label: 'Dinner' },
            { value: 'snack', label: 'Snack' },
          ]}
          style={styles.input}
        />

        <TextInput
          label="Calories (kcal)"
          value={calories}
          onChangeText={setCalories}
          keyboardType="decimal-pad"
          mode="outlined"
          style={styles.input}
        />

        <View style={styles.macroRow}>
          <TextInput
            label="Protein (g)"
            value={protein}
            onChangeText={setProtein}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.macroInput}
          />
          <TextInput
            label="Carbs (g)"
            value={carbs}
            onChangeText={setCarbs}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.macroInput}
          />
          <TextInput
            label="Fat (g)"
            value={fat}
            onChangeText={setFat}
            keyboardType="decimal-pad"
            mode="outlined"
            style={styles.macroInput}
          />
        </View>

        <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
          {editId ? 'Save Changes' : 'Log Meal'}
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.base, gap: spacing.sm },
  input: { marginBottom: spacing.xs },
  macroRow: { flexDirection: 'row', gap: spacing.sm },
  macroInput: { flex: 1 },
  saveBtn: { marginTop: spacing.md },
});
