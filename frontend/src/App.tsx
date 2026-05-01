import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuthStore } from './store/authStore'
import { useRoomStore } from './store/roomStore'
import { AuthModal } from './components/AuthModal'
import { InviteModal } from './components/InviteModal'
import { JoinRoomModal } from './components/JoinRoomModal'
import { DebateArena } from './components/DebateArena'

export default function App() {
  const [showAuth, setShowAuth] = useState(false)
  const [showInvite, setShowInvite] = useState(false)

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  const pendingInvite = useRoomStore((s) => s.pendingInvite)
  const clearPendingInvite = useRoomStore((s) => s.clearPendingInvite)

  return (
    <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #22c55e)',
              boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)',
            }}
          >
            ⚔
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-white">Debate</span>
            <span className="text-sm font-bold tracking-tight text-purple">Arena</span>
          </div>
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full border"
            style={{
              color: '#22c55e',
              borderColor: 'rgba(34, 197, 94, 0.3)',
              backgroundColor: 'rgba(34, 197, 94, 0.05)',
            }}
          >
            SURVIVAL
          </span>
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

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowInvite(true)}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #22c55e, #4ade80)',
                  color: '#0a0a0a',
                  boxShadow: '0 2px 12px rgba(34, 197, 94, 0.3)',
                }}
              >
                + Challenge
              </motion.button>

              <button
                onClick={logout}
                className="px-3 py-1.5 text-xs text-gray hover:text-white rounded-lg hover:bg-surface transition-colors cursor-pointer"
              >
                Leave
              </button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAuth(true)}
              className="px-4 py-1.5 text-xs font-semibold rounded-lg cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #9d5cf6)',
                color: '#fff',
                boxShadow: '0 2px 12px rgba(124, 58, 237, 0.3)',
              }}
            >
              Enter Arena
            </motion.button>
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
        {showInvite && (
          <InviteModal
            onClose={() => setShowInvite(false)}
            onInvite={(nick) => console.log('Invite sent to', nick)}
          />
        )}
        {pendingInvite && (
          <JoinRoomModal
            onAccept={() => clearPendingInvite()}
            onDecline={() => clearPendingInvite()}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function LandingState({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 px-4 relative">
      {/* Glow orbs */}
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

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onEnter}
          className="px-8 py-3 rounded-xl text-sm font-bold cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #22c55e)',
            color: '#fff',
            boxShadow: '0 4px 30px rgba(124, 58, 237, 0.35)',
          }}
        >
          Enter the Arena
        </motion.button>
      </motion.div>

      {/* Feature cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="grid grid-cols-3 gap-4 max-w-2xl w-full relative z-10"
      >
        {[
          { icon: '⚔️', title: '1v1 Battles', desc: 'Challenge any player by nickname' },
          { icon: '🤖', title: 'AI Judged', desc: 'Claude decides who survives' },
          { icon: '💀', title: 'Survival Mode', desc: 'Lose HP with every weak argument' },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-xl p-4 border border-border bg-dark"
          >
            <div className="text-xl mb-2">{f.icon}</div>
            <div className="text-xs font-semibold text-white mb-1">{f.title}</div>
            <div className="text-[11px] text-gray">{f.desc}</div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
