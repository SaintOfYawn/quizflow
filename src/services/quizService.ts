import type { Quiz } from "../types/quiz"

export function createEmptyQuiz(): Quiz {
  const id = crypto.randomUUID()
  return {
    id,
    title: "Новый квиз",
    description: "Описание квиза",
    category: "IT",
    code: Math.random().toString(36).slice(2, 8).toUpperCase(),
    status: "draft",
    players: 0,
    questions: [],
    createdAt: new Date().toISOString(),
  }
}
