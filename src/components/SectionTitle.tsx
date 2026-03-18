interface SectionTitleProps {
  badge: string
  title: string
  text: string
}

export default function SectionTitle({ badge, title, text }: SectionTitleProps) {
  return (
    <div className="section-title">
      <span className="section-title__badge">{badge}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  )
}