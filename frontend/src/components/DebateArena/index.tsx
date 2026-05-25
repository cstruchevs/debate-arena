import { useEffect, useState } from 'react'
import { useDebateStore, TOTAL_ROUNDS } from '../../store/debateStore'
import type { RoundVerdictPayload } from '../../store/debateStore'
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
  const gameStarted = useDebateStore((s) => s.gameStarted)
  const currentRound = useDebateStore((s) => s.currentRound)
  const myRoundSubmitted = useDebateStore((s) => s.myRoundSubmitted)
  const waitingForVerdict = useDebateStore((s) => s.waitingForVerdict)
  const countdown = useDebateStore((s) => s.countdown)
  const overriddenTopicId = useDebateStore((s) => s.overriddenTopicId)

  const startGame = useDebateStore((s) => s.startGame)
  const submitMyRound = useDebateStore((s) => s.submitMyRound)
  const setOpponentSubmitted = useDebateStore((s) => s.setOpponentSubmitted)
  const applyVerdict = useDebateStore((s) => s.applyVerdict)
  const setCountdown = useDebateStore((s) => s.setCountdown)
  const advanceRound = useDebateStore((s) => s.advanceRound)
  const forceEndGame = useDebateStore((s) => s.forceEndGame)
  const startNewGame = useDebateStore((s) => s.startNewGame)
  const setOverriddenTopic = useDebateStore((s) => s.setOverriddenTopic)

  const [myRequestedEnd, setMyRequestedEnd] = useState(false)
  const [opponentRequestedEnd, setOpponentRequestedEnd] = useState(false)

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

  // Countdown timer — triggers round advance at 0
  useEffect(() => {
    if (countdown === null) return
    if (countdown <= 0) {
      advanceRound()
      return
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  useEffect(() => {
    socket.on('game-started', startGame)
    socket.on('opponent-submitted', setOpponentSubmitted)
    socket.on('round-verdict', (data: RoundVerdictPayload) => {
      applyVerdict(data, user?.id === data.player1Id)
    })
    socket.on('topic-changed', (data: { topicId: number }) => setOverriddenTopic(data.topicId))
    socket.on('game-restarted', (data: { topicId: number }) => {
      startNewGame(data.topicId)
      setMyRequestedEnd(false)
      setOpponentRequestedEnd(false)
    })
    socket.on('opponent-wants-end-game', () => setOpponentRequestedEnd(true))
    socket.on('game-ended', () => {
      forceEndGame()
      setMyRequestedEnd(false)
      setOpponentRequestedEnd(false)
    })

    return () => {
      socket.off('game-started', startGame)
      socket.off('opponent-submitted', setOpponentSubmitted)
      socket.off('round-verdict')
      socket.off('topic-changed')
      socket.off('game-restarted')
      socket.off('opponent-wants-end-game')
      socket.off('game-ended')
    }
  }, [user?.id])

  const handleStartGame = () => {
    if (!room) return
    socket.emit('start-game', { roomId: room.id, scenarioPrompt: question.prompt })
  }

  const handleRegenerate = () => {
    const others = SURVIVAL_QUESTIONS.filter((q) => q.id !== topicId)
    const next = others[Math.floor(Math.random() * others.length)]
    setOverriddenTopic(next.id)
    if (room) socket.emit('change-topic', { roomId: room.id, topicId: next.id, scenarioPrompt: next.prompt })
  }

  const handleNewGame = () => {
    if (!room) return
    const others = SURVIVAL_QUESTIONS.filter((q) => q.id !== topicId)
    const next = others[Math.floor(Math.random() * others.length)]
    socket.emit('restart-game', { roomId: room.id, topicId: next.id, scenarioPrompt: next.prompt })
  }

  const handleRequestEndGame = () => {
    if (!room || myRequestedEnd) return
    setMyRequestedEnd(true)
    socket.emit('request-end-game', { roomId: room.id })
  }

  const handleSubmit = () => {
    if (!myDraft.trim() || !room || !gameStarted || myRoundSubmitted || waitingForVerdict || countdown !== null) return
    const content = myDraft.trim()
    submitMyRound(content)
    socket.emit('send-message', { roomId: room.id, content })
  }

  const isGameActive = gameStarted || waitingForVerdict || countdown !== null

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
        isGameActive={isGameActive}
        myScore={myScore}
        opponentScore={opponentScore}
        myNick={myNick}
        opponentNick={opponentNick}
        myRequestedEnd={myRequestedEnd}
        opponentRequestedEnd={opponentRequestedEnd}
        onStartGame={handleStartGame}
        onNewGame={handleNewGame}
        onRequestEndGame={handleRequestEndGame}
      />
    </div>
  )
}
