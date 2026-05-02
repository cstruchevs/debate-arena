import { useDebateStore } from '../../store/debateStore'
import { SurvivalQuestion } from '../../questions/questions'

interface Props {
  question: SurvivalQuestion
  gameOver: boolean
  onRegenerate: () => void
}

export function ScenarioBanner({ question, gameOver, onRegenerate }: Props) {
  const gameStarted = useDebateStore((s) => s.gameStarted)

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
      </div>
    </div>
  )
}
