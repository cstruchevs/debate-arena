import { useState } from 'react'
import { Modal, ModalHeader } from './ui/Modal'
import { Input } from './ui/Input'
import { Button } from './ui/Button'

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

        <Button
          type="submit"
          variant="primary-green"
          size="md"
          fullWidth
          disabled={!nickname.trim()}
          loading={sending}
        >
          {sending ? 'Sending...' : 'Send Challenge'}
        </Button>
      </form>
    </Modal>
  )
}
