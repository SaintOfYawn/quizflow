import { motion } from "framer-motion"
import { ArrowRight, FileText, Radio, Users } from "lucide-react"
import type { Quiz } from "../types/quiz"

interface QuizCardProps {
  quiz: Quiz
}

export default function QuizCard({ quiz }: QuizCardProps) {
  return (
    <motion.div whileHover={{ y: -8, scale: 1.01 }} className="quiz-card">
      <div className="quiz-card__top">
        <span className="tag">{quiz.category}</span>
        <span className={`status ${quiz.status === "Активен" ? "live" : ""}`}>
          {quiz.status}
        </span>
      </div>

      <h3>{quiz.title}</h3>

      <div className="quiz-card__meta">
        <span><Radio size={14} /> Код: {quiz.code}</span>
        <span><Users size={14} /> {quiz.players}</span>
        <span><FileText size={14} /> {quiz.questions} вопросов</span>
      </div>

      <button className="ghost-btn">
        Открыть <ArrowRight size={16} />
      </button>
    </motion.div>
  )
}