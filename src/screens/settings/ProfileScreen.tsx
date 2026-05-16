import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, Appbar, useTheme, SegmentedButtons } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSettingsStore } from '../../store/useSettingsStore';
import { UserProfile, PrimaryGoal, ExperienceLevel, Sex, ActivityLevel } from '../../types/profile';
import { calculateTDEE, calculateCalorieTarget, calculateMacroTargets } from '../../utils/calculations';
import { spacing } from '../../constants/spacing';
import { todayISO, nowISO } from '../../utils/dateHelpers';

export function ProfileScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const { userProfile, setUserProfile } = useSettingsStore();

  const [name, setName] = useState(userProfile?.name ?? '');
  const [age, setAge] = useState(String(userProfile?.age ?? ''));
  const [weightKg, setWeightKg] = useState(String(userProfile?.weightKg ?? ''));
  const [heightCm, setHeightCm] = useState(String(userProfile?.heightCm ?? ''));
  const [sex, setSex] = useState<Sex>(userProfile?.sex ?? 'prefer_not_to_say');
  const [goal, setGoal] = useState<PrimaryGoal>(userProfile?.primaryGoal ?? 'build_muscle');
  const [experience, setExperience] = useState<ExperienceLevel>(userProfile?.experienceLevel ?? 'beginner');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(userProfile?.activityLevel ?? 'moderate');
  const [daysPerWeek, setDaysPerWeek] = useState(String(userProfile?.daysPerWeek ?? '3'));

  const handleSave = () => {
    const w = parseFloat(weightKg);
    const h = parseFloat(heightCm);
    const a = parseInt(age);
    if (!name.trim() || !w || !h || !a) {
      Alert.alert('Missing info', 'Please fill in all required fields.');
      return;
    }

    const partial = { sex, weightKg: w, heightCm: h, age: a, activityLevel };
    const tdee = calculateTDEE(partial);
    const kcalTarget = calculateCalorieTarget(tdee, goal);
    const macros = calculateMacroTargets({ weightKg: w, primaryGoal: goal }, kcalTarget);
    const now = nowISO();

    const profile: UserProfile = {
      name: name.trim(),
      age: a,
      sex,
      weightKg: w,
      heightCm: h,
      primaryGoal: goal,
      somatotype: userProfile?.somatotype ?? 'mesomorph',
      experienceLevel: experience,
      activityLevel,
      daysPerWeek: (parseInt(daysPerWeek) || 3) as UserProfile['daysPerWeek'],
      tdeeKcal: Math.round(tdee),
      proteinTargetG: macros.proteinG,
      carbTargetG: macros.carbsG,
      fatTargetG: macros.fatG,
      onboardingComplete: true,
      onboardingStep: 4,
      createdAt: userProfile?.createdAt ?? now,
      updatedAt: now,
    };

    setUserProfile(profile);
    navigation.goBack();
  };

  return (
    <View style={[{ flex: 1 }, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="My Profile" />
        <Appbar.Action icon="check" onPress={handleSave} />
      </Appbar.Header>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <TextInput label="Name" value={name} onChangeText={setName} mode="outlined" style={styles.input} />
        <TextInput label="Age" value={age} onChangeText={setAge} keyboardType="number-pad" mode="outlined" style={styles.input} />
        <TextInput label="Weight (kg)" value={weightKg} onChangeText={setWeightKg} keyboardType="decimal-pad" mode="outlined" style={styles.input} />
        <TextInput label="Height (cm)" value={heightCm} onChangeText={setHeightCm} keyboardType="decimal-pad" mode="outlined" style={styles.input} />

        <Text variant="labelMedium" style={styles.label}>Sex</Text>
        <SegmentedButtons
          value={sex}
          onValueChange={(v) => setSex(v as Sex)}
          buttons={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
            { value: 'prefer_not_to_say', label: 'Prefer not to say' },
          ]}
          style={styles.input}
        />

        <Text variant="labelMedium" style={styles.label}>Primary Goal</Text>
        <SegmentedButtons
          value={goal}
          onValueChange={(v) => setGoal(v as PrimaryGoal)}
          buttons={[
            { value: 'build_muscle', label: 'Build' },
            { value: 'lose_fat', label: 'Lose Fat' },
            { value: 'maintain', label: 'Maintain' },
            { value: 'athletic', label: 'Athletic' },
          ]}
          style={styles.input}
        />

        <Text variant="labelMedium" style={styles.label}>Experience Level</Text>
        <SegmentedButtons
          value={experience}
          onValueChange={(v) => setExperience(v as ExperienceLevel)}
          buttons={[
            { value: 'beginner', label: 'Beginner' },
            { value: 'intermediate', label: 'Intermediate' },
            { value: 'advanced', label: 'Advanced' },
          ]}
          style={styles.input}
        />

        <TextInput
          label="Days per week"
          value={daysPerWeek}
          onChangeText={setDaysPerWeek}
          keyboardType="number-pad"
          mode="outlined"
          style={styles.input}
        />

        <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
          Save Profile
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.base, gap: spacing.xs },
  input: { marginBottom: spacing.xs },
  label: { marginTop: spacing.sm, marginBottom: spacing.xs },
  saveBtn: { marginTop: spacing.lg },
});
