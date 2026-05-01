import { motion } from 'framer-motion'
import { ScoreBar } from './ScoreBar'
import { TextEditor } from './TextEditor'
import { MessageHistory } from './MessageHistory'
import { useDebateStore } from '../store/debateStore'
import { useRoomStore } from '../store/roomStore'
import { useAuthStore } from '../store/authStore'
import { SURVIVAL_QUESTIONS } from '../questions/questions'

const DEMO_QUESTION = SURVIVAL_QUESTIONS[0]

export function DebateArena() {
  const scores = useDebateStore((s) => s.scores)
  const aiVerdict = useDebateStore((s) => s.aiVerdict)
  const room = useRoomStore((s) => s.room)
  const user = useAuthStore((s) => s.user)

  const player1Nick = room?.player1?.nickname ?? 'Player 1'
  const player2Nick = room?.player2?.nickname ?? 'Player 2'
  const isPlayer1 = user?.id === room?.player1?.id

  return (
    <div className="flex flex-col h-full">
      {/* Score bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border shrink-0">
        <ScoreBar nickname={player1Nick} score={scores.player1} side="left" />

        <div className="flex flex-col items-center gap-1">
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full bg-green"
            style={{ boxShadow: '0 0 8px rgba(34, 197, 94, 0.6)' }}
          />
          <span className="text-[10px] uppercase tracking-widest text-gray">Live</span>
        </div>

        <ScoreBar nickname={player2Nick} score={scores.player2} side="right" />
      </div>

      {/* Question banner */}
      <div
        className="px-6 py-3 border-b border-border shrink-0"
        style={{ background: 'linear-gradient(90deg, rgba(124,58,237,0.07) 0%, rgba(34,197,94,0.07) 100%)' }}
      >
        <p className="text-[10px] uppercase tracking-widest text-gray mb-0.5 text-center">
          Survival Scenario #{DEMO_QUESTION.id}
        </p>
        <p className="text-sm text-off-white leading-relaxed max-w-3xl mx-auto text-center">
          {room ? 'Loading scenario...' : DEMO_QUESTION.prompt}
        </p>
      </div>

      {/* Main area */}
      <div className="flex flex-1 min-h-0 divide-x divide-border">
        <div className="flex-1 p-4 min-w-0">
          <TextEditor side="left" nickname={player1Nick} isOwn={isPlayer1} />
        </div>

        <div className="w-72 flex flex-col min-h-0 shrink-0">
          <MessageHistory />
        </div>

        <div className="flex-1 p-4 min-w-0">
          <TextEditor side="right" nickname={player2Nick} isOwn={!isPlayer1} />
        </div>
      </div>

      {/* AI verdict */}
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
    </div>
  )
}
