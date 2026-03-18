import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Zap, Users, Trophy, Clock, Shield, BarChart3, Layers } from "lucide-react"
import { seedQuizzes, seedResults } from "../data/seed"
import PageShell from "../components/layout/PageShell"
import StatCard from "../components/shared/StatCard"
import QuizCard from "../components/quiz/quizCard"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }),
}

const steps = [
  { icon: Layers, title: "Создайте квиз", text: "Добавьте вопросы, настройте время и категории" },
  { icon: Users, title: "Пригласите участников", text: "Поделитесь кодом комнаты для подключения" },
  { icon: Trophy, title: "Играйте и побеждайте", text: "Отвечайте в реальном времени, следите за лидербордом" },
]

const features = [
  { icon: Zap, title: "Реальное время", text: "Вопросы появляются одновременно у всех участников" },
  { icon: Clock, title: "Таймер на вопрос", text: "Настраиваемое время ответа для каждого вопроса" },
  { icon: Shield, title: "Разные типы", text: "Одиночный выбор, множественный выбор, вопросы с изображением" },
  { icon: BarChart3, title: "Статистика", text: "Подробные результаты и лидерборд после каждого квиза" },
  { icon: Users, title: "Роли", text: "Организатор создаёт квизы, участники подключаются по коду" },
  { icon: Trophy, title: "Система очков", text: "Баллы за правильные ответы с учётом скорости" },
]

export default function HomePage() {
  const navigate = useNavigate()
  const liveRooms = seedQuizzes.filter((q) => q.status === "live").length

  return (
    <>
      {/* Hero */}
      <PageShell>
        <div className="hero__content">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="section-title__badge">Квиз-платформа</span>
            <h1 style={{ margin: "16px 0 12px", fontSize: "clamp(32px, 5vw, 52px)", lineHeight: 1.1, letterSpacing: "-0.03em", fontWeight: 700 }}>
              Проводите квизы<br />
              <span style={{ color: "var(--accent)" }}>легко и красиво</span>
            </h1>
            <p className="hero-text" style={{ maxWidth: 460 }}>
              Создавайте интерактивные квизы, приглашайте участников по коду комнаты и определяйте победителей в реальном времени.
            </p>
            <div className="hero__actions">
              <button className="primary-btn" onClick={() => navigate("/dashboard/quizzes/new")}>
                <Zap size={16} /> Создать квиз
              </button>
              <button className="secondary-btn" onClick={() => navigate("/live")}>
                <Users size={16} /> Подключиться
              </button>
            </div>
          </motion.div>

          <motion.div className="stats-grid" initial="hidden" animate="visible">
            {[
              { value: seedQuizzes.length, label: "Квизов", delay: 0.2 },
              { value: liveRooms, label: "Live комнат", delay: 0.3 },
              { value: seedQuizzes.reduce((sum, q) => sum + q.questions.length, 0), label: "Вопросов", delay: 0.4 },
              { value: seedResults.length, label: "Игроков", delay: 0.5 },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} custom={stat.delay * 10}>
                <StatCard value={stat.value} label={stat.label} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </PageShell>

      {/* How it works */}
      <PageShell>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
          <motion.div variants={fadeUp} custom={0} className="section-title">
            <span className="section-title__badge">Как это работает</span>
            <h2>Три простых шага</h2>
            <p>От создания квиза до определения победителя — всё просто и быстро.</p>
          </motion.div>
          <div className="steps-grid">
            {steps.map((step, i) => (
              <motion.div key={step.title} variants={fadeUp} custom={i + 1} className="step-card">
                <div className="step-card__number">{i + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageShell>

      {/* Features */}
      <PageShell>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
          <motion.div variants={fadeUp} custom={0} className="section-title">
            <span className="section-title__badge">Возможности</span>
            <h2>Всё для идеального квиза</h2>
            <p>Полный набор инструментов для организаторов и участников.</p>
          </motion.div>
          <div className="feature-grid">
            {features.map((feature, i) => (
              <motion.div key={feature.title} variants={fadeUp} custom={i + 1} className="feature-card">
                <div className="feature-card__icon"><feature.icon size={20} /></div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageShell>

      {/* Quiz preview */}
      <PageShell>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}>
          <motion.div variants={fadeUp} custom={0} className="section-title">
            <span className="section-title__badge">Превью</span>
            <h2>Готовые квизы</h2>
            <p>Примеры квизов, которые можно запустить прямо сейчас.</p>
          </motion.div>
          <div className="quiz-grid">
            {seedQuizzes.map((quiz, i) => (
              <motion.div key={quiz.id} variants={fadeUp} custom={i + 1}>
                <QuizCard quiz={quiz} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </PageShell>
    </>
  )
}
