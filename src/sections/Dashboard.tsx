import QuizCard from "../components/QuizCard"
import SectionTitle from "../components/SectionTitle"
import type { Quiz } from "../types/quiz"

interface DashboardProps {
  quizzes: Quiz[]
  compact: boolean
  onCreate?: () => void
}

export default function Dashboard({
  quizzes,
  compact,
  onCreate,
}: DashboardProps) {
  return (
    <section className="section">
      <div className="row-between">
        <SectionTitle
          badge="Панель организатора"
          title="Управление квизами"
          text="Черновики, активные комнаты, завершённые игры и быстрый старт нового квиза."
        />

        {!compact && onCreate && (
          <button className="primary-btn" onClick={onCreate}>
            Создать квиз
          </button>
        )}
      </div>

      <div className="quiz-grid">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>
    </section>
  )
}