import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuthStore } from '../store/authStore'
import { Modal, ModalHeader } from './ui/Modal'
import { Input } from './ui/Input'
import { Button } from './ui/Button'

interface Props {
  onClose: () => void
}

type Tab = 'login' | 'signup'

export function AuthModal({ onClose }: Props) {
  const [tab, setTab] = useState<Tab>('login')
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const setUser = useAuthStore((s) => s.setUser)

  const handleSubmit = () => {
    setUser({ id: '1', nickname: login }, 'stub-token')
    onClose()
  }

  return (
    <Modal onClose={onClose}>
      <ModalHeader
        title={tab === 'login' ? 'Welcome back' : 'Create account'}
        subtitle={tab === 'login' ? 'Enter the arena' : 'Join the survival debate'}
        onClose={onClose}
      />

      <div className="flex gap-1 mb-6 p-1 bg-surface rounded-lg">
        {(['login', 'signup'] as Tab[]).map((t) => (
          <Button
            key={t}
            variant="tab"
            size="sm"
            fullWidth
            active={tab === t}
            onClick={() => setTab(t)}
          >
            {t === 'login' ? 'Log in' : 'Sign up'}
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
              value={login}
              onChange={setLogin}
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

        <Button
          type="submit"
          variant="primary-purple"
          size="md"
          fullWidth
          className="mt-1"
          disabled={!login.trim() || !password.trim()}
        >
          {tab === 'login' ? 'Enter Arena' : 'Join Arena'}
        </Button>
      </form>
    </Modal>
  )
}
