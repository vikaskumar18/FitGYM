import { AIModelTier } from '../types/aiProvider';

export interface StreamChunk {
  delta: string;
  done: boolean;
}

export interface AIService {
  streamMessage(
    systemPrompt: string,
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
    tier: AIModelTier,
  ): AsyncGenerator<StreamChunk>;

  generateStructured<T>(
    systemPrompt: string,
    userPrompt: string,
    tier: AIModelTier,
  ): Promise<T>;
}
