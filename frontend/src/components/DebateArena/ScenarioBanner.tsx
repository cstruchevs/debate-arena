import { motion, AnimatePresence } from 'framer-motion'
import { useDebateStore } from '../../store/debateStore'
import type { SurvivalQuestion } from '../../questions/questions'

interface Props {
  question: SurvivalQuestion
  gameOver: boolean
  onRegenerate: () => void
}

export function ScenarioBanner({ question, gameOver, onRegenerate }: Props) {
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const roundConditions = useDebateStore((s) => s.roundConditions)

  return (
    <div
      className="px-6 py-3 border-b border-border shrink-0"
      style={{ background: 'linear-gradient(90deg, rgba(124,58,237,0.07) 0%, rgba(34,197,94,0.07) 100%)' }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-0.5">
          <p className="text-[10px] uppercase tracking-widest text-gray">
            Survival Scenario #{question.id}
          </p>
          {!gameStarted && !gameOver && (
            <button
              onClick={onRegenerate}
              className="text-[11px] text-off-white hover:text-white transition-colors flex items-center gap-0.5 opacity-70 hover:opacity-100"
            >
              <span className="text-sm leading-none">↻</span>
            </button>
          )}
        </div>
        <p className="text-sm text-off-white leading-relaxed">
          {question.prompt}
        </p>
        <AnimatePresence>
          {roundConditions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-2 flex flex-wrap justify-center gap-1.5"
            >
              {roundConditions.map((condition, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="text-[10px] px-2 py-0.5 rounded-full border"
                  style={{
                    borderColor: 'rgba(239, 68, 68, 0.3)',
                    background: 'rgba(239, 68, 68, 0.06)',
                    color: '#f87171',
                  }}
                >
                  + {condition}
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
