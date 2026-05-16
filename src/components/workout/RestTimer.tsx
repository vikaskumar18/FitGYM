import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { useSettingsStore } from '../../store/useSettingsStore';
import { spacing } from '../../constants/spacing';

interface Props {
  onDismiss: () => void;
}

export function RestTimer({ onDismiss }: Props) {
  const theme = useTheme();
  const defaultSeconds = useSettingsStore((s) => s.restTimerDefaultSeconds);
  const [remaining, setRemaining] = useState(defaultSeconds);
  const slideAnim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }).start();
    const interval = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(interval);
          onDismiss();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const label = `${mins}:${String(secs).padStart(2, '0')}`;

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: theme.colors.primaryContainer, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Text variant="titleLarge" style={{ color: theme.colors.onPrimaryContainer }}>
        Rest {label}
      </Text>
      <Button mode="text" onPress={onDismiss} textColor={theme.colors.onPrimaryContainer}>
        Skip
      </Button>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    marginVertical: spacing.sm,
  },
});
