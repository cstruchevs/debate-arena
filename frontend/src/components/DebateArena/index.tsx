import { useEffect } from 'react'
import { useDebateStore, TOTAL_ROUNDS } from '../../store/debateStore'
import { useRoomStore } from '../../store/roomStore'
import { useAuthStore } from '../../store/authStore'
import { SURVIVAL_QUESTIONS } from '../../questions/questions'
import { socket } from '../../socket/socket'
import { ArenaHeader } from './ArenaHeader'
import { ScenarioBanner } from './ScenarioBanner'
import { RoundStatusBar } from './RoundStatusBar'
import { EditorPanel } from './EditorPanel'
import { ArenaFooter } from './ArenaFooter'

export function DebateArena() {
  const user = useAuthStore((s) => s.user)
  const room = useRoomStore((s) => s.room)

  const scores = useDebateStore((s) => s.scores)
  const myDraft = useDebateStore((s) => s.myDraft)
  const setMyDraft = useDebateStore((s) => s.setMyDraft)
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const currentRound = useDebateStore((s) => s.currentRound)
  const myRoundSubmitted = useDebateStore((s) => s.myRoundSubmitted)
  const overriddenTopicId = useDebateStore((s) => s.overriddenTopicId)
  const addMessage = useDebateStore((s) => s.addMessage)
  const startGame = useDebateStore((s) => s.startGame)
  const submitMyRound = useDebateStore((s) => s.submitMyRound)
  const receiveOpponentMessage = useDebateStore((s) => s.receiveOpponentMessage)
  const setOverriddenTopic = useDebateStore((s) => s.setOverriddenTopic)

  const isPlayer1 = user?.id === room?.player1?.id
  const myNick = user?.nickname ?? 'You'
  const opponentNick = isPlayer1
    ? (room?.player2?.nickname ?? 'Waiting…')
    : (room?.player1?.nickname ?? 'Waiting…')
  const myScore = isPlayer1 ? scores.player1 : scores.player2
  const opponentScore = isPlayer1 ? scores.player2 : scores.player1

  const topicId = overriddenTopicId ?? room?.topicId ?? 1
  const question = SURVIVAL_QUESTIONS.find((q) => q.id === topicId) ?? SURVIVAL_QUESTIONS[0]

  const gameOver = !gameStarted && currentRound >= TOTAL_ROUNDS

  useEffect(() => {
    const handleNewMessage = (msg: Parameters<typeof addMessage>[0]) => {
      addMessage(msg)
      if (msg.userId !== user?.id) {
        receiveOpponentMessage()
      }
    }

    socket.on('new-message', handleNewMessage)
    socket.on('game-started', startGame)
    socket.on('topic-changed', (data: { topicId: number }) => setOverriddenTopic(data.topicId))

    return () => {
      socket.off('new-message', handleNewMessage)
      socket.off('game-started', startGame)
      socket.off('topic-changed')
    }
  }, [user?.id])

  const handleStartGame = () => {
    if (!room) return
    socket.emit('start-game', { roomId: room.id })
  }

  const handleRegenerate = () => {
    const others = SURVIVAL_QUESTIONS.filter((q) => q.id !== topicId)
    const next = others[Math.floor(Math.random() * others.length)]
    setOverriddenTopic(next.id)
    if (room) socket.emit('change-topic', { roomId: room.id, topicId: next.id })
  }

  const handleSubmit = () => {
    if (!myDraft.trim() || !room || !gameStarted || myRoundSubmitted) return
    socket.emit('send-message', { roomId: room.id, content: myDraft.trim() })
    setMyDraft('')
    submitMyRound()
  }

  return (
    <div className="flex flex-col h-full">
      <ArenaHeader
        myNick={myNick}
        myScore={myScore}
        opponentNick={opponentNick}
        opponentScore={opponentScore}
        gameOver={gameOver}
      />
      <ScenarioBanner
        question={question}
        gameOver={gameOver}
        onRegenerate={handleRegenerate}
      />
      <RoundStatusBar />
      <EditorPanel
        myNick={myNick}
        opponentNick={opponentNick}
        onSubmit={handleSubmit}
      />
      <ArenaFooter
        gameOver={gameOver}
        onStartGame={handleStartGame}
      />
    </div>
  )
}
