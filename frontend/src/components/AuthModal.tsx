import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '../store/authStore'

interface Props {
  onClose: () => void
}

type Tab = 'login' | 'signup'

export function AuthModal({ onClose }: Props) {
  const [tab, setTab] = useState<Tab>('login')
  const [email, setEmail] = useState('')
  const [nickname, setNickname] = useState('')
  const [password, setPassword] = useState('')
  const setUser = useAuthStore((s) => s.setUser)

  const handleSubmit = () => {
    setUser({ id: '1', nickname: nickname || 'Player1', email }, 'stub-token')
    onClose()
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
              {tab === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-xs text-gray mt-0.5">
              {tab === 'login' ? 'Enter the arena' : 'Join the survival debate'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted"
          >
            ✕
          </button>
        </div>

        <div className="flex gap-1 mb-6 p-1 bg-surface rounded-lg">
          {(['login', 'signup'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-1.5 text-xs font-medium rounded-md transition-all capitalize cursor-pointer"
              style={{
                backgroundColor: tab === t ? '#7c3aed' : 'transparent',
                color: tab === t ? '#fff' : '#888888',
              }}
            >
              {t === 'login' ? 'Log in' : 'Sign up'}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleSubmit() }} className="space-y-3">
          <AnimatePresence>
            {tab === 'signup' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <input
                  type="text"
                  placeholder="Nickname"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-muted outline-none focus:border-purple transition-colors"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-muted outline-none focus:border-purple transition-colors"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-muted outline-none focus:border-purple transition-colors"
          />

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            className="w-full py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer mt-1"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #9d5cf6)',
              boxShadow: '0 4px 20px rgba(124, 58, 237, 0.3)',
            }}
          >
            {tab === 'login' ? 'Enter Arena' : 'Join Arena'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
