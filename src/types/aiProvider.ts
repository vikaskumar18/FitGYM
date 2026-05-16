import { AIFeatureTask } from './coach';

export type AIProviderID = 'anthropic' | 'gemini' | 'grok' | 'openai';
export type AIModelTier = 'fast' | 'powerful';

export interface AIModelSpec {
  modelId: string;
  tier: AIModelTier;
  displayName: string;
  contextWindow: number;
  supportsStreaming: boolean;
  supportsStructuredOutput: boolean;
}

export interface AIProviderConfig {
  id: AIProviderID;
  displayName: string;
  apiBaseUrl: string;
  keyStorageKey: string;
  docsUrl: string;
  models: Record<AIModelTier, AIModelSpec>;
}

export interface AIProviderSettings {
  activeProviderId: AIProviderID;
  preferredTierByTask: Partial<Record<AIFeatureTask, AIModelTier>>;
  providerOverrideByTask: Partial<Record<AIFeatureTask, AIProviderID>>;
}
