import { motion } from "framer-motion"

interface SectionTitleProps {
  badge: string
  title: string
  text: string
}

export default function SectionTitle({ badge, title, text }: SectionTitleProps) {
  return (
    <motion.div
      className="section-title"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <span className="section-title__badge">{badge}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </motion.div>
  )
}
