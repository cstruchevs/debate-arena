import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../ui/Button'
import { useDebateStore } from '../../store/debateStore'
import { useRoomStore } from '../../store/roomStore'

interface Props {
  gameOver: boolean
  onStartGame: () => void
}

export function ArenaFooter({ gameOver, onStartGame }: Props) {
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const aiVerdict = useDebateStore((s) => s.aiVerdict)
  const room = useRoomStore((s) => s.room)

  const hasOpponent = Boolean(room?.player2)

  return (
    <>
      <AnimatePresence>
        {!gameStarted && !gameOver && hasOpponent && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center justify-center gap-4 px-6 py-3 border-t border-border shrink-0"
            style={{ background: 'rgba(124, 58, 237, 0.06)' }}
          >
            <span className="text-xs text-gray">Both players connected — ready to debate?</span>
            <Button variant="primary-purple" size="sm" onClick={onStartGame}>
              ▶ Start Debate
            </Button>
          </motion.div>
        )}

        {!gameStarted && !gameOver && !hasOpponent && (
          <motion.div
            key="waiting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center gap-2 px-6 py-3 border-t border-border shrink-0"
          >
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-green"
            />
            <span className="text-xs text-gray">Waiting for opponent to join…</span>
          </motion.div>
        )}

        {gameOver && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 px-6 py-3 border-t border-border shrink-0"
            style={{ background: 'rgba(124, 58, 237, 0.08)' }}
          >
            <span className="text-[10px] uppercase tracking-widest text-purple">All rounds complete</span>
          </motion.div>
        )}
      </AnimatePresence>

      {aiVerdict && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-border px-6 py-3 text-center shrink-0"
          style={{ background: 'rgba(124, 58, 237, 0.08)' }}
        >
          <span className="text-[10px] uppercase tracking-widest text-purple block mb-1">AI Verdict</span>
          <p className="text-sm text-off-white">{aiVerdict}</p>
        </motion.div>
      )}
    </>
  )
}
