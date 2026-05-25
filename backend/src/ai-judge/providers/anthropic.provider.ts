import Anthropic from '@anthropic-ai/sdk';
import type { AiJudgeProvider } from '../ai-judge.interface';

export class AnthropicProvider implements AiJudgeProvider {
  readonly name = 'Anthropic (claude-haiku)';
  private readonly client: Anthropic;

  constructor(apiKey: string) {
    this.client = new Anthropic({ apiKey });
  }

  async call(prompt: string): Promise<string> {
    const response = await this.client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 600,
      messages: [{ role: 'user', content: prompt }],
    });
    return response.content[0].type === 'text' ? response.content[0].text : '';
  }
}
