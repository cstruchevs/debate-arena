export interface JudgeInput {
  scenario: string;
  conditions: string[];
  round: number;
  totalRounds: number;
  player1Nickname: string;
  player1Message: string;
  player2Nickname: string;
  player2Message: string;
}

export interface JudgeResult {
  player1Analysis: string;
  player1Damage: number;
  player2Analysis: string;
  player2Damage: number;
  commentary: string;
  nextCondition?: string;
}

export interface AiJudgeProvider {
  readonly name: string;
  call(prompt: string): Promise<string>;
}
