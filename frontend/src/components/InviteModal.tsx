import { useState } from 'react'
import { motion } from 'framer-motion'

interface Props {
  onClose: () => void
  onInvite: (nickname: string) => void
}

export function InviteModal({ onClose, onInvite }: Props) {
  const [nickname, setNickname] = useState('')
  const [sending, setSending] = useState(false)

  const handleInvite = () => {
    if (!nickname.trim()) return
    setSending(true)
    setTimeout(() => {
      onInvite(nickname.trim())
      onClose()
    }, 600)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-sm bg-dark border border-border rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-white tracking-tight">
              Challenge a player
            </h2>
            <p className="text-xs text-gray mt-0.5">
              Enter their nickname to send an invite
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted"
          >
            ✕
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleInvite() }} className="space-y-3">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm">@</span>
            <input
              type="text"
              placeholder="nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              autoFocus
              className="w-full bg-surface border border-border rounded-lg pl-7 pr-3 py-2.5 text-sm text-white placeholder:text-muted outline-none focus:border-green transition-colors"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={!nickname.trim() || sending}
            className="w-full py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #16a34a, #22c55e)',
              boxShadow: '0 4px 20px rgba(34, 197, 94, 0.25)',
            }}
          >
            {sending ? 'Sending invite...' : 'Send Challenge'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
