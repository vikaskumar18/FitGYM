import { AIModelTier, AIProviderID } from '../../types/aiProvider';
import { AI_PROVIDERS } from '../../data/aiProviders';
import { AIService, StreamChunk } from '../AIServiceInterface';

interface OAIMessage { role: 'user' | 'assistant' | 'system'; content: string }
interface OAIDelta { delta: { content?: string } }

export class OpenAICompatService implements AIService {
  private baseUrl: string;
  private apiKey: string;
  private models: { fast: { modelId: string }; powerful: { modelId: string } };

  constructor(providerId: Exclude<AIProviderID, 'anthropic' | 'gemini'>, apiKey: string) {
    const config = AI_PROVIDERS[providerId];
    this.baseUrl = config.apiBaseUrl;
    this.apiKey = apiKey;
    this.models = config.models;
  }

  async *streamMessage(
    systemPrompt: string,
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
    tier: AIModelTier,
  ): AsyncGenerator<StreamChunk> {
    const body: { model: string; messages: OAIMessage[]; stream: boolean; max_tokens: number } = {
      model: this.models[tier].modelId,
      max_tokens: tier === 'fast' ? 1024 : 4096,
      stream: true,
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
    };

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`API error ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) throw new Error('No response body');

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        const trimmed = line.replace(/^data: /, '').trim();
        if (!trimmed || trimmed === '[DONE]') continue;
        try {
          const parsed = JSON.parse(trimmed) as { choices: OAIDelta[] };
          const delta = parsed.choices[0]?.delta?.content ?? '';
          if (delta) yield { delta, done: false };
        } catch {
          // ignore malformed SSE lines
        }
      }
    }
    yield { delta: '', done: true };
  }

  async generateStructured<T>(
    systemPrompt: string,
    userPrompt: string,
    tier: AIModelTier,
  ): Promise<T> {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.models[tier].modelId,
        max_tokens: 4096,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!response.ok) throw new Error(`API error ${response.status}`);
    const json = await response.json() as { choices: Array<{ message: { content: string } }> };
    const text = json.choices[0]?.message?.content ?? '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');
    return JSON.parse(jsonMatch[0]) as T;
  }
}
