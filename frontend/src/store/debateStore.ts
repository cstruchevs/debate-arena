import { create } from 'zustand'

interface Message {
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

interface DebateState {
  messages: Message[]
  scores: Score
  myDraft: string
  aiVerdict: string | null
  addMessage: (msg: Message) => void
  setMyDraft: (draft: string) => void
  setScores: (scores: Score) => void
  setAiVerdict: (verdict: string) => void
  reset: () => void
}

export const useDebateStore = create<DebateState>((set) => ({
  messages: [],
  scores: { player1: 100, player2: 100 },
  myDraft: '',
  aiVerdict: null,
  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setMyDraft: (draft) => set({ myDraft: draft }),
  setScores: (scores) => set({ scores }),
  setAiVerdict: (verdict) => set({ aiVerdict: verdict }),
  reset: () => set({ messages: [], scores: { player1: 100, player2: 100 }, myDraft: '', aiVerdict: null }),
}))
