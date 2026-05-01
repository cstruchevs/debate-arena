import { motion } from 'framer-motion'
import { useRoomStore } from '../store/roomStore'

interface Props {
  onAccept: () => void
  onDecline: () => void
}

export function JoinRoomModal({ onAccept, onDecline }: Props) {
  const invite = useRoomStore((s) => s.pendingInvite)

  if (!invite) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.25, type: 'spring', stiffness: 300, damping: 25 }}
        className="relative w-full max-w-sm bg-dark border border-border rounded-2xl p-6 shadow-2xl text-center"
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl mx-auto mb-4"
          style={{ background: 'rgba(124, 58, 237, 0.15)', border: '1px solid rgba(124, 58, 237, 0.3)' }}
        >
          ⚔️
        </div>

        <h2 className="text-lg font-semibold text-white mb-1">
          Challenge Incoming!
        </h2>
        <p className="text-sm text-gray mb-2">
          <span className="text-purple-light font-medium">@{invite.from}</span> wants to debate you
        </p>

        <div className="rounded-xl p-3 mb-5 text-xs text-off-white text-left leading-relaxed bg-surface border border-border">
          <span className="text-gray text-[10px] uppercase tracking-widest block mb-1">Topic</span>
          {invite.topic}
        </div>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDecline}
            className="flex-1 py-2.5 rounded-lg text-sm font-medium text-gray border border-border hover:border-muted hover:text-white transition-colors cursor-pointer"
          >
            Decline
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onAccept}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #9d5cf6)',
              boxShadow: '0 4px 20px rgba(124, 58, 237, 0.3)',
            }}
          >
            Accept!
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
