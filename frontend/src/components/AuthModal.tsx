import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Modal, ModalHeader } from './ui/Modal'
import { Input } from './ui/Input'
import { Button } from './ui/Button'
import { useLogin, useRegister } from '../api/useAuth'

interface Props {
  onClose: () => void
}

type Tab = 'login' | 'signup'

export function AuthModal({ onClose }: Props) {
  const [tab, setTab] = useState<Tab>('login')
  const [nickname, setNickname] = useState('')
  const [password, setPassword] = useState('')

  const login = useLogin()
  const register = useRegister()

  const mutation = tab === 'login' ? login : register
  const isPending = mutation.isPending
  const errorMessage = mutation.error
    ? extractMessage(mutation.error)
    : null

  const handleSubmit = () => {
    mutation.mutate(
      { nickname: nickname.trim(), password },
      { onSuccess: onClose },
    )
  }

  return (
    <Modal onClose={onClose}>
      <ModalHeader
        title={tab === 'login' ? 'Welcome back' : 'Create account'}
        subtitle={tab === 'login' ? 'Enter the arena' : 'Join the survival debate'}
        onClose={onClose}
      />

      <div className="flex gap-1 mb-6 p-1 bg-surface rounded-lg">
        {(['login', 'signup'] as Tab[]).map((tabOption) => (
          <Button
            key={tabOption}
            variant="tab"
            size="sm"
            fullWidth
            active={tab === tabOption}
            onClick={() => {
              setTab(tabOption)
              mutation.reset()
            }}
          >
            {tabOption === 'login' ? 'Log in' : 'Sign up'}
          </Button>
        ))}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); handleSubmit() }}
        className="space-y-3"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Input
              placeholder={tab === 'signup' ? 'Choose a nickname' : 'Your nickname'}
              value={nickname}
              onChange={setNickname}
              autoFocus
            />
          </motion.div>
        </AnimatePresence>

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={setPassword}
        />

        <AnimatePresence>
          {errorMessage && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-red-400 px-1"
            >
              {errorMessage}
            </motion.p>
          )}
        </AnimatePresence>

        <Button
          type="submit"
          variant="primary-purple"
          size="md"
          fullWidth
          className="mt-1"
          disabled={!nickname.trim() || !password.trim()}
          loading={isPending}
        >
          {tab === 'login' ? 'Enter Arena' : 'Join Arena'}
        </Button>
      </form>
    </Modal>
  )
}

function extractMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const response = (error as { response?: { data?: { message?: unknown } } }).response
    const message = response?.data?.message
    if (Array.isArray(message)) return message[0] as string
    if (typeof message === 'string') return message
  }
  return 'Something went wrong'
}
