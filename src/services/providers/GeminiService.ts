import { AIModelTier } from '../../types/aiProvider';
import { AI_PROVIDERS } from '../../data/aiProviders';
import { AIService, StreamChunk } from '../AIServiceInterface';

interface GeminiContent { role: 'user' | 'model'; parts: Array<{ text: string }> }
interface GeminiChunk { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }

export class GeminiService implements AIService {
  private apiKey: string;
  private models = AI_PROVIDERS.gemini.models;
  private baseUrl = AI_PROVIDERS.gemini.apiBaseUrl;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private toGeminiHistory(
    systemPrompt: string,
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
  ): GeminiContent[] {
    const history: GeminiContent[] = [];
    // Gemini doesn't have a system role — prepend it to the first user message
    const firstUserIdx = messages.findIndex((m) => m.role === 'user');
    return messages.map((m, i) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: i === firstUserIdx ? `${systemPrompt}\n\n${m.content}` : m.content }],
    }));
  }

  async *streamMessage(
    systemPrompt: string,
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
    tier: AIModelTier,
  ): AsyncGenerator<StreamChunk> {
    const model = this.models[tier].modelId;
    const url = `${this.baseUrl}/models/${model}:streamGenerateContent?alt=sse&key=${this.apiKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: this.toGeminiHistory(systemPrompt, messages) }),
    });

    if (!response.ok) throw new Error(`Gemini error ${response.status}`);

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
        if (!trimmed) continue;
        try {
          const chunk = JSON.parse(trimmed) as GeminiChunk;
          const text = chunk.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
          if (text) yield { delta: text, done: false };
        } catch {
          // ignore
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
    const model = this.models[tier].modelId;
    const url = `${this.baseUrl}/models/${model}:generateContent?key=${this.apiKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
      }),
    });

    if (!response.ok) throw new Error(`Gemini error ${response.status}`);
    const json = await response.json() as { candidates: Array<{ content: { parts: Array<{ text: string }> } }> };
    const text = json.candidates[0]?.content?.parts[0]?.text ?? '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');
    return JSON.parse(jsonMatch[0]) as T;
  }
}
