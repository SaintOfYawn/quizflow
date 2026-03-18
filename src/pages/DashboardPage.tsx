import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Plus, BarChart3, Radio, FileText } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import QuizCard from "../components/quiz/quizCard"
import EmptyState from "../components/shared/EmptyState"
import { useQuizStore } from "../store/quizStore"
import { useAuthStore } from "../store/authStore"

const filters = [
  { key: "all", label: "Все" },
  { key: "draft", label: "Черновики" },
  { key: "live", label: "Live" },
  { key: "completed", label: "Завершённые" },
] as const

type FilterKey = (typeof filters)[number]["key"]

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
}

export default function DashboardPage() {
  const quizzes = useQuizStore((s) => s.quizzes)
  const user = useAuthStore((s) => s.user)
  const [filter, setFilter] = useState<FilterKey>("all")

  const filtered = filter === "all" ? quizzes : quizzes.filter((q) => q.status === filter)
  const liveCount = quizzes.filter((q) => q.status === "live").length
  const draftCount = quizzes.filter((q) => q.status === "draft").length
  const completedCount = quizzes.filter((q) => q.status === "completed").length

  return (
    <PageShell>
      <motion.div initial="hidden" animate="visible">
        {/* Welcome */}
        <motion.div variants={fadeUp} custom={0} className="dashboard-welcome">
          <h1>Привет{user ? `, ${user.name}` : ""} 👋</h1>
          <p>Управляйте своими квизами, запускайте игры и следите за результатами.</p>
        </motion.div>

        {/* Stats row */}
        <motion.div variants={fadeUp} custom={1} className="stats-grid" style={{ marginBottom: 28 }}>
          <div className="stat-card">
            <div className="stat-card__icon"><FileText size={18} /></div>
            <div className="stat-card__value">{quizzes.length}</div>
            <div className="stat-card__label">Всего квизов</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon"><Radio size={18} /></div>
            <div className="stat-card__value">{liveCount}</div>
            <div className="stat-card__label">Live</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon"><FileText size={18} /></div>
            <div className="stat-card__value">{draftCount}</div>
            <div className="stat-card__label">Черновики</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__icon"><BarChart3 size={18} /></div>
            <div className="stat-card__value">{completedCount}</div>
            <div className="stat-card__label">Завершённые</div>
          </div>
        </motion.div>

        {/* Filters + Create button */}
        <motion.div variants={fadeUp} custom={2} className="row-between" style={{ marginBottom: 20 }}>
          <div className="filter-tabs">
            {filters.map((f) => (
              <button
                key={f.key}
                className={`filter-tab ${filter === f.key ? "active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <Link to="/dashboard/quizzes/new" className="primary-btn">
            <Plus size={16} /> Создать квиз
          </Link>
        </motion.div>

        {/* Quiz grid */}
        {filtered.length === 0 ? (
          <motion.div variants={fadeUp} custom={3}>
            <EmptyState
              title="Квизов пока нет"
              text={filter === "all" ? "Создайте свой первый квиз, чтобы начать." : `Нет квизов со статусом «${filters.find((f) => f.key === filter)?.label}».`}
            />
          </motion.div>
        ) : (
          <motion.div variants={fadeUp} custom={3} className="quiz-grid">
            {filtered.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </motion.div>
        )}
      </motion.div>
    </PageShell>
  )
}
