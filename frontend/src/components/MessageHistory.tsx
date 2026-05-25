import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDebateStore } from '../store/debateStore'

export function MessageHistory() {
  const verdictMessages = useDebateStore((s) => s.verdictMessages)
  const waitingForVerdict = useDebateStore((s) => s.waitingForVerdict)
  const countdown = useDebateStore((s) => s.countdown)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [verdictMessages, waitingForVerdict])

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-2 border-b border-border shrink-0">
        <span className="text-[10px] uppercase tracking-widest text-gray">AI Judge</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        <AnimatePresence initial={false}>
          {verdictMessages.length === 0 && !waitingForVerdict ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center h-full pt-8"
            >
              <p className="text-gray text-xs text-center leading-relaxed">
                Submit your arguments.<br />The AI judge delivers its verdict here.
              </p>
            </motion.div>
          ) : (
            <>
              {verdictMessages.map((verdict) => (
                <motion.div
                  key={verdict.round}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl p-3 border border-border"
                  style={{ background: 'rgba(124, 58, 237, 0.06)' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-purple font-semibold">
                      Round {verdict.round} Verdict
                    </span>
                    <div className="flex items-center gap-2 text-[10px] tabular-nums">
                      <span style={{ color: '#f87171' }}>−{verdict.player1Damage} HP</span>
                      <span className="text-border">·</span>
                      <span style={{ color: '#f87171' }}>−{verdict.player2Damage} HP</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {verdict.commentary.split('\n\n').map((part, i) => (
                      <p
                        key={i}
                        className="text-xs leading-relaxed"
                        style={{ color: i < 2 ? 'var(--color-off-white)' : '#a78bfa' }}
                      >
                        {part}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}

              {waitingForVerdict && (
                <motion.div
                  key="judging"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl p-3 border border-border flex items-center gap-2"
                  style={{ background: 'rgba(124, 58, 237, 0.04)' }}
                >
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="w-1.5 h-1.5 rounded-full bg-purple shrink-0"
                  />
                  <span className="text-xs text-gray italic">Judging your arguments…</span>
                </motion.div>
              )}

              {countdown !== null && countdown > 0 && (
                <motion.div
                  key="next-round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-1"
                >
                  <span className="text-[10px] text-gray">
                    Next round in{' '}
                    <motion.span
                      key={countdown}
                      initial={{ scale: 1.3, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-green font-bold"
                    >
                      {countdown}
                    </motion.span>
                    s…
                  </span>
                </motion.div>
              )}
            </>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
