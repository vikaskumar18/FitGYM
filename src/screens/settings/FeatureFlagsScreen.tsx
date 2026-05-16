import React from 'react';
import { List, Switch, Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { useSettingsStore } from '../../store/useSettingsStore';
import { FeatureFlags } from '../../types/featureFlags';

interface FlagItem {
  key: keyof FeatureFlags;
  title: string;
  description: string;
}

const FLAG_GROUPS: { title: string; flags: FlagItem[] }[] = [
  {
    title: 'Tabs',
    flags: [
      { key: 'nutritionTab', title: 'Nutrition Tab', description: 'Meal and macro tracking' },
      { key: 'progressTab', title: 'Progress Tab', description: 'PRs, measurements, charts' },
      { key: 'splitTab', title: 'Split Tab', description: 'Training programs' },
      { key: 'coachTab', title: 'Coach Tab', description: 'AI coaching' },
    ],
  },
  {
    title: 'Workout',
    flags: [
      { key: 'restTimer', title: 'Rest Timer', description: 'Auto countdown between sets' },
      { key: 'progressiveOverload', title: 'Progressive Overload', description: 'Weight increase suggestions' },
      { key: 'rpeRirTracking', title: 'RPE / RIR', description: 'Rate of perceived exertion tracking' },
      { key: 'supersetSupport', title: 'Supersets', description: 'Group exercises into supersets' },
      { key: 'cardioExerciseType', title: 'Cardio', description: 'Cardio exercise type support' },
      { key: 'holdableSetCompletion', title: 'Holdable Sets', description: 'Long-press to complete sets' },
      { key: 'exerciseAlternatives', title: 'Alternatives', description: 'Suggest exercise alternatives' },
    ],
  },
  {
    title: 'Nutrition',
    flags: [
      { key: 'macroTracking', title: 'Macro Tracking', description: 'Protein, carbs, fat targets' },
      { key: 'micronutrientTracking', title: 'Micronutrients', description: 'Vitamins and minerals' },
      { key: 'waterTracking', title: 'Water Tracking', description: 'Daily hydration tracker' },
      { key: 'mealTimingBadges', title: 'Meal Timing', description: 'Pre/post workout badges' },
    ],
  },
  {
    title: 'AI Coach',
    flags: [
      { key: 'aiCoachChat', title: 'AI Chat', description: 'Chat with AI coach' },
      { key: 'aiProgramGenerator', title: 'Program Generator', description: 'AI-generated training programs' },
      { key: 'aiMealPlanner', title: 'Meal Planner', description: 'AI-generated meal plans' },
      { key: 'aiWeeklyInsights', title: 'Weekly Insights', description: 'Auto weekly summaries' },
    ],
  },
  {
    title: 'Advanced',
    flags: [
      { key: 'multiAIProvider', title: 'Multi-AI Provider', description: 'Use Gemini, Grok, or OpenAI' },
      { key: 'healthKitExport', title: 'Health Export', description: 'Export to Apple Health / Google Fit' },
      { key: 'workoutScheduling', title: 'Workout Scheduling', description: 'Schedule and get reminders' },
    ],
  },
];

export function FeatureFlagsScreen() {
  const { featureFlags, setFeatureFlag } = useSettingsStore();

  return (
    <ScreenWrapper padded={false}>
      {FLAG_GROUPS.map((group, gi) => (
        <React.Fragment key={group.title}>
          {gi > 0 && <Divider />}
          <List.Section>
            <List.Subheader>{group.title}</List.Subheader>
            {group.flags.map((flag) => (
              <List.Item
                key={flag.key}
                title={flag.title}
                description={flag.description}
                right={() => (
                  <Switch
                    value={featureFlags[flag.key]}
                    onValueChange={(v) => setFeatureFlag(flag.key, v)}
                  />
                )}
              />
            ))}
          </List.Section>
        </React.Fragment>
      ))}
    </ScreenWrapper>
  );
}
