import { motion } from "framer-motion"
import { Trophy } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import SectionTitle from "../components/shared/SectionTitle"
import { seedResults } from "../data/seed"

const placeClass = ["gold", "silver", "bronze"]

export default function LeaderboardPage() {
  const sorted = [...seedResults].sort((a, b) => b.score - a.score)

  return (
    <PageShell>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <SectionTitle
          badge="Лидерборд"
          title="Лучшие игроки"
          text="Общий рейтинг участников по всем квизам."
        />

        <div className="leaderboard">
          {sorted.map((player, i) => (
            <motion.div
              className="leader-row"
              key={player.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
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
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="leader-score">{player.score}</div>
                {i === 0 && <Trophy size={16} style={{ color: "var(--gold)" }} />}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageShell>
  )
}
