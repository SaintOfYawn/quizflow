import { useState } from "react"
import { starterQuestions } from "../data/mockData"
import LiveQuiz from "../sections/LiveQuiz"

export default function LivePage() {
  const [roomCode, setRoomCode] = useState<string>("TOP777")
  const [playerName, setPlayerName] = useState<string>("Player")
  const [joined, setJoined] = useState<boolean>(false)

  return (
    <LiveQuiz
      questionBank={starterQuestions}
      roomCode={roomCode}
      setRoomCode={setRoomCode}
      playerName={playerName}
      setPlayerName={setPlayerName}
      joined={joined}
      setJoined={setJoined}
    />
  )
}