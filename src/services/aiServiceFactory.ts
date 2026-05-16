import { AIProviderID, AIModelTier } from '../types/aiProvider';
import { AIService } from './AIServiceInterface';
import { AnthropicService } from './providers/AnthropicService';
import { OpenAICompatService } from './providers/OpenAICompatService';
import { GeminiService } from './providers/GeminiService';

export function createAIService(providerId: AIProviderID, apiKey: string): AIService {
  switch (providerId) {
    case 'anthropic':
      return new AnthropicService(apiKey);
    case 'gemini':
      return new GeminiService(apiKey);
    case 'grok':
    case 'openai':
      return new OpenAICompatService(providerId, apiKey);
  }
}
