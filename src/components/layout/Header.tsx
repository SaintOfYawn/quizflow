import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LayoutDashboard, LogIn, LogOut, Menu, PlayCircle, PlusSquare, Sparkles, Trophy, X } from "lucide-react"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuthStore } from "../../store/authStore"

export default function Header() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { to: "/", label: "Главная", icon: Sparkles },
    { to: "/dashboard", label: "Панель", icon: LayoutDashboard },
    { to: "/dashboard/quizzes/new", label: "Создать", icon: PlusSquare },
    { to: "/live", label: "Live", icon: PlayCircle },
    { to: "/leaders", label: "Лидеры", icon: Trophy },
  ]

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  const navLinks = links.map(({ to, label, icon: Icon }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
      onClick={() => setMobileOpen(false)}
    >
      <Icon size={15} />
      {label}
    </NavLink>
  ))

  return (
    <>
      <motion.header initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="header">
        <NavLink to="/" className="brand">
          <div className="brand__logo">Q</div>
          <div>
            <div className="brand__title">QuizFlow</div>
            <div className="brand__subtitle">Квиз-платформа</div>
          </div>
        </NavLink>

        <nav className="nav">{navLinks}</nav>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {user ? (
            <div className="header__user">
              <div className="header__avatar">{user.name.charAt(0).toUpperCase()}</div>
              <span>{user.name}</span>
              <button className="ghost-btn" onClick={handleLogout} style={{ height: 36, padding: "0 12px", fontSize: 13 }}>
                <LogOut size={14} /> Выйти
              </button>
            </div>
          ) : (
            <NavLink to="/login" className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}>
              <LogIn size={15} /> Вход
            </NavLink>
          )}
          <button className="burger" onClick={() => setMobileOpen(true)}>
            <Menu size={22} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className="mobile-nav__panel"
              initial={{ x: 280 }}
              animate={{ x: 0 }}
              exit={{ x: 280 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="mobile-nav__close" onClick={() => setMobileOpen(false)}>
                <X size={20} />
              </button>
              {navLinks}
              {user ? (
                <>
                  <div style={{ padding: "12px 16px", fontSize: 13, color: "var(--text-secondary)" }}>
                    {user.name} ({user.role === "organizer" ? "Организатор" : "Участник"})
                  </div>
                  <button className="nav__link" onClick={() => { handleLogout(); setMobileOpen(false) }}>
                    <LogOut size={15} /> Выйти
                  </button>
                </>
              ) : (
                <NavLink to="/login" className="nav__link" onClick={() => setMobileOpen(false)}>
                  <LogIn size={15} /> Вход
                </NavLink>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
