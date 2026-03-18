import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import SectionTitle from "../components/SectionTitle"
import type { Question } from "../types/quiz"

interface LiveQuizProps {
  questionBank: Question[]
  roomCode: string
  setRoomCode: (value: string) => void
  playerName: string
  setPlayerName: (value: string) => void
  joined: boolean
  setJoined: (value: boolean) => void
}

export default function LiveQuiz({
  questionBank,
  roomCode,
  setRoomCode,
  playerName,
  setPlayerName,
  joined,
  setJoined,
}: LiveQuizProps) {
  if (questionBank.length === 0) {
    return <div className="app-shell">Нет вопросов для отображения</div>
  }

  const [index, setIndex] = useState<number>(0)
  const [timeLeft, setTimeLeft] = useState<number>(questionBank[0].time)
  const [selected, setSelected] = useState<number[]>([])

  const question = questionBank[index]

  useEffect(() => {
    if (!joined || timeLeft <= 0) return
    const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000)
    return () => clearTimeout(timer)
  }, [timeLeft, joined])

  const toggleOption = (optionIndex: number) => {
    if (question.type === "single" || question.type === "image") {
      setSelected([optionIndex])
      return
    }

    setSelected((prev) =>
      prev.includes(optionIndex)
        ? prev.filter((item) => item !== optionIndex)
        : [...prev, optionIndex]
    )
  }

  const nextQuestion = () => {
    const next = (index + 1) % questionBank.length
    setIndex(next)
    setSelected([])
    setTimeLeft(questionBank[next].time)
  }

  return (
    <section className="section">
      <SectionTitle
        badge="Live mode"
        title="Комната для прохождения квиза"
        text="Отдельная страница под подключение и прохождение игры."
      />

      {!joined ? (
        <div className="join-card">
          <input value={playerName} onChange={(e) => setPlayerName(e.target.value)} placeholder="Ваше имя" />
          <input value={roomCode} onChange={(e) => setRoomCode(e.target.value)} placeholder="Код комнаты" />
          <button className="primary-btn" onClick={() => setJoined(true)}>
            Подключиться
          </button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="live-layout">
          <div className="live-card">
            <div className="live-card__top">
              <span className="tag">Комната {roomCode}</span>
              <span className="timer">{timeLeft} сек</span>
            </div>

            <h3>{question.title}</h3>
            <p>{question.subtitle}</p>

            {question.image && <img src={question.image} alt="question" className="question-image" />}

            <div className="option-list">
              {question.options.map((option, optionIndex) => (
                <button
                  key={option}
                  className={`option-btn ${selected.includes(optionIndex) ? "selected" : ""}`}
                  onClick={() => toggleOption(optionIndex)}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="row-between">
              <span className="muted">Очки за вопрос: {question.points}</span>
              <button className="primary-btn" onClick={nextQuestion}>Следующий вопрос</button>
            </div>
          </div>

          <div className="side-card">
            <h4>Игрок</h4>
            <p>{playerName}</p>
            <h4>Формат</h4>
            <p>{question.type === "multi" ? "Множественный выбор" : "Одиночный выбор"}</p>
            <h4>Прогресс</h4>
            <p>{index + 1} / {questionBank.length}</p>
          </div>
        </motion.div>
      )}
    </section>
  )
}
