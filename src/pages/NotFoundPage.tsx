import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Home, AlertTriangle } from "lucide-react"
import PageShell from "../components/layout/PageShell"

export default function NotFoundPage() {
  return (
    <PageShell>
      <div className="auth-center">
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ maxWidth: 400 }}
        >
          <div className="empty-state__icon"><AlertTriangle size={24} /></div>
          <h3 style={{ fontSize: 48, fontWeight: 800, color: "var(--accent)" }}>404</h3>
          <p>Такой страницы не существует. Возможно, она была удалена или вы ошиблись в адресе.</p>
          <Link to="/" className="primary-btn" style={{ marginTop: 8 }}>
            <Home size={15} /> На главную
          </Link>
        </motion.div>
      </div>
    </PageShell>
  )
}
