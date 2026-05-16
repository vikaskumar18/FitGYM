import Anthropic from '@anthropic-ai/sdk';
import { AIModelTier } from '../../types/aiProvider';
import { AI_PROVIDERS } from '../../data/aiProviders';
import { AIService, StreamChunk } from '../AIServiceInterface';

export class AnthropicService implements AIService {
  private client: Anthropic;
  private models = AI_PROVIDERS.anthropic.models;

  constructor(apiKey: string) {
    this.client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  }

  async *streamMessage(
    systemPrompt: string,
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
    tier: AIModelTier,
  ): AsyncGenerator<StreamChunk> {
    const stream = await this.client.messages.stream({
      model: this.models[tier].modelId,
      max_tokens: tier === 'fast' ? 1024 : 4096,
      system: systemPrompt,
      messages,
    });

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        yield { delta: event.delta.text, done: false };
      }
    }
    yield { delta: '', done: true };
  }

  async generateStructured<T>(
    systemPrompt: string,
    userPrompt: string,
    tier: AIModelTier,
  ): Promise<T> {
    const response = await this.client.messages.create({
      model: this.models[tier].modelId,
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    });

    const text = response.content
      .filter((b) => b.type === 'text')
      .map((b) => (b as { type: 'text'; text: string }).text)
      .join('');

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');
    return JSON.parse(jsonMatch[0]) as T;
  }
}
