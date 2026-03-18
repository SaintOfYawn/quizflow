import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Play, User } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import { useRoomStore } from "../store/roomStore"
import { toast } from "sonner"

export default function LiveLobbyPage() {
  const navigate = useNavigate()
  const { playerName, roomCode, setPlayerName, setRoomCode, join } = useRoomStore()
  const [step, setStep] = useState<"name" | "code">("name")

  const submitName = (e: React.FormEvent) => {
    e.preventDefault()
    if (!playerName.trim()) {
      toast.error("Введите имя")
      return
    }
    setStep("code")
  }

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!roomCode.trim()) {
      toast.error("Введите код комнаты")
      return
    }
    join()
    navigate(`/room/${roomCode}`)
  }

  return (
    <PageShell>
      <div className="auth-center">
        <motion.div
          className="join-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          style={{ textAlign: "center" }}
        >
          <div style={{ margin: "0 auto 8px" }}>
            <div className="auth-card__icon" style={{ margin: "0 auto 16px" }}>
              <Play size={22} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Подключение к квизу</h2>
            <p className="muted" style={{ marginBottom: 20 }}>
              {step === "name" ? "Введите ваше имя для игры" : "Введите код комнаты от организатора"}
            </p>
          </div>

          {step === "name" ? (
            <form onSubmit={submitName} style={{ display: "grid", gap: 14 }}>
              <div style={{ position: "relative" }}>
                <input
                  className="join-card__code-input"
                  placeholder="Ваше имя"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  style={{ fontSize: 18, letterSpacing: "normal", textTransform: "none" }}
                  autoFocus
                />
              </div>
              <button className="primary-btn" type="submit" style={{ width: "100%", justifyContent: "center" }}>
                <User size={16} /> Далее
              </button>
            </form>
          ) : (
            <form onSubmit={submitCode} style={{ display: "grid", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center", marginBottom: 4 }}>
                <div className="header__avatar">{playerName.charAt(0).toUpperCase()}</div>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{playerName}</span>
              </div>
              <input
                className="join-card__code-input"
                placeholder="КОД"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                maxLength={8}
                autoFocus
              />
              <button className="primary-btn" type="submit" style={{ width: "100%", justifyContent: "center" }}>
                <Play size={16} /> Войти в комнату
              </button>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setStep("name")}
                style={{ width: "100%", justifyContent: "center" }}
              >
                Назад
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </PageShell>
  )
}
