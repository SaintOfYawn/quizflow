import { motion } from "framer-motion"
import { ArrowRight, FileText, Radio, Users } from "lucide-react"
import { Link } from "react-router-dom"
import type { Quiz } from "../../types/quiz"

interface QuizCardProps {
  quiz: Quiz
}

export default function QuizCard({ quiz }: QuizCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} className="quiz-card">
      <div className="quiz-card__top">
        <span className="tag">{quiz.category}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className={`quiz-card__status-dot ${quiz.status}`} />
          <span className={`status ${quiz.status}`}>{quiz.status === "live" ? "Live" : quiz.status === "draft" ? "Черновик" : "Завершён"}</span>
        </div>
      </div>
      <h3>{quiz.title}</h3>
      <p>{quiz.description}</p>
      <div className="quiz-card__meta">
        <span><Radio size={13} /> Код: {quiz.code}</span>
        <span><Users size={13} /> {quiz.players} игроков</span>
        <span><FileText size={13} /> {quiz.questions.length} вопросов</span>
      </div>
      <Link to={`/dashboard/quizzes/${quiz.id}/edit`} className="ghost-btn" style={{ justifyContent: "center", width: "100%" }}>
        Редактировать <ArrowRight size={14} />
      </Link>
    </motion.div>
  )
}
