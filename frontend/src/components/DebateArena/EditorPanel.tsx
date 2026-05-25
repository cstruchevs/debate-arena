import { TextEditor } from '../TextEditor'
import { MessageHistory } from '../MessageHistory'
import { Button } from '../ui/Button'
import { useDebateStore } from '../../store/debateStore'

interface Props {
  myNick: string
  opponentNick: string
  onSubmit: () => void
}

export function EditorPanel({ myNick, opponentNick, onSubmit }: Props) {
  const myDraft = useDebateStore((s) => s.myDraft)
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const myRoundSubmitted = useDebateStore((s) => s.myRoundSubmitted)
  const opponentRoundSubmitted = useDebateStore((s) => s.opponentRoundSubmitted)
  const waitingForVerdict = useDebateStore((s) => s.waitingForVerdict)
  const countdown = useDebateStore((s) => s.countdown)

  const canSubmit =
    myDraft.trim().length > 0 &&
    gameStarted &&
    !myRoundSubmitted &&
    !waitingForVerdict &&
    countdown === null

  return (
    <div className="flex flex-1 min-h-0 divide-x divide-border">
      {/* Left — current user */}
      <div className="flex-1 flex flex-col p-4 min-w-0 gap-3">
        <TextEditor
          nickname={myNick}
          isOwn={true}
          gameStarted={gameStarted}
          roundSubmitted={myRoundSubmitted}
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={onSubmit}
          disabled={!canSubmit}
          style={{
            borderColor: '#7c3aed',
            color: canSubmit ? '#fff' : '#7c3aed',
          }}
        >
          {myRoundSubmitted ? 'Submitted ✓' : 'Submit'}
        </Button>
      </div>

      {/* Center — AI judge verdicts */}
      <div className="w-72 flex flex-col min-h-0 shrink-0">
        <MessageHistory />
      </div>

      {/* Right — opponent */}
      <div className="flex-1 flex flex-col p-4 min-w-0 gap-3">
        <TextEditor
          nickname={opponentNick}
          isOwn={false}
          gameStarted={gameStarted}
          roundSubmitted={opponentRoundSubmitted}
        />
      </div>
    </div>
  )
}
