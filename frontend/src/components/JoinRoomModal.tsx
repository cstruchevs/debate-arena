import { useState } from 'react'
import { useRoomStore } from '../store/roomStore'
import { Modal } from './ui/Modal'
import { Button } from './ui/Button'
import { socket } from '../socket/socket'
import { SURVIVAL_QUESTIONS } from '../questions/questions'

interface Props {
  onDecline: () => void
}

export function JoinRoomModal({ onDecline }: Props) {
  const invite = useRoomStore((s) => s.pendingInvite)
  const [joining, setJoining] = useState(false)

  if (!invite) return null

  const question = SURVIVAL_QUESTIONS.find((q) => q.id === invite.topicId) ?? SURVIVAL_QUESTIONS[0]

  const handleAccept = () => {
    setJoining(true)
    socket.emit('join-room', { roomId: invite.roomId })
  }

  return (
    <Modal onClose={onDecline}>
      <div className="text-center">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-xl mx-auto mb-4"
          style={{ background: 'rgba(124, 58, 237, 0.15)', border: '1px solid rgba(124, 58, 237, 0.3)' }}
        >
          ⚔️
        </div>

        <h2 className="text-lg font-semibold text-white mb-1">
          Challenge Incoming!
        </h2>
        <p className="text-sm text-gray mb-4">
          <span className="text-purple-light font-medium">@{invite.from}</span> wants to debate you
        </p>

        <div className="rounded-xl p-3 mb-5 text-xs text-off-white text-left leading-relaxed bg-surface border border-border">
          <span className="text-gray text-[10px] uppercase tracking-widest block mb-1">Topic</span>
          {question.prompt}
        </div>

        <div className="flex gap-2">
          <Button variant="ghost" size="md" fullWidth onClick={onDecline}>
            Decline
          </Button>
          <Button variant="primary-purple" size="md" fullWidth loading={joining} onClick={handleAccept}>
            Accept!
          </Button>
        </div>
      </div>
    </Modal>
  )
}
