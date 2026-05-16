import { AIProviderConfig, AIProviderID } from '../types/aiProvider';

export const AI_PROVIDERS: Record<AIProviderID, AIProviderConfig> = {
  anthropic: {
    id: 'anthropic',
    displayName: 'Claude (Anthropic)',
    apiBaseUrl: 'https://api.anthropic.com/v1',
    keyStorageKey: 'FITGYM_APIKEY_ANTHROPIC',
    docsUrl: 'https://console.anthropic.com/account/keys',
    models: {
      fast: {
        modelId: 'claude-haiku-4-5-20251001',
        tier: 'fast',
        displayName: 'Claude Haiku 4.5',
        contextWindow: 200000,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
      powerful: {
        modelId: 'claude-sonnet-4-6',
        tier: 'powerful',
        displayName: 'Claude Sonnet 4.6',
        contextWindow: 200000,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
    },
  },
  gemini: {
    id: 'gemini',
    displayName: 'Gemini (Google)',
    apiBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    keyStorageKey: 'FITGYM_APIKEY_GEMINI',
    docsUrl: 'https://aistudio.google.com/app/apikey',
    models: {
      fast: {
        modelId: 'gemini-2.0-flash',
        tier: 'fast',
        displayName: 'Gemini 2.0 Flash',
        contextWindow: 1000000,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
      powerful: {
        modelId: 'gemini-2.5-pro',
        tier: 'powerful',
        displayName: 'Gemini 2.5 Pro',
        contextWindow: 1000000,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
    },
  },
  grok: {
    id: 'grok',
    displayName: 'Grok (xAI)',
    apiBaseUrl: 'https://api.x.ai/v1',
    keyStorageKey: 'FITGYM_APIKEY_GROK',
    docsUrl: 'https://console.x.ai',
    models: {
      fast: {
        modelId: 'grok-3-mini',
        tier: 'fast',
        displayName: 'Grok 3 Mini',
        contextWindow: 131072,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
      powerful: {
        modelId: 'grok-3',
        tier: 'powerful',
        displayName: 'Grok 3',
        contextWindow: 131072,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
    },
  },
  openai: {
    id: 'openai',
    displayName: 'GPT (OpenAI)',
    apiBaseUrl: 'https://api.openai.com/v1',
    keyStorageKey: 'FITGYM_APIKEY_OPENAI',
    docsUrl: 'https://platform.openai.com/api-keys',
    models: {
      fast: {
        modelId: 'gpt-4o-mini',
        tier: 'fast',
        displayName: 'GPT-4o mini',
        contextWindow: 128000,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
      powerful: {
        modelId: 'gpt-4o',
        tier: 'powerful',
        displayName: 'GPT-4o',
        contextWindow: 128000,
        supportsStreaming: true,
        supportsStructuredOutput: true,
      },
    },
  },
};
