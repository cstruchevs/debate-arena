import { motion, AnimatePresence } from 'framer-motion'
import { useDebateStore, TOTAL_ROUNDS } from '../../store/debateStore'

export function RoundStatusBar() {
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const currentRound = useDebateStore((s) => s.currentRound)
  const myRoundSubmitted = useDebateStore((s) => s.myRoundSubmitted)
  const opponentRoundSubmitted = useDebateStore((s) => s.opponentRoundSubmitted)
  const waitingForVerdict = useDebateStore((s) => s.waitingForVerdict)
  const countdown = useDebateStore((s) => s.countdown)

  const showBar = gameStarted || waitingForVerdict || countdown !== null

  return (
    <AnimatePresence>
      {showBar && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center justify-center gap-6 px-6 py-2 border-b border-border shrink-0 bg-surface"
        >
          {waitingForVerdict ? (
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="text-[11px] text-purple"
            >
              AI is analyzing both arguments…
            </motion.span>
          ) : countdown !== null ? (
            <span className="text-[11px] text-gray">
              Round {currentRound} complete — next round in{' '}
              <span className="text-green font-semibold">{countdown}s</span>
            </span>
          ) : (
            <>
              <span className={`text-[11px] flex items-center gap-1 ${myRoundSubmitted ? 'text-green' : 'text-gray'}`}>
                {myRoundSubmitted && <span>✓</span>}
                {myRoundSubmitted ? 'You submitted' : 'Waiting for your move…'}
              </span>

              <div className="w-px h-3 bg-border" />

              <span className={`text-[11px] flex items-center gap-1 ${opponentRoundSubmitted ? 'text-purple' : 'text-gray'}`}>
                {opponentRoundSubmitted && <span>✓</span>}
                {opponentRoundSubmitted ? 'Opponent submitted' : 'Opponent thinking…'}
              </span>

              <div className="w-px h-3 bg-border" />

              <div className="flex gap-1">
                {Array.from({ length: TOTAL_ROUNDS }).map((_, i) => (
                  <div
                    key={i}
                    className="w-4 h-1 rounded-full"
                    style={{
                      background:
                        i < currentRound - 1
                          ? '#7c3aed'
                          : i === currentRound - 1
                            ? 'rgba(124,58,237,0.5)'
                            : 'rgba(255,255,255,0.08)',
                    }}
                  />
                ))}
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
