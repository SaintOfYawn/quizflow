import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { UserPlus } from "lucide-react"
import PageShell from "../components/layout/PageShell"
import TextField from "../components/shared/TextField"
import { authService } from "../services/authService"
import { useAuthStore } from "../store/authStore"

export default function RegisterPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get("email") ?? "")
    const role = String(form.get("role") ?? "participant") as "organizer" | "participant"
    login(authService.login(email, role))
    toast.success("Аккаунт создан")
    navigate("/dashboard")
  }

  return (
    <PageShell>
      <div className="auth-center">
        <motion.div
          className="auth-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="auth-card__icon"><UserPlus size={22} /></div>
          <h2>Создать аккаунт</h2>
          <p>Зарегистрируйтесь, чтобы создавать и проходить квизы.</p>
          <form className="form-grid" onSubmit={submit}>
            <TextField label="Имя" name="name" placeholder="Ваше имя" required />
            <TextField label="Email" name="email" type="email" placeholder="you@example.com" required />
            <TextField label="Пароль" name="password" type="password" placeholder="••••••••" required />
            <label className="field">
              <span className="field__label">Роль</span>
              <select name="role" className="field__input" style={{ cursor: "pointer" }}>
                <option value="organizer">Организатор</option>
                <option value="participant">Участник</option>
              </select>
            </label>
            <button className="primary-btn" type="submit" style={{ width: "100%", justifyContent: "center" }}>
              Зарегистрироваться
            </button>
          </form>
          <div className="auth-card__footer">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </div>
        </motion.div>
      </div>
    </PageShell>
  )
}
