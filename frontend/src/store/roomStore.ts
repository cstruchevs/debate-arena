import { create } from 'zustand'

type RoomStatus = 'waiting' | 'active' | 'judging' | 'finished'

interface Player {
  id: string
  nickname: string
}

interface Room {
  id: string
  topicId: number
  status: RoomStatus
  player1: Player
  player2?: Player
}

interface RoomState {
  room: Room | null
  pendingInvite: { roomId: string; from: string; topicId: number } | null
  setRoom: (room: Room) => void
  clearRoom: () => void
  setPendingInvite: (invite: RoomState['pendingInvite']) => void
  clearPendingInvite: () => void
}

export const useRoomStore = create<RoomState>((set) => ({
  room: null,
  pendingInvite: null,
  setRoom: (room) => set({ room }),
  clearRoom: () => set({ room: null }),
  setPendingInvite: (invite) => set({ pendingInvite: invite }),
  clearPendingInvite: () => set({ pendingInvite: null }),
}))
