import React, { useState, useRef } from 'react';
import { View, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, IconButton, useTheme, ActivityIndicator, Text } from 'react-native-paper';
import { ScreenWrapper } from '../../components/common/ScreenWrapper';
import { ChatBubble } from '../../components/coach/ChatBubble';
import { InsightCard } from '../../components/coach/InsightCard';
import { EmptyState } from '../../components/common/EmptyState';
import { useCoachChat } from '../../hooks/useCoachChat';
import { useCoachStore } from '../../store/useCoachStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { spacing } from '../../constants/spacing';

export function CoachHomeScreen() {
  const theme = useTheme();
  const [input, setInput] = useState('');
  const { messages, isGenerating, sendMessage } = useCoachChat();
  const weeklyInsight = useCoachStore((s) => s.weeklyInsight);
  const profile = useSettingsStore((s) => s.userProfile);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isGenerating) return;
    setInput('');
    await sendMessage(text);
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  if (!profile) {
    return (
      <ScreenWrapper>
        <EmptyState
          icon="robot-outline"
          title="Set up your profile first"
          subtitle="Complete your profile in Settings to get personalized coaching."
        />
      </ScreenWrapper>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(m) => m.id}
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={styles.messages}
        ListHeaderComponent={
          weeklyInsight ? (
            <View style={styles.insightContainer}>
              <InsightCard insight={weeklyInsight} />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <EmptyState
            icon="robot-outline"
            title={`Hi ${profile.name}!`}
            subtitle="Ask me anything about your training, nutrition, or progress."
          />
        }
        renderItem={({ item }) => <ChatBubble message={item} />}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />

      <View style={[styles.inputBar, { backgroundColor: theme.colors.surface }]}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Ask your coach..."
          mode="outlined"
          dense
          style={styles.input}
          multiline
          maxLength={1000}
          onSubmitEditing={handleSend}
          blurOnSubmit={false}
          right={
            isGenerating ? (
              <TextInput.Icon icon={() => <ActivityIndicator size={16} />} />
            ) : undefined
          }
        />
        <IconButton
          icon="send"
          mode="contained"
          onPress={handleSend}
          disabled={!input.trim() || isGenerating}
          iconColor={theme.colors.onPrimary}
          containerColor={theme.colors.primary}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  messages: { paddingBottom: spacing.lg },
  insightContainer: { padding: spacing.base },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: spacing.sm,
    gap: spacing.xs,
    borderTopWidth: 1,
  },
  input: { flex: 1, maxHeight: 120 },
});
