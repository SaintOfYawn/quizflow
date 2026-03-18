import { motion } from "framer-motion"
import { Image, Lock, Sparkles, TimerReset, Trophy, Users } from "lucide-react"
import SectionTitle from "../components/SectionTitle"

const features = [
  { icon: Lock, title: "Регистрация и роли", text: "Авторизация для участников и организаторов с личным кабинетом." },
  { icon: Sparkles, title: "Конструктор квизов", text: "Создание квиза, категории, время, правила, типы вопросов." },
  { icon: Image, title: "Текст и изображения", text: "Поддержка текстовых и визуальных вопросов с одним или несколькими ответами." },
  { icon: Users, title: "Комнаты по коду", text: "Участники быстро подключаются к активной игре по коду комнаты." },
  { icon: TimerReset, title: "Реалтайм и таймеры", text: "Показ вопросов в реальном времени с ограничением по времени." },
  { icon: Trophy, title: "Лидерборд", text: "Подсчёт баллов и отдельная страница результатов." },
]

export default function Features() {
  return (
    <section className="section">
      <SectionTitle
        badge="Преимущества"
        title="Нормальная структура по страницам"
        text="Теперь это не один длинный экран, а отдельные страницы с нормальной навигацией."
      />
      <div className="feature-grid">
        {features.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="feature-card"
            >
              <div className="feature-card__icon"><Icon size={22} /></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
