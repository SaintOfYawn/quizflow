import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Home, RotateCcw, Trophy } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import SectionTitle from "../components/shared/SectionTitle"
import { seedResults } from "../data/seed"

const medals = ["🥇", "🥈", "🥉"]
const placeClass = ["gold", "silver", "bronze"]
const podiumOrder = [1, 0, 2] // silver, gold, bronze for visual layout

function Confetti() {
  const colors = ["#6366f1", "#f59e0b", "#22c55e", "#ef4444", "#3b82f6", "#ec4899"]
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    color: colors[i % colors.length],
    size: 6 + Math.random() * 8,
    rotation: Math.random() * 360,
  }))

  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            borderRadius: p.size > 10 ? "50%" : "2px",
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export default function ResultsPage() {
  const { code } = useParams()
  const navigate = useNavigate()
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  const sorted = [...seedResults].sort((a, b) => b.score - a.score)
  const top3 = sorted.slice(0, 3)

  return (
    <PageShell>
      {showConfetti && <Confetti />}

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <SectionTitle
            badge={`Результаты ${code ?? ""}`}
            title="Финальный лидерборд"
            text="Квиз завершён! Вот как распределились места."
          />
        </div>

        {/* Podium */}
        <div className="podium">
          {podiumOrder.map((placeIndex) => {
            const player = top3[placeIndex]
            if (!player) return null
            const classes = ["second", "first", "third"]
            return (
              <motion.div
                key={player.id}
                className={`podium__place ${classes[podiumOrder.indexOf(placeIndex)]}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + placeIndex * 0.15, duration: 0.5 }}
              >
                <span className="podium__medal">{medals[placeIndex]}</span>
                <span className="podium__name">{player.name}</span>
                <span className="podium__score">{player.score} очков</span>
              </motion.div>
            )
          })}
        </div>

        {/* Full leaderboard */}
        <div className="leaderboard">
          <h3><Trophy size={18} style={{ display: "inline", verticalAlign: "middle", marginRight: 8 }} />Все участники</h3>
          {sorted.map((player, i) => (
            <motion.div
              className="leader-row"
              key={player.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
            >
              <div className="leader-row__left">
                <div className={`leader-place ${i < 3 ? placeClass[i] : ""}`}>
                  {i + 1}
                </div>
                <div>
                  <div className="leader-name">{player.name}</div>
                  <div className="leader-streak">Серия: {player.streak}</div>
                </div>
              </div>
              <div className="leader-score">{player.score}</div>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28 }}>
          <button className="secondary-btn" onClick={() => navigate("/")}>
            <Home size={15} /> На главную
          </button>
          <button className="primary-btn" onClick={() => navigate("/live")}>
            <RotateCcw size={15} /> Играть снова
          </button>
        </div>
      </motion.div>
    </PageShell>
  )
}
