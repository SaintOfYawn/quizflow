import { motion } from "framer-motion"
import { LayoutDashboard, PlayCircle, Sparkles, Trophy } from "lucide-react"
import { NavLink } from "react-router-dom"

export default function Header() {
  const links = [
    { to: "/", label: "Главная", icon: Sparkles },
    { to: "/dashboard", label: "Панель", icon: LayoutDashboard },
    { to: "/live", label: "Live", icon: PlayCircle },
    { to: "/leaders", label: "Лидеры", icon: Trophy },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="header"
    >
      <NavLink to="/" className="brand">
        <div className="brand__logo">Q</div>
        <div>
          <div className="brand__title">QuizFlow</div>
          <div className="brand__subtitle">MVP-платформа для квизов</div>
        </div>
      </NavLink>

      <nav className="nav">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="header-badge">React + TypeScript</div>
    </motion.header>
  )
}