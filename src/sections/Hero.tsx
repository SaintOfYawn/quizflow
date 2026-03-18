import { motion } from "framer-motion"
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react"
import { useNavigate } from "react-router-dom"
import StatCard from "../components/StatCard"

interface HeroProps {
  createQuiz: () => void
  stats: {
    quizzes: number
    liveRooms: number
    questions: number
    players: number
  }
}

export default function Hero({ createQuiz, stats }: HeroProps) {
  const navigate = useNavigate()

  return (
    <section className="hero section">
      <div className="hero__content">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <span className="hero__badge">
            <Sparkles size={14} />
            Современная live-платформа для квизов
          </span>

          <h1>
            Создавай, запускай и проводи <span>квизы в реальном времени</span>
          </h1>

          <div className="hero__actions">
            <button
              className="primary-btn"
              onClick={() => {
                createQuiz()
                navigate("/dashboard")
              }}
            >
              Создать квиз <ArrowRight size={18} />
            </button>

            <button className="secondary-btn" onClick={() => navigate("/live")}>
              <PlayCircle size={18} />
              Подключиться к игре
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="hero__panel"
        >
          <div className="mock-window">
            <div className="mock-window__bar">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="mock-live-card">
              <div className="tag">Live room TOP777</div>
              <h3>Большой IT-Квиз</h3>
              <div className="progress">
                <div className="progress__fill"></div>
              </div>
              <div className="mock-options">
                <button>JavaScript</button>
                <button>Python</button>
                <button>Go</button>
                <button>Rust</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="stats-grid">
        <StatCard value={stats.quizzes} label="Квизов" />
        <StatCard value={stats.liveRooms} label="Активных комнат" />
        <StatCard value={stats.questions} label="Шаблонов вопросов" />
        <StatCard value={stats.players} label="Игроков в демо" />
      </div>
    </section>
  )
}
