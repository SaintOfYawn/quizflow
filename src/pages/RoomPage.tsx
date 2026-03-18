import { useEffect, useState, useCallback } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Users, Tag } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import EmptyState from "../components/shared/EmptyState"
import { useQuizStore } from "../store/quizStore"

const answerColors = ["color-a", "color-b", "color-c", "color-d"]

export default function RoomPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const quiz = useQuizStore((s) => s.getQuizByCode(code ?? ""))
  const [index, setIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [selected, setSelected] = useState<number[]>([])
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)

  const question = quiz?.questions[index]
  const totalTime = question?.time ?? 0

  // Initialize timer on question change
  useEffect(() => {
    if (question) {
      setTimeLeft(question.time)
      setSelected([])
      setAnswered(false)
    }
  }, [index, question])

  // Countdown
  useEffect(() => {
    if (timeLeft <= 0 || answered) return
    const timer = setTimeout(() => setTimeLeft((p) => p - 1), 1000)
    return () => clearTimeout(timer)
  }, [timeLeft, answered])

  // Auto-submit when time runs out
  useEffect(() => {
    if (timeLeft === 0 && !answered && question) {
      setAnswered(true)
    }
  }, [timeLeft, answered, question])

  const handleSelect = useCallback((optionIndex: number) => {
    if (answered) return
    if (!question) return

    if (question.type === "single" || question.type === "image") {
      setSelected([optionIndex])
    } else {
      setSelected((prev) =>
        prev.includes(optionIndex) ? prev.filter((i) => i !== optionIndex) : [...prev, optionIndex]
      )
    }
  }, [answered, question])

  const handleSubmit = () => {
    if (!question) return
    setAnswered(true)

    // Calculate score based on correctness and speed
    const isCorrect = question.correct.length === selected.length &&
      question.correct.every((c) => selected.includes(c))

    if (isCorrect) {
      const timeBonus = Math.round((timeLeft / totalTime) * question.points * 0.5)
      setScore((prev) => prev + question.points + timeBonus)
    }
  }

  const next = () => {
    if (!quiz) return
    const nextIndex = index + 1
    if (nextIndex >= quiz.questions.length) {
      navigate(`/results/${quiz.code}`)
      return
    }
    setIndex(nextIndex)
  }

  if (!quiz) {
    return (
      <PageShell>
        <EmptyState title="Комната не найдена" text="Проверьте код комнаты или создайте live-квиз в панели." />
      </PageShell>
    )
  }

  if (!question) return null

  const progress = ((index + 1) / quiz.questions.length) * 100
  const timerProgress = totalTime > 0 ? (timeLeft / totalTime) : 0
  const circumference = 2 * Math.PI * 26

  return (
    <PageShell>
      {/* Progress bar */}
      <div className="progress-bar">
        <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="live-layout">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            className="live-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="live-card__top">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="tag">{question.type === "single" ? "Одиночный" : question.type === "multi" ? "Множественный" : "Изображение"}</span>
                <span className="muted">Вопрос {index + 1} из {quiz.questions.length}</span>
              </div>

              {/* Circular timer */}
              <div className="timer-circle">
                <svg viewBox="0 0 56 56">
                  <circle className="timer-circle__track" cx="28" cy="28" r="26" />
                  <circle
                    className="timer-circle__fill"
                    cx="28" cy="28" r="26"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - timerProgress)}
                    style={{ stroke: timeLeft <= 5 ? "#ef4444" : "var(--accent)" }}
                  />
                </svg>
                <div className="timer-circle__text" style={{ color: timeLeft <= 5 ? "#ef4444" : "var(--text)" }}>
                  {timeLeft}
                </div>
              </div>
            </div>

            <h3>{question.title}</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{question.subtitle}</p>

            {question.image && (
              <img src={question.image} alt="" className="question-image" />
            )}

            {/* Answer options */}
            <div className="option-list" style={{ margin: "16px 0" }}>
              {question.options.map((option, optionIndex) => {
                let className = `option-btn ${answerColors[optionIndex % 4]}`
                if (selected.includes(optionIndex)) className += " selected"
                if (answered && question.correct.includes(optionIndex)) className = "option-btn correct"
                if (answered && selected.includes(optionIndex) && !question.correct.includes(optionIndex)) className = "option-btn wrong"

                return (
                  <motion.button
                    key={option}
                    className={className}
                    onClick={() => handleSelect(optionIndex)}
                    whileTap={!answered ? { scale: 0.97 } : undefined}
                    disabled={answered}
                    style={{ opacity: answered && !selected.includes(optionIndex) && !question.correct.includes(optionIndex) ? 0.5 : 1 }}
                  >
                    {option}
                  </motion.button>
                )
              })}
            </div>

            <div className="row-between">
              <span className="muted">{question.points} очков</span>
              {!answered ? (
                <button
                  className="primary-btn"
                  onClick={handleSubmit}
                  style={{ opacity: selected.length > 0 ? 1 : 0.5 }}
                  disabled={selected.length === 0}
                >
                  Ответить
                </button>
              ) : (
                <button className="primary-btn" onClick={next}>
                  {index + 1 >= quiz.questions.length ? "Результаты" : "Дальше"}
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Sidebar */}
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <div className="side-card">
            <h4><Users size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />Комната</h4>
            <p className="muted">Код: {quiz.code}</p>
            <p className="muted">Игроков: {quiz.players}</p>
          </div>
          <div className="side-card">
            <h4><Tag size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />Категория</h4>
            <p className="muted">{quiz.category}</p>
          </div>
          <div className="side-card">
            <h4><Clock size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />Ваш счёт</h4>
            <div style={{ fontSize: 28, fontWeight: 800, color: "var(--accent)", marginTop: 4 }}>{score}</div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
