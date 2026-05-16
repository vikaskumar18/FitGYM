import { useCallback } from 'react';
import { useCoachStore } from '../store/useCoachStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { useContextSnapshot } from './useContextSnapshot';
import { streamCoachMessage } from '../services/claudeCoachService';
import { nanoid } from 'nanoid/non-secure';

export function useCoachChat() {
  const messages = useCoachStore((s) => s.messages);
  const isGenerating = useCoachStore((s) => s.isGenerating);
  const addMessage = useCoachStore((s) => s.addMessage);
  const updateStreamingMessage = useCoachStore((s) => s.updateStreamingMessage);
  const finaliseMessage = useCoachStore((s) => s.finaliseMessage);
  const setIsGenerating = useCoachStore((s) => s.setIsGenerating);
  const setNoKeyPrompt = useCoachStore((s) => s.setNoKeyPrompt);
  const aiProviderSettings = useSettingsStore((s) => s.aiProviderSettings);
  const ctx = useContextSnapshot();

  const sendMessage = useCallback(
    async (text: string) => {
      if (!ctx || isGenerating) return;

      // Add user message
      addMessage({ type: 'text', role: 'user', content: text });

      // Add placeholder assistant message for streaming
      const assistantId = nanoid();
      addMessage({ type: 'text', role: 'assistant', content: '' });
      setIsGenerating(true);

      try {
        const history = messages
          .filter((m) => m.type === 'text')
          .map((m) => ({
            role: m.role,
            content: (m as { type: 'text'; content: string }).content,
          }));
        history.push({ role: 'user', content: text });

        let accumulated = '';
        const stream = streamCoachMessage(ctx, history, aiProviderSettings);
        for await (const chunk of stream) {
          accumulated += chunk.delta;
          updateStreamingMessage(assistantId, accumulated);
        }
        finaliseMessage(assistantId);
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        if (errorMsg.startsWith('NO_KEY:')) {
          const providerId = errorMsg.replace('NO_KEY:', '');
          setNoKeyPrompt(providerId);
          updateStreamingMessage(assistantId, '⚠️ No API key set. Please add one in Settings.');
        } else {
          updateStreamingMessage(assistantId, '⚠️ Something went wrong. Please try again.');
        }
        finaliseMessage(assistantId);
      } finally {
        setIsGenerating(false);
      }
    },
    [ctx, isGenerating, messages, aiProviderSettings],
  );

  return { messages, isGenerating, sendMessage };
}
