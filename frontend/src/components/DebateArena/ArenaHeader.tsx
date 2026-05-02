import { motion } from 'framer-motion'
import { ScoreBar } from '../ScoreBar'
import { useDebateStore, TOTAL_ROUNDS } from '../../store/debateStore'

interface Props {
  myNick: string
  myScore: number
  opponentNick: string
  opponentScore: number
  gameOver: boolean
}

export function ArenaHeader({ myNick, myScore, opponentNick, opponentScore, gameOver }: Props) {
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const currentRound = useDebateStore((s) => s.currentRound)

  return (
    <div className="flex items-center justify-between px-6 py-3 border-b border-border shrink-0">
      <ScoreBar nickname={myNick} score={myScore} side="left" />

      <div className="flex flex-col items-center gap-1">
        {gameStarted ? (
          <>
            <span className="text-xs font-bold text-white tabular-nums">
              {currentRound} <span className="text-gray font-normal">/ {TOTAL_ROUNDS}</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray">Round</span>
          </>
        ) : (
          <>
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green"
              style={{ boxShadow: '0 0 8px rgba(34, 197, 94, 0.6)' }}
            />
            <span className="text-[10px] uppercase tracking-widest text-gray">
              {gameOver ? 'Finished' : 'Lobby'}
            </span>
          </>
        )}
      </div>

      <ScoreBar nickname={opponentNick} score={opponentScore} side="right" />
    </div>
  )
}
