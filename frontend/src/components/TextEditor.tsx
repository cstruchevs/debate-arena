import { motion } from 'framer-motion'
import { useDebateStore } from '../store/debateStore'

interface Props {
  nickname: string
  isOwn: boolean
  gameStarted: boolean
  roundSubmitted: boolean
}

export function TextEditor({ nickname, isOwn, gameStarted, roundSubmitted }: Props) {
  const myDraft = useDebateStore((s) => s.myDraft)
  const setMyDraft = useDebateStore((s) => s.setMyDraft)

  const accentColor = isOwn ? '#7c3aed' : '#22c55e'
  const glowColor = isOwn ? 'rgba(124, 58, 237, 0.15)' : 'rgba(34, 197, 94, 0.15)'

  const isEditable = isOwn && gameStarted && !roundSubmitted

  return (
    <div className="flex flex-col h-full gap-3">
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
        {!isOwn && roundSubmitted && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] text-green border border-green/20 rounded px-1.5 py-0.5"
          >
            submitted
          </motion.span>
        )}
      </div>

      <div
        className="flex-1 relative rounded-xl border transition-colors overflow-hidden"
        style={{
          background: '#111111',
          borderColor: isEditable ? accentColor + '55' : 'var(--color-border)',
        }}
      >
        {isOwn ? (
          <>
            <textarea
              value={myDraft}
              onChange={(e) => setMyDraft(e.target.value)}
              placeholder={
                !gameStarted
                  ? 'Game not started yet…'
                  : roundSubmitted
                    ? 'Waiting for next round…'
                    : 'Type your survival strategy…'
              }
              maxLength={500}
              disabled={!isEditable}
              className="w-full h-full resize-none bg-transparent text-sm text-off-white p-4 outline-none placeholder:text-muted leading-relaxed disabled:cursor-not-allowed"
              style={{ fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}
            />
            {isEditable && (
              <span className="absolute bottom-2 right-3 text-[10px] text-muted tabular-nums">
                {myDraft.length} / 500
              </span>
            )}
          </>
        ) : (
          <div className="w-full h-full p-4 flex items-start">
            {roundSubmitted ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-gray leading-relaxed italic"
              >
                Opponent has submitted their argument…
              </motion.p>
            ) : gameStarted ? (
              <div className="flex items-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: accentColor }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
                <span className="text-xs text-gray ml-1">Opponent is thinking…</span>
              </div>
            ) : (
              <p className="text-sm text-muted leading-relaxed italic">
                Waiting for game to start…
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
