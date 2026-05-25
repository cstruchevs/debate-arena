import { create } from 'zustand'

export interface VerdictMessage {
  round: number
  commentary: string
  player1Damage: number
  player2Damage: number
  timestamp: string
}

export interface RoundVerdictPayload {
  round: number
  commentary: string
  player1Id: string
  player1Damage: number
  player1Message: string
  player2Id: string
  player2Damage: number
  player2Message: string
  nextCondition?: string
  isLastRound: boolean
}

interface Score {
  player1: number
  player2: number
}

export const TOTAL_ROUNDS = 5

interface DebateState {
  scores: Score
  myDraft: string
  verdictMessages: VerdictMessage[]

  gameStarted: boolean
  currentRound: number
  myRoundSubmitted: boolean
  opponentRoundSubmitted: boolean
  waitingForVerdict: boolean

  mySubmittedText: string | null
  opponentRevealedText: string | null

  roundConditions: string[]
  countdown: number | null
  overriddenTopicId: number | null
  isKnockout: boolean

  setMyDraft: (draft: string) => void
  startGame: () => void
  submitMyRound: (text: string) => void
  setOpponentSubmitted: () => void
  applyVerdict: (verdict: RoundVerdictPayload, isPlayer1: boolean) => void
  setCountdown: (value: number | null) => void
  advanceRound: () => void
  forceEndGame: () => void
  startNewGame: (topicId: number) => void
  setOverriddenTopic: (id: number) => void
  reset: () => void
}

export const useDebateStore = create<DebateState>((set) => ({
  scores: { player1: 100, player2: 100 },
  myDraft: '',
  verdictMessages: [],
  gameStarted: false,
  currentRound: 0,
  myRoundSubmitted: false,
  opponentRoundSubmitted: false,
  waitingForVerdict: false,
  mySubmittedText: null,
  opponentRevealedText: null,
  roundConditions: [],
  countdown: null,
  overriddenTopicId: null,
  isKnockout: false,

  setMyDraft: (draft) => set({ myDraft: draft }),

  startGame: () =>
    set({
      gameStarted: true,
      currentRound: 1,
      myRoundSubmitted: false,
      opponentRoundSubmitted: false,
      waitingForVerdict: false,
      mySubmittedText: null,
      opponentRevealedText: null,
      scores: { player1: 100, player2: 100 },
      verdictMessages: [],
      roundConditions: [],
      countdown: null,
      myDraft: '',
      isKnockout: false,
    }),

  submitMyRound: (text) =>
    set((s) => ({
      myRoundSubmitted: true,
      mySubmittedText: text,
      waitingForVerdict: s.opponentRoundSubmitted,
      myDraft: '',
    })),

  setOpponentSubmitted: () =>
    set((s) => ({
      opponentRoundSubmitted: true,
      waitingForVerdict: s.myRoundSubmitted,
    })),

  applyVerdict: (verdict, isPlayer1) =>
    set((s) => {
      const newScores = {
        player1: Math.max(0, s.scores.player1 - verdict.player1Damage),
        player2: Math.max(0, s.scores.player2 - verdict.player2Damage),
      }
      const opponentText = isPlayer1 ? verdict.player2Message : verdict.player1Message
      const newConditions = verdict.nextCondition
        ? [...s.roundConditions, verdict.nextCondition]
        : s.roundConditions
      const newVerdict: VerdictMessage = {
        round: verdict.round,
        commentary: verdict.commentary,
        player1Damage: verdict.player1Damage,
        player2Damage: verdict.player2Damage,
        timestamp: new Date().toISOString(),
      }
      const isKnockout = newScores.player1 === 0 || newScores.player2 === 0

      if (isKnockout) {
        return {
          scores: newScores,
          opponentRevealedText: opponentText,
          verdictMessages: [...s.verdictMessages, newVerdict],
          waitingForVerdict: false,
          roundConditions: newConditions,
          countdown: null,
          gameStarted: false,
          currentRound: TOTAL_ROUNDS,
          isKnockout: true,
        }
      }

      return {
        scores: newScores,
        opponentRevealedText: opponentText,
        verdictMessages: [...s.verdictMessages, newVerdict],
        waitingForVerdict: false,
        roundConditions: newConditions,
        countdown: verdict.isLastRound ? null : 5,
        gameStarted: !verdict.isLastRound,
      }
    }),

  setCountdown: (value) => set({ countdown: value }),

  advanceRound: () =>
    set((s) => ({
      currentRound: s.currentRound + 1,
      myRoundSubmitted: false,
      opponentRoundSubmitted: false,
      waitingForVerdict: false,
      mySubmittedText: null,
      opponentRevealedText: null,
      myDraft: '',
      countdown: null,
      gameStarted: true,
    })),

  setOverriddenTopic: (id) => set({ overriddenTopicId: id }),

  forceEndGame: () =>
    set({
      gameStarted: false,
      currentRound: TOTAL_ROUNDS,
      countdown: null,
      waitingForVerdict: false,
    }),

  startNewGame: (topicId) =>
    set({
      scores: { player1: 100, player2: 100 },
      myDraft: '',
      verdictMessages: [],
      gameStarted: false,
      currentRound: 0,
      myRoundSubmitted: false,
      opponentRoundSubmitted: false,
      waitingForVerdict: false,
      mySubmittedText: null,
      opponentRevealedText: null,
      roundConditions: [],
      countdown: null,
      overriddenTopicId: topicId,
      isKnockout: false,
    }),

  reset: () =>
    set({
      scores: { player1: 100, player2: 100 },
      myDraft: '',
      verdictMessages: [],
      gameStarted: false,
      currentRound: 0,
      myRoundSubmitted: false,
      opponentRoundSubmitted: false,
      waitingForVerdict: false,
      mySubmittedText: null,
      opponentRevealedText: null,
      roundConditions: [],
      countdown: null,
      overriddenTopicId: null,
      isKnockout: false,
    }),
}))
