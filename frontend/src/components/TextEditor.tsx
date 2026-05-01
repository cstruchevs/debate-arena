import { motion } from 'framer-motion'
import { useDebateStore } from '../store/debateStore'

interface Props {
  side: 'left' | 'right'
  nickname: string
  isOwn: boolean
  opponentTyping?: boolean
}

export function TextEditor({ side, nickname, isOwn, opponentTyping }: Props) {
  const myDraft = useDebateStore((s) => s.myDraft)
  const setMyDraft = useDebateStore((s) => s.setMyDraft)
  const isLeft = side === 'left'
  const accentColor = isLeft ? '#7c3aed' : '#22c55e'
  const glowColor = isLeft ? 'rgba(124, 58, 237, 0.15)' : 'rgba(34, 197, 94, 0.15)'

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${glowColor}` }}
          />
          <span className="text-xs font-medium text-gray uppercase tracking-widest">
            {nickname}
          </span>
          {isOwn && (
            <span className="text-[10px] text-muted border border-border rounded px-1.5 py-0.5">
              you
            </span>
          )}
        </div>

        {isOwn ? (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={!myDraft.trim()}
            className="text-xs px-3 py-1.5 rounded-md font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            style={{
              backgroundColor: myDraft.trim() ? accentColor : 'transparent',
              border: `1px solid ${accentColor}`,
              color: myDraft.trim() ? '#fff' : accentColor,
            }}
          >
            Submit
          </motion.button>
        ) : opponentTyping ? (
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1 h-1 rounded-full"
                style={{ backgroundColor: accentColor }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div
        className="flex-1 relative rounded-xl border border-border transition-colors overflow-hidden"
        style={{ background: '#111111' }}
      >
        {isOwn ? (
          <textarea
            value={myDraft}
            onChange={(e) => setMyDraft(e.target.value)}
            placeholder="Type your survival strategy..."
            maxLength={500}
            className="w-full h-full resize-none bg-transparent text-sm text-off-white p-4 outline-none placeholder:text-muted leading-relaxed"
            style={{ fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}
          />
        ) : (
          <div className="w-full h-full p-4 text-sm text-gray leading-relaxed italic">
            {opponentTyping ? 'Opponent is crafting their strategy...' : 'Waiting for opponent...'}
          </div>
        )}
      </div>

      {isOwn && (
        <div className="flex justify-between text-[10px] text-muted">
          <span>Press Submit to send your argument</span>
          <span>{myDraft.length} / 500</span>
        </div>
      )}
    </div>
  )
}
