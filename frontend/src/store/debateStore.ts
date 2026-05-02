import { create } from 'zustand'

export interface Message {
  id: string
  userId: string
  nickname: string
  content: string
  timestamp: string
}

interface Score {
  player1: number
  player2: number
}

export const TOTAL_ROUNDS = 5

interface DebateState {
  messages: Message[]
  scores: Score
  myDraft: string
  aiVerdict: string | null

  gameStarted: boolean
  currentRound: number
  myRoundSubmitted: boolean
  opponentRoundSubmitted: boolean
  overriddenTopicId: number | null

  addMessage: (msg: Message) => void
  setMyDraft: (draft: string) => void
  setScores: (scores: Score) => void
  setAiVerdict: (verdict: string) => void
  startGame: () => void
  submitMyRound: () => void
  receiveOpponentMessage: () => void
  setOverriddenTopic: (id: number) => void
  reset: () => void
}

export const useDebateStore = create<DebateState>((set) => ({
  messages: [],
  scores: { player1: 100, player2: 100 },
  myDraft: '',
  aiVerdict: null,
  gameStarted: false,
  currentRound: 0,
  myRoundSubmitted: false,
  opponentRoundSubmitted: false,
  overriddenTopicId: null,

  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setMyDraft: (draft) => set({ myDraft: draft }),
  setScores: (scores) => set({ scores }),
  setAiVerdict: (verdict) => set({ aiVerdict: verdict }),

  startGame: () => set({
    gameStarted: true,
    currentRound: 1,
    myRoundSubmitted: false,
    opponentRoundSubmitted: false,
  }),

  submitMyRound: () => set((s) => {
    if (s.opponentRoundSubmitted) {
      if (s.currentRound >= TOTAL_ROUNDS) {
        return { myRoundSubmitted: true, gameStarted: false }
      }
      return { myRoundSubmitted: false, opponentRoundSubmitted: false, currentRound: s.currentRound + 1 }
    }
    return { myRoundSubmitted: true }
  }),

  receiveOpponentMessage: () => set((s) => {
    if (!s.gameStarted) return {}
    if (s.myRoundSubmitted) {
      if (s.currentRound >= TOTAL_ROUNDS) {
        return { opponentRoundSubmitted: true, gameStarted: false }
      }
      return { myRoundSubmitted: false, opponentRoundSubmitted: false, currentRound: s.currentRound + 1 }
    }
    return { opponentRoundSubmitted: true }
  }),

  setOverriddenTopic: (id) => set({ overriddenTopicId: id }),

  reset: () => set({
    messages: [],
    scores: { player1: 100, player2: 100 },
    myDraft: '',
    aiVerdict: null,
    gameStarted: false,
    currentRound: 0,
    myRoundSubmitted: false,
    opponentRoundSubmitted: false,
    overriddenTopicId: null,
  }),
}))
