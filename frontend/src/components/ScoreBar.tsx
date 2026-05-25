import { motion } from 'framer-motion'

interface Props {
  nickname: string
  score: number
  side: 'left' | 'right'
}

export function ScoreBar({ nickname, score, side }: Props) {
  const isLeft = side === 'left'
  const isDead = score === 0
  const color = isDead ? '#ef4444' : isLeft ? '#7c3aed' : '#22c55e'
  const glowColor = isDead ? 'rgba(239, 68, 68, 0.4)' : isLeft ? 'rgba(124, 58, 237, 0.4)' : 'rgba(34, 197, 94, 0.4)'

  return (
    <div className={`flex flex-col gap-1 ${isLeft ? 'items-start' : 'items-end'}`}>
      <div className={`flex items-center gap-2 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 8px ${glowColor}` }}
        />
        <span className="text-xs font-medium text-gray uppercase tracking-widest">
          {nickname}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <motion.span
          key={score}
          initial={{ scale: 1.4, color }}
          animate={{ scale: 1, color: '#f5f5f5' }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold tabular-nums"
        >
          {score}
        </motion.span>
        <span className="text-xs text-gray">HP</span>
      </div>

      <div className="w-32 h-1 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 6px ${glowColor}` }}
          animate={{ width: `${Math.max(0, score)}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
