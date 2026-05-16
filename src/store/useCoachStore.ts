import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { nanoid } from 'nanoid/non-secure';

import { CoachMessage, TextCoachMessage, CardCoachMessage, InsightCard } from '../types';

const MAX_PERSISTED_MESSAGES = 100;

interface CoachState {
  messages: CoachMessage[];
  isGenerating: boolean;
  weeklyInsight: InsightCard | null;
  lastInsightGeneratedAt: string | null;
  onboardingShown: boolean;
  noKeyPromptProvider: string | null;
  coachingTipCache: Record<string, string>;
}

interface CoachActions {
  addMessage(msg: Omit<TextCoachMessage, 'id' | 'timestamp'> | Omit<CardCoachMessage, 'id' | 'timestamp'>): void;
  updateStreamingMessage(id: string, content: string): void;
  finaliseMessage(id: string): void;
  clearConversation(): void;
  setWeeklyInsight(insight: InsightCard): void;
  setIsGenerating(v: boolean): void;
  setOnboardingShown(v: boolean): void;
  setNoKeyPrompt(providerId: string | null): void;
  cacheCoachingTip(sessionId: string, tip: string): void;
}

type CoachStore = CoachState & CoachActions;

export const useCoachStore = create<CoachStore>()(
  persist(
    immer((set) => ({
      messages: [],
      isGenerating: false,
      weeklyInsight: null,
      lastInsightGeneratedAt: null,
      onboardingShown: false,
      noKeyPromptProvider: null,
      coachingTipCache: {},

      addMessage(msg) {
        const full = {
          ...msg,
          id: nanoid(),
          timestamp: new Date().toISOString(),
        } as CoachMessage;
        set((state) => {
          state.messages.push(full);
        });
      },

      updateStreamingMessage(id, content) {
        set((state) => {
          const msg = state.messages.find((m) => m.id === id);
          if (msg && msg.type === 'text') {
            msg.content = content;
            msg.isStreaming = true;
          }
        });
      },

      finaliseMessage(id) {
        set((state) => {
          const msg = state.messages.find((m) => m.id === id);
          if (msg) {
            msg.isStreaming = false;
          }
        });
      },

      clearConversation() {
        set((state) => {
          state.messages = [];
        });
      },

      setWeeklyInsight(insight) {
        set((state) => {
          state.weeklyInsight = insight;
          state.lastInsightGeneratedAt = new Date().toISOString();
        });
      },

      setIsGenerating(v) {
        set((state) => {
          state.isGenerating = v;
        });
      },

      setOnboardingShown(v) {
        set((state) => {
          state.onboardingShown = v;
        });
      },

      setNoKeyPrompt(providerId) {
        set((state) => {
          state.noKeyPromptProvider = providerId;
        });
      },

      cacheCoachingTip(sessionId, tip) {
        set((state) => {
          state.coachingTipCache[sessionId] = tip;
        });
      },
    })),
    {
      name: 'fitgym-coach',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        // Persist only the last 100 messages
        messages: state.messages.slice(-MAX_PERSISTED_MESSAGES),
        weeklyInsight: state.weeklyInsight,
        lastInsightGeneratedAt: state.lastInsightGeneratedAt,
        onboardingShown: state.onboardingShown,
        coachingTipCache: state.coachingTipCache,
      }),
    },
  ),
);
