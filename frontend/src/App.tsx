import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuthStore } from './store/authStore'
import { useRoomStore } from './store/roomStore'
import { AuthModal } from './components/AuthModal'
import { InviteModal } from './components/InviteModal'
import { JoinRoomModal } from './components/JoinRoomModal'
import { DebateArena } from './components/DebateArena/index'
import { Button } from './components/ui/Button'
import { Modal } from './components/ui/Modal'
import { socket, connectSocket, disconnectSocket } from './socket/socket'

interface Player {
  id: string
  nickname: string
}

interface RoomReadyPayload {
  roomId: string
  topicId: number
  player1: Player
  player2: Player
}

export default function App() {
  const [showAuth, setShowAuth] = useState(false)
  const [showInvite, setShowInvite] = useState(false)
  const [showLeaveWarning, setShowLeaveWarning] = useState(false)

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  const logout = useAuthStore((s) => s.logout)

  const room = useRoomStore((s) => s.room)
  const setRoom = useRoomStore((s) => s.setRoom)
  const clearRoom = useRoomStore((s) => s.clearRoom)
  const pendingInvite = useRoomStore((s) => s.pendingInvite)
  const setPendingInvite = useRoomStore((s) => s.setPendingInvite)
  const clearPendingInvite = useRoomStore((s) => s.clearPendingInvite)

  useEffect(() => {
    if (!isAuthenticated || !token || !user) {
      disconnectSocket()
      return
    }

    connectSocket(token)

    const inviteEvent = `invite:${user.id}`

    socket.on(inviteEvent, (payload: { roomId: string; from: string; topicId: number }) => {
      setPendingInvite({ roomId: payload.roomId, from: payload.from, topicId: payload.topicId })
    })

    socket.on('room-ready', (data: RoomReadyPayload) => {
      setRoom({ id: data.roomId, topicId: data.topicId, player1: data.player1, player2: data.player2, status: 'active' })
      setShowInvite(false)
      clearPendingInvite()
    })

    socket.on('opponent-left', () => {
      clearRoom()
    })

    return () => {
      socket.off(inviteEvent)
      socket.off('room-ready')
      socket.off('opponent-left')
    }
  }, [isAuthenticated, token, user?.id])

  const handleLogout = () => {
    clearRoom()
    logout()
    disconnectSocket()
  }

  const handleLeaveRoom = () => {
    if (room) {
      socket.emit('leave-room', { roomId: room.id })
    }
    clearRoom()
    setShowLeaveWarning(false)
  }

  return (
    <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <span className="text-sm font-bold tracking-tight text-white">Debate</span>
            <span className="text-sm font-bold tracking-tight text-purple">SURVIVAL</span>
            <span className="text-sm font-bold tracking-tight text-white">Arena</span>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-border">
                <div
                  className="w-1.5 h-1.5 rounded-full bg-green"
                  style={{ boxShadow: '0 0 6px rgba(34, 197, 94, 0.6)' }}
                />
                <span className="text-xs text-off-white font-medium">@{user?.nickname}</span>
              </div>

              {!room && (
                <Button variant="primary-green" size="sm" onClick={() => setShowInvite(true)}>
                  + Challenge
                </Button>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => room ? setShowLeaveWarning(true) : handleLogout()}
              >
                {room ? 'Leave Room' : 'Leave'}
              </Button>
            </>
          ) : (
            <Button variant="primary-purple" size="sm" onClick={() => setShowAuth(true)}>
              Enter Arena
            </Button>
          )}
        </nav>
      </header>

      {/* Main content */}
      <main className="flex-1 min-h-0">
        {isAuthenticated ? (
          <DebateArena />
        ) : (
          <LandingState onEnter={() => setShowAuth(true)} />
        )}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
        {showInvite && <InviteModal onClose={() => setShowInvite(false)} />}
        {pendingInvite && (
          <JoinRoomModal onDecline={clearPendingInvite} />
        )}
        {showLeaveWarning && (
          <Modal onClose={() => setShowLeaveWarning(false)}>
            <div className="text-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl mx-auto mb-4"
                style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.25)' }}
              >
                ⚠️
              </div>
              <h2 className="text-lg font-semibold text-white mb-1">Leave the arena?</h2>
              <p className="text-sm text-gray mb-6">
                You'll forfeit this debate. Your opponent wins by default.
              </p>
              <div className="flex gap-2">
                <Button variant="ghost" size="md" fullWidth onClick={() => setShowLeaveWarning(false)}>
                  Stay & Fight
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  fullWidth
                  style={{ borderColor: 'rgba(239,68,68,0.4)', color: '#f87171' }}
                  onClick={handleLeaveRoom}
                >
                  Leave
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function LandingState({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 px-4 relative">
      <div
        className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(34,197,94,0.10) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center relative z-10"
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium mb-6"
          style={{
            color: '#22c55e',
            borderColor: 'rgba(34, 197, 94, 0.25)',
            backgroundColor: 'rgba(34, 197, 94, 0.05)',
          }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full bg-green"
            style={{ boxShadow: '0 0 6px rgba(34, 197, 94, 0.6)' }}
          />
          Real-time debates • AI judged • Survival themed
        </div>

        <h1 className="text-5xl font-bold tracking-tighter mb-3">
          <span className="text-white">Debate </span>
          <span
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #9d5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Survival
          </span>
          <br />
          <span className="text-white">Arena</span>
        </h1>

        <p className="text-gray text-sm max-w-md mx-auto leading-relaxed mb-8">
          Face ridiculous survival scenarios. Argue your way out. Let AI decide who lives.
        </p>

        <Button variant="primary-purple" size="lg" onClick={onEnter}>
          Enter the Arena
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="grid grid-cols-3 gap-4 max-w-2xl w-full relative z-10"
      >
        {[
          { icon: '⚔️', title: '1v1 Battles', desc: 'Challenge any player by nickname' },
          { icon: '🤖', title: 'AI Judged', desc: 'AI decides who survives' },
          { icon: '💀', title: 'Survival Mode', desc: 'Lose HP with every weak argument' },
        ].map((feature) => (
          <div key={feature.title} className="rounded-xl p-4 border border-border bg-dark">
            <div className="flex gap-2 items-center">
              <div className="text-xl mb-2">{feature.icon}</div>
              <div className="text-xs font-semibold text-white mb-1">{feature.title}</div>
            </div>
            <div className="text-[11px] text-gray">{feature.desc}</div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
