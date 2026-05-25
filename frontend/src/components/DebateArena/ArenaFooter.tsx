import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../ui/Button'
import { useDebateStore } from '../../store/debateStore'
import { useRoomStore } from '../../store/roomStore'

interface Props {
  gameOver: boolean
  isGameActive: boolean
  myScore: number
  opponentScore: number
  myNick: string
  opponentNick: string
  myRequestedEnd: boolean
  opponentRequestedEnd: boolean
  onStartGame: () => void
  onNewGame: () => void
  onRequestEndGame: () => void
}

export function ArenaFooter({
  gameOver,
  isGameActive,
  myScore,
  opponentScore,
  myNick,
  opponentNick,
  myRequestedEnd,
  opponentRequestedEnd,
  onStartGame,
  onNewGame,
  onRequestEndGame,
}: Props) {
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const waitingForVerdict = useDebateStore((s) => s.waitingForVerdict)
  const countdown = useDebateStore((s) => s.countdown)
  const isKnockout = useDebateStore((s) => s.isKnockout)
  const room = useRoomStore((s) => s.room)

  const hasOpponent = Boolean(room?.player2)

  const winner =
    gameOver
      ? myScore > opponentScore
        ? myNick
        : opponentScore > myScore
          ? opponentNick
          : null
      : null

  return (
    <>
      <AnimatePresence>
        {/* AI judging indicator */}
        {waitingForVerdict && (
          <motion.div
            key="judging"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center justify-center gap-3 px-6 py-3 border-t border-border shrink-0"
            style={{ background: 'rgba(124, 58, 237, 0.08)' }}
          >
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-purple"
            />
            <span className="text-xs text-purple">AI judge is analyzing your arguments…</span>
          </motion.div>
        )}

        {/* Next round countdown */}
        {countdown !== null && countdown > 0 && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center justify-center gap-3 px-6 py-3 border-t border-border shrink-0"
            style={{ background: 'rgba(34, 197, 94, 0.06)' }}
          >
            <span className="text-xs text-gray">Next round starts in</span>
            <motion.span
              key={countdown}
              initial={{ scale: 1.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-sm font-bold text-green tabular-nums"
            >
              {countdown}
            </motion.span>
          </motion.div>
        )}

        {/* End Game button — visible during active game */}
        {isGameActive && !waitingForVerdict && countdown === null && (
          <motion.div
            key="end-game"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center justify-between px-6 py-2 border-t border-border shrink-0"
          >
            <div className="flex items-center gap-2 text-xs">
              {opponentRequestedEnd && !myRequestedEnd && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[11px]"
                  style={{ color: '#f87171' }}
                >
                  {opponentNick} wants to end the debate
                </motion.span>
              )}
              {myRequestedEnd && !opponentRequestedEnd && (
                <span className="text-[11px] text-gray">Waiting for {opponentNick} to agree…</span>
              )}
              {myRequestedEnd && opponentRequestedEnd && (
                <span className="text-[11px] text-purple">Both agreed — ending…</span>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onRequestEndGame}
              disabled={myRequestedEnd}
              style={{
                borderColor: '#f87171',
                color: '#f87171',
              }}
            >
              {myRequestedEnd ? 'End requested ✓' : 'End Game'}
            </Button>
          </motion.div>
        )}

        {/* Lobby — start button */}
        {!gameStarted && !gameOver && hasOpponent && !isGameActive && (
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

        {/* Waiting for opponent to join */}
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

        {/* Game over */}
        {gameOver && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between px-6 py-4 border-t border-border shrink-0"
            style={{ background: isKnockout ? 'rgba(239, 68, 68, 0.08)' : 'rgba(124, 58, 237, 0.08)' }}
          >
            <div className="flex flex-col gap-0.5">
              <span
                className="text-[10px] uppercase tracking-widest"
                style={{ color: isKnockout ? '#ef4444' : '#7c3aed' }}
              >
                {isKnockout ? '💀 Knockout' : 'Debate Over'}
              </span>
              {winner ? (
                <p className="text-sm text-white font-semibold">
                  {isKnockout
                    ? winner === myNick
                      ? '💀 KO! You win!'
                      : `💀 KO! ${winner} wins!`
                    : winner === myNick
                      ? '🏆 You win!'
                      : `${winner} wins!`}
                </p>
              ) : (
                <p className="text-sm text-gray">{isKnockout ? '💀 Double KO — Draw!' : "It's a draw!"}</p>
              )}
              <p className="text-xs text-gray">
                {myNick} {myScore} HP · {opponentNick} {opponentScore} HP
              </p>
            </div>
            <Button variant="primary-purple" size="sm" onClick={onNewGame}>
              ↻ New Game
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
