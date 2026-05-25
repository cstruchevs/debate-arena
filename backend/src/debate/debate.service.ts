import { Injectable, Logger } from '@nestjs/common';
import { AiJudgeService } from '../ai-judge/ai-judge.service';

interface RoundMessage {
  userId: string;
  nickname: string;
  content: string;
}

interface RoomDebateState {
  player1Id: string;
  player2Id: string;
  player1Nickname: string;
  player2Nickname: string;
  currentRound: number;
  totalRounds: number;
  scenarioPrompt: string;
  conditions: string[];
  roundBuffer: Map<string, RoundMessage>;
  isEvaluating: boolean;
  endGameRequests: Set<string>;
}

export interface RoundVerdict {
  round: number;
  commentary: string;
  player1Id: string;
  player1Damage: number;
  player1Message: string;
  player2Id: string;
  player2Damage: number;
  player2Message: string;
  nextCondition?: string;
  isLastRound: boolean;
}

@Injectable()
export class DebateService {
  private readonly logger = new Logger(DebateService.name);
  private readonly rooms = new Map<string, RoomDebateState>();

  constructor(private readonly aiJudge: AiJudgeService) {}

  initRoom(
    roomId: string,
    player1Id: string,
    player1Nickname: string,
    player2Id: string,
    player2Nickname: string,
    scenarioPrompt: string,
    totalRounds = 5,
  ): void {
    this.rooms.set(roomId, {
      player1Id,
      player2Id,
      player1Nickname,
      player2Nickname,
      currentRound: 1,
      totalRounds,
      scenarioPrompt,
      conditions: [],
      roundBuffer: new Map(),
      isEvaluating: false,
      endGameRequests: new Set(),
    });
  }

  updateScenario(roomId: string, scenarioPrompt: string): void {
    const state = this.rooms.get(roomId);
    if (state) state.scenarioPrompt = scenarioPrompt;
  }

  addMessage(
    roomId: string,
    userId: string,
    nickname: string,
    content: string,
  ): boolean {
    const state = this.rooms.get(roomId);
    if (!state || state.isEvaluating) return false;

    state.roundBuffer.set(userId, { userId, nickname, content });

    return (
      state.roundBuffer.has(state.player1Id) &&
      state.roundBuffer.has(state.player2Id)
    );
  }

  async evaluateRound(roomId: string): Promise<RoundVerdict | null> {
    const state = this.rooms.get(roomId);
    if (!state) return null;

    state.isEvaluating = true;

    const player1Msg = state.roundBuffer.get(state.player1Id);
    const player2Msg = state.roundBuffer.get(state.player2Id);

    if (!player1Msg || !player2Msg) {
      state.isEvaluating = false;
      return null;
    }

    const isLastRound = state.currentRound >= state.totalRounds;

    try {
      const result = await this.aiJudge.evaluate({
        scenario: state.scenarioPrompt,
        conditions: state.conditions,
        round: state.currentRound,
        totalRounds: state.totalRounds,
        player1Nickname: state.player1Nickname,
        player1Message: player1Msg.content,
        player2Nickname: state.player2Nickname,
        player2Message: player2Msg.content,
      });

      const verdict: RoundVerdict = {
        round: state.currentRound,
        commentary: `${result.player1Analysis}\n\n${result.player2Analysis}\n\n${result.commentary}`,
        player1Id: state.player1Id,
        player1Damage: result.player1Damage,
        player1Message: player1Msg.content,
        player2Id: state.player2Id,
        player2Damage: result.player2Damage,
        player2Message: player2Msg.content,
        nextCondition: result.nextCondition,
        isLastRound,
      };

      if (!isLastRound) {
        state.currentRound++;
        state.roundBuffer.clear();
        if (result.nextCondition) {
          state.conditions.push(result.nextCondition);
        }
      }

      state.isEvaluating = false;
      return verdict;
    } catch (error) {
      this.logger.error(
        'AI judge evaluation failed',
        error instanceof Error ? error.message : String(error),
      );
      state.isEvaluating = false;

      if (!isLastRound) {
        state.currentRound++;
        state.roundBuffer.clear();
      }

      return {
        round: state.currentRound - (isLastRound ? 0 : 1),
        commentary:
          'The AI judge tripped over a cable. Both players take 10 damage for the inconvenience.',
        player1Id: state.player1Id,
        player1Damage: 10,
        player1Message: player1Msg.content,
        player2Id: state.player2Id,
        player2Damage: 10,
        player2Message: player2Msg.content,
        isLastRound,
      };
    }
  }

  requestEndGame(roomId: string, userId: string): boolean {
    const state = this.rooms.get(roomId);
    if (!state) return false;

    state.endGameRequests.add(userId);

    return (
      state.endGameRequests.has(state.player1Id) &&
      state.endGameRequests.has(state.player2Id)
    );
  }

  clearRoom(roomId: string): void {
    this.rooms.delete(roomId);
  }
}
