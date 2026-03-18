import { Inbox } from "lucide-react"

interface EmptyStateProps {
  title: string
  text: string
}

export default function EmptyState({ title, text }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon"><Inbox size={24} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}
