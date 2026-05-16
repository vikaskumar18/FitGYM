import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6750A4',
    secondary: '#625B71',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#D0BCFF',
    secondary: '#CCC2DC',
  },
};

export const MUSCLE_COLORS: Record<string, string> = {
  chest: '#FF6B6B',
  back: '#4ECDC4',
  shoulders: '#45B7D1',
  biceps: '#96CEB4',
  triceps: '#88D8B0',
  forearms: '#FFEAA7',
  quads: '#DDA0DD',
  hamstrings: '#98D8C8',
  glutes: '#F7DC6F',
  calves: '#A29BFE',
  core: '#FD79A8',
  full_body: '#74B9FF',
  cardio: '#55EFC4',
};
