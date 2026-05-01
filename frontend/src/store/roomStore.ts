import { create } from 'zustand'

type RoomStatus = 'waiting' | 'active' | 'judging' | 'finished'

interface Room {
  id: string
  topic: string
  status: RoomStatus
  player1: { id: string; nickname: string }
  player2?: { id: string; nickname: string }
}

interface RoomState {
  room: Room | null
  pendingInvite: { roomId: string; from: string; topic: string } | null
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
