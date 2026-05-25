import { GoogleGenerativeAI } from '@google/generative-ai';
import type { AiJudgeProvider } from '../ai-judge.interface';

export class GeminiProvider implements AiJudgeProvider {
  readonly name = 'Google Gemini (gemini-1.5-flash)';
  private readonly genAI: GoogleGenerativeAI;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async call(prompt: string): Promise<string> {
    const model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    return result.response.text();
  }
}
