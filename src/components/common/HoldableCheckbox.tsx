import React, { useRef, useCallback } from 'react';
import { Animated, TouchableOpacity, StyleSheet, Vibration } from 'react-native';
import { useTheme } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const HOLD_DURATION = 600;

interface Props {
  checked: boolean;
  onToggle: () => void;
  size?: number;
}

export function HoldableCheckbox({ checked, onToggle, size = 28 }: Props) {
  const theme = useTheme();
  const fillAnim = useRef(new Animated.Value(0)).current;
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animRef = useRef<Animated.CompositeAnimation | null>(null);

  const handlePressIn = useCallback(() => {
    if (checked) return;
    animRef.current = Animated.timing(fillAnim, {
      toValue: 1,
      duration: HOLD_DURATION,
      useNativeDriver: false,
    });
    animRef.current.start();
    holdTimer.current = setTimeout(() => {
      Vibration.vibrate(30);
      onToggle();
      fillAnim.setValue(0);
    }, HOLD_DURATION);
  }, [checked, fillAnim, onToggle]);

  const handlePressOut = useCallback(() => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
    animRef.current?.stop();
    Animated.timing(fillAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [fillAnim]);

  const handlePress = useCallback(() => {
    if (checked) onToggle();
  }, [checked, onToggle]);

  const bgColor = fillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [theme.colors.surfaceVariant, theme.colors.primary],
  });

  return (
    <TouchableOpacity
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Animated.View
        style={[
          styles.box,
          {
            width: size,
            height: size,
            borderRadius: size / 4,
            backgroundColor: checked ? theme.colors.primary : bgColor,
            borderColor: checked ? theme.colors.primary : theme.colors.outline,
            borderWidth: checked ? 0 : 2,
          },
        ]}
      >
        {checked && (
          <MaterialCommunityIcons name="check" size={size * 0.7} color={theme.colors.onPrimary} />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
});
