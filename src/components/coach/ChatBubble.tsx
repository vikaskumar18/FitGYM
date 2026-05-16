import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme, ActivityIndicator } from 'react-native-paper';
import { CoachMessage } from '../../types/coach';
import { spacing } from '../../constants/spacing';

interface Props {
  message: CoachMessage;
}

export function ChatBubble({ message }: Props) {
  const theme = useTheme();
  const isUser = message.role === 'user';

  const bubbleStyle = [
    styles.bubble,
    isUser
      ? { backgroundColor: theme.colors.primary, alignSelf: 'flex-end' as const }
      : { backgroundColor: theme.colors.surfaceVariant, alignSelf: 'flex-start' as const },
  ];

  const textColor = isUser ? theme.colors.onPrimary : theme.colors.onSurface;

  return (
    <View style={[styles.row, isUser ? styles.rowRight : styles.rowLeft]}>
      <View style={bubbleStyle}>
        {message.type === 'text' ? (
          <>
            <Text variant="bodyMedium" style={{ color: textColor }}>
              {message.content}
            </Text>
            {message.isStreaming && (
              <ActivityIndicator
                size={12}
                color={textColor}
                style={{ alignSelf: 'flex-start', marginTop: 4 }}
              />
            )}
          </>
        ) : (
          <Text variant="bodySmall" style={{ color: textColor }}>
            [Card: {message.card.type}]
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { marginVertical: spacing.xs, paddingHorizontal: spacing.base },
  rowRight: { alignItems: 'flex-end' },
  rowLeft: { alignItems: 'flex-start' },
  bubble: {
    maxWidth: '80%',
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
});
