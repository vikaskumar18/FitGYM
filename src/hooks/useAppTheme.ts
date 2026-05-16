import { useColorScheme } from 'react-native';
import { useTheme } from 'react-native-paper';
import { MD3Theme } from 'react-native-paper';
import { useSettingsStore } from '../store/useSettingsStore';
import { lightTheme, darkTheme } from '../constants/theme';

export function useAppTheme(): MD3Theme {
  return useTheme<MD3Theme>();
}

export function useResolvedTheme(): typeof lightTheme {
  const themeMode = useSettingsStore((s) => s.themeMode);
  const systemScheme = useColorScheme();

  if (themeMode === 'dark') return darkTheme;
  if (themeMode === 'light') return lightTheme;
  return systemScheme === 'dark' ? darkTheme : lightTheme;
}
