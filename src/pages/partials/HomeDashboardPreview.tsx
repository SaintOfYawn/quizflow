import QuizCard from "../../components/QuizCard"
import SectionTitle from "../../components/SectionTitle"
import type { Quiz } from "../../types/quiz"

interface HomeDashboardPreviewProps {
  quizzes: Quiz[]
}

export default function HomeDashboardPreview({ quizzes }: HomeDashboardPreviewProps) {
  return (
    <section className="section">
      <SectionTitle
        badge="Превью панели"
        title="Последние квизы"
        text="На главной показываем несколько карточек, а полный список лежит на отдельной странице панели."
      />
      <div className="quiz-grid">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>
    </section>
  )
}