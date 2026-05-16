import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { spacing } from '../../constants/spacing';

type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'error';

interface Props {
  label: string;
  variant?: Variant;
}

export function Badge({ label, variant = 'primary' }: Props) {
  const theme = useTheme();

  const colors: Record<Variant, { bg: string; text: string }> = {
    primary: { bg: theme.colors.primaryContainer, text: theme.colors.onPrimaryContainer },
    secondary: { bg: theme.colors.secondaryContainer, text: theme.colors.onSecondaryContainer },
    success: { bg: '#D6F5D6', text: '#1B5E20' },
    warning: { bg: '#FFF3CD', text: '#7B5800' },
    error: { bg: theme.colors.errorContainer, text: theme.colors.onErrorContainer },
  };

  const { bg, text } = colors[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text variant="labelSmall" style={{ color: text }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 99,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
});
