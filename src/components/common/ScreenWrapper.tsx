import React from 'react';
import { ScrollView, View, StyleSheet, ViewStyle, ScrollViewProps } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '../../constants/spacing';

interface Props extends ScrollViewProps {
  children: React.ReactNode;
  style?: ViewStyle;
  scrollable?: boolean;
  padded?: boolean;
}

export function ScreenWrapper({ children, style, scrollable = true, padded = true, ...rest }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const containerStyle = [
    styles.container,
    { backgroundColor: theme.colors.background },
    { paddingBottom: insets.bottom + spacing.base },
    padded && styles.padded,
    style,
  ];

  if (scrollable) {
    return (
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={containerStyle}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        {...rest}
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={[{ flex: 1 }, containerStyle]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: { flexGrow: 1 },
  padded: { paddingHorizontal: spacing.base, paddingTop: spacing.base },
});
