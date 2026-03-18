import SectionTitle from "../components/SectionTitle"
import type { Player } from "../types/quiz"

interface LeaderboardSectionProps {
  players: Player[]
  compact: boolean
}

export default function LeaderboardSection({ players, compact }: LeaderboardSectionProps) {
  return (
    <section className="section">
      <SectionTitle
        badge="Результаты"
        title="Лидерборд после завершения квиза"
        text="Отдельная страница результатов и компактный блок на главной."
      />

      <div className="leaderboard">
        {players.slice(0, compact ? 5 : players.length).map((player, index) => (
          <div className="leader-row" key={player.id}>
            <div className="leader-row__left">
              <div className="leader-place">#{index + 1}</div>
              <div>
                <div className="leader-name">{player.name}</div>
                <div className="muted">Серия: {player.streak}</div>
              </div>
            </div>
            <div className="leader-score">{player.score}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
