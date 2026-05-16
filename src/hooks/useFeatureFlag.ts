import { useSettingsStore } from '../store/useSettingsStore';
import { FeatureFlags } from '../types/featureFlags';

export function useFeatureFlag<K extends keyof FeatureFlags>(key: K): boolean {
  return useSettingsStore((s) => s.featureFlags[key]);
}
