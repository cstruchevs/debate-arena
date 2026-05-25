import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type {
  AiJudgeProvider,
  JudgeInput,
  JudgeResult,
} from './ai-judge.interface';
import { AnthropicProvider } from './providers/anthropic.provider';
import { GroqProvider } from './providers/groq.provider';
import { GeminiProvider } from './providers/gemini.provider';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function parseJudgeJson(
  text: string,
  includeNextCondition: boolean,
): JudgeResult {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch)
    throw new Error(`No JSON found in response: ${text.slice(0, 200)}`);

  const parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;

  return {
    player1Analysis:
      (parsed['player1Analysis'] as string) ?? 'Interesting choice.',
    player1Damage: clamp(Number(parsed['player1Damage'] ?? 12), 0, 25),
    player2Analysis: (parsed['player2Analysis'] as string) ?? 'Bold strategy.',
    player2Damage: clamp(Number(parsed['player2Damage'] ?? 12), 0, 25),
    commentary:
      (parsed['commentary'] as string) ?? 'Both players survive... barely.',
    nextCondition: includeNextCondition
      ? ((parsed['nextCondition'] as string) ?? '') || undefined
      : undefined,
  };
}

function buildPrompt(input: JudgeInput): string {
  const conditionsText =
    input.conditions.length > 0
      ? `\nADDITIONAL COMPLICATIONS (already happened): ${input.conditions.join(' | ')}`
      : '';

  const isLastRound = input.round >= input.totalRounds;

  const nextConditionField = !isLastRound
    ? ',\n  "nextCondition": "One absurd new twist added to the scenario for next round (funny, 1 sentence)"'
    : '';

  return `You are the AI judge of a funny survival debate game. Two players argue what they would do in an absurd survival scenario. Analyze their strategies with dark humor and decide who has better survival chances.

SCENARIO: ${input.scenario}${conditionsText}

ROUND ${input.round} of ${input.totalRounds}

PLAYER 1 (${input.player1Nickname}) says:
"${input.player1Message}"

PLAYER 2 (${input.player2Nickname}) says:
"${input.player2Message}"

This is a comedy game — be creative, absurd, and roast both players. Analyze each strategy seriously within the silly scenario context.

Reply in valid JSON only, no extra text outside JSON:
{
  "player1Analysis": "Funny 1-2 sentence analysis of ${input.player1Nickname}'s survival odds",
  "player1Damage": <integer 0-25, higher = worse argument>,
  "player2Analysis": "Funny 1-2 sentence analysis of ${input.player2Nickname}'s survival odds",
  "player2Damage": <integer 0-25, higher = worse argument>,
  "commentary": "1-2 sentence final verdict comparing both players"${nextConditionField}
}

Damage scale: 0-5 = brilliant, 6-12 = decent, 13-20 = bad, 21-25 = catastrophic. Make the two damage values DIFFERENT.`;
}

@Injectable()
export class AiJudgeService implements OnModuleInit {
  private readonly logger = new Logger(AiJudgeService.name);
  private provider: AiJudgeProvider | null = null;

  onModuleInit() {
    const anthropicKey = process.env['ANTHROPIC_API_KEY'];
    const groqKey = process.env['GROQ_API_KEY'];
    const geminiKey = process.env['GEMINI_API_KEY'];

    if (groqKey) {
      this.provider = new GroqProvider(groqKey);
    } else if (geminiKey) {
      this.provider = new GeminiProvider(geminiKey);
    } else if (anthropicKey) {
      this.provider = new AnthropicProvider(anthropicKey);
    }

    if (this.provider) {
      this.logger.log(`AI judge provider: ${this.provider.name}`);
    } else {
      this.logger.warn(
        'No AI judge API key found. Set GROQ_API_KEY, GEMINI_API_KEY, or ANTHROPIC_API_KEY in .env',
      );
    }
  }

  async evaluate(input: JudgeInput): Promise<JudgeResult> {
    if (!this.provider) {
      this.logger.warn('No AI provider configured — using mock verdict');
      return this.mockVerdict(input);
    }

    const isLastRound = input.round >= input.totalRounds;
    const prompt = buildPrompt(input);

    this.logger.log(`[Round ${input.round}] Calling ${this.provider.name}...`);

    const text = await this.provider.call(prompt);

    this.logger.log(`[Round ${input.round}] Raw response: ${text}`);

    const result = parseJudgeJson(text, !isLastRound);

    this.logger.log(
      `[Round ${input.round}] VERDICT:\n` +
        `  ${input.player1Nickname}: "${input.player1Message}"\n` +
        `  → ${result.player1Analysis} (−${result.player1Damage} HP)\n` +
        `  ${input.player2Nickname}: "${input.player2Message}"\n` +
        `  → ${result.player2Analysis} (−${result.player2Damage} HP)\n` +
        `  Judge: ${result.commentary}`,
    );

    return result;
  }

  private mockVerdict(input: JudgeInput): JudgeResult {
    const damages = [5, 8, 12, 15, 18, 20];
    const p1d = damages[Math.floor(Math.random() * damages.length)];
    const p2d = damages.filter((d) => d !== p1d)[
      Math.floor(Math.random() * (damages.length - 1))
    ];
    return {
      player1Analysis: `${input.player1Nickname}'s plan is questionable at best.`,
      player1Damage: p1d,
      player2Analysis: `${input.player2Nickname}'s approach is equally chaotic.`,
      player2Damage: p2d,
      commentary: 'Both players manage to survive through sheer stupidity.',
    };
  }
}
