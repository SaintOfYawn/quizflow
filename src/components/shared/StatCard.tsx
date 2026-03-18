import { motion } from "framer-motion"

interface StatCardProps {
  value: string | number
  label: string
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <motion.div whileHover={{ y: -3 }} className="stat-card">
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__label">{label}</div>
    </motion.div>
  )
}
