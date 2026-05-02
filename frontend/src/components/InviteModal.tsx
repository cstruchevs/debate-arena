import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Modal, ModalHeader } from './ui/Modal'
import { Input } from './ui/Input'
import { Button } from './ui/Button'
import { socket } from '../socket/socket'
import { SURVIVAL_QUESTIONS } from '../questions/questions'

interface Props {
  onClose: () => void
}

export function InviteModal({ onClose }: Props) {
  const [nickname, setNickname] = useState('')
  const [sending, setSending] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInvite = () => {
    if (!nickname.trim()) return
    setSending(true)
    setError(null)

    const topicId = SURVIVAL_QUESTIONS[Math.floor(Math.random() * SURVIVAL_QUESTIONS.length)].id

    socket.emit('invite', { targetNickname: nickname.trim(), topicId }, (response: { error?: string; roomId?: string }) => {
      setSending(false)
      if (response?.error) {
        setError(response.error)
      } else {
        setWaiting(true)
      }
    })
  }

  if (waiting) {
    return (
      <Modal onClose={onClose}>
        <div className="text-center py-2">
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-lg mx-auto mb-4"
            style={{ background: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(34, 197, 94, 0.3)' }}
          >
            ⚔️
          </motion.div>
          <h2 className="text-base font-semibold text-white mb-1">Challenge sent!</h2>
          <p className="text-sm text-gray mb-5">
            Waiting for <span className="text-green font-medium">@{nickname}</span> to accept…
          </p>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal onClose={onClose}>
      <ModalHeader
        title="Challenge a player"
        subtitle="Enter their nickname to send an invite"
        onClose={onClose}
      />

      <form
        onSubmit={(e) => { e.preventDefault(); handleInvite() }}
        className="space-y-3"
      >
        <Input
          placeholder="nickname"
          value={nickname}
          onChange={setNickname}
          prefix="@"
          accent="green"
          autoFocus
        />

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-red-400 px-1"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <Button
          type="submit"
          variant="primary-green"
          size="md"
          fullWidth
          disabled={!nickname.trim()}
          loading={sending}
        >
          Send Challenge
        </Button>
      </form>
    </Modal>
  )
}
