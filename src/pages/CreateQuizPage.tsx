import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { Save, AlertCircle } from "lucide-react"
import QuestionEditor from "../components/quiz/QuestionEditor"
import QuestionPreview from "../components/quiz/QuestionPreview"
import PageShell from "../components/layout/PageShell"
import SectionTitle from "../components/shared/SectionTitle"
import { createEmptyQuiz } from "../services/quizService"
import { useQuizStore } from "../store/quizStore"
import { categories } from "../data/seed"
import type { Question } from "../types/quiz"

export default function CreateQuizPage() {
  const navigate = useNavigate()
  const addQuiz = useQuizStore((s) => s.addQuiz)
  const [quiz, setQuiz] = useState(createEmptyQuiz())

  const addQuestion = (question: Question) => {
    setQuiz((prev) => ({ ...prev, questions: [...prev.questions, question] }))
    toast.success("Вопрос добавлен")
  }

  const removeQuestion = (id: string) => {
    setQuiz((prev) => ({ ...prev, questions: prev.questions.filter((q) => q.id !== id) }))
  }

  const canSave = quiz.title.trim() && quiz.questions.length > 0

  const save = () => {
    if (!canSave) {
      toast.error("Добавьте название и хотя бы один вопрос")
      return
    }
    addQuiz(quiz)
    toast.success("Квиз создан")
    navigate("/dashboard")
  }

  return (
    <PageShell>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="row-between" style={{ marginBottom: 24 }}>
          <SectionTitle badge="Новый квиз" title="Создание квиза" text="Заполните информацию, добавьте вопросы и сохраните." />
          <button
            className="primary-btn"
            onClick={save}
            style={{ opacity: canSave ? 1 : 0.5 }}
          >
            <Save size={15} /> Сохранить
          </button>
        </div>

        <div className="builder-layout">
          <div style={{ display: "grid", gap: 16 }}>
            {/* Quiz info */}
            <div className="editor-card">
              <h3>Информация о квизе</h3>
              <input
                className="field__input"
                value={quiz.title}
                onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
                placeholder="Название квиза"
              />
              <textarea
                className="field__textarea"
                value={quiz.description}
                onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
                placeholder="Описание"
              />
              <label className="field">
                <span className="field__label">Категория</span>
                <select
                  className="field__input"
                  value={quiz.category}
                  onChange={(e) => setQuiz({ ...quiz, category: e.target.value })}
                  style={{ cursor: "pointer" }}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </label>
            </div>

            {/* Question editor */}
            <QuestionEditor onAdd={addQuestion} />
          </div>

          {/* Preview column */}
          <div className="preview-column">
            {quiz.questions.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state__icon"><AlertCircle size={22} /></div>
                <h3>Нет вопросов</h3>
                <p>Добавьте вопросы через редактор слева.</p>
              </div>
            ) : (
              quiz.questions.map((question, index) => (
                <QuestionPreview
                  key={question.id}
                  question={question}
                  index={index}
                  onDelete={() => removeQuestion(question.id)}
                />
              ))
            )}
          </div>
        </div>
      </motion.div>
    </PageShell>
  )
}
