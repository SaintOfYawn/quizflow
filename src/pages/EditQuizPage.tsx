import { useParams } from "react-router-dom"
import PageShell from "../components/layout/PageShell"
import SectionTitle from "../components/shared/SectionTitle"
import EmptyState from "../components/shared/EmptyState"
import QuestionPreview from "../components/quiz/QuestionPreview"
import { useQuizStore } from "../store/quizStore"

export default function EditQuizPage() {
  const { id } = useParams()
  const quiz = useQuizStore((state) => state.getQuizById(id ?? ""))

  if (!quiz) {
    return (
      <PageShell>
        <EmptyState title="Квиз не найден" text="Похоже, такого квиза нет в store." />
      </PageShell>
    )
  }

  return (
    <PageShell>
      <SectionTitle badge="Редактирование" title={quiz.title} text={quiz.description} />
      <div className="preview-column">
        {quiz.questions.map((question, index) => (
          <QuestionPreview key={question.id} question={question} index={index} />
        ))}
      </div>
    </PageShell>
  )
}
