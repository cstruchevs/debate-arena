import Groq from 'groq-sdk';
import type { AiJudgeProvider } from '../ai-judge.interface';

export class GroqProvider implements AiJudgeProvider {
  readonly name = 'Groq (llama-3.3-70b)';
  private readonly client: Groq;

  constructor(apiKey: string) {
    this.client = new Groq({ apiKey });
  }

  async call(prompt: string): Promise<string> {
    const response = await this.client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 600,
      messages: [{ role: 'user', content: prompt }],
    });
    return response.choices[0]?.message?.content ?? '';
  }
}
