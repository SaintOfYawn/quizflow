import { motion } from "framer-motion"
import { Trash2 } from "lucide-react"
import type { Question } from "../../types/quiz"

interface QuestionPreviewProps {
  question: Question
  index: number
  onDelete?: () => void
}

export default function QuestionPreview({ question, index, onDelete }: QuestionPreviewProps) {
  const typeLabel = question.type === "single" ? "Одиночный" : question.type === "multi" ? "Множественный" : "Изображение"

  return (
    <motion.div
      className="question-preview"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <div className="question-preview__top">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="tag">{typeLabel}</span>
          <span className="muted">#{index + 1}</span>
        </div>
        {onDelete && (
          <button className="question-preview__delete" onClick={onDelete} title="Удалить вопрос">
            <Trash2 size={15} />
          </button>
        )}
      </div>
      <h4>{question.title}</h4>
      <p className="muted">{question.subtitle}</p>
      {question.image && (
        <img src={question.image} alt="" className="question-image" />
      )}
      <ul className="question-preview__list">
        {question.options.map((option, optionIndex) => (
          <li key={option + optionIndex} className={question.correct.includes(optionIndex) ? "correct" : ""}>
            {option}
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 12, color: "var(--text-secondary)" }}>
        <span>{question.points} очков</span>
        <span>{question.time} сек</span>
      </div>
    </motion.div>
  )
}
