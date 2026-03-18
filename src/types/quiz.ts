export type QuestionType = "single" | "multi" | "image"

export interface Question {
  id: string
  type: QuestionType
  title: string
  subtitle: string
  options: string[]
  correct: number[]
  points: number
  time: number
  image?: string
}

export interface Quiz {
  id: string
  title: string
  description: string
  category: string
  code: string
  status: "draft" | "live" | "completed"
  players: number
  questions: Question[]
  createdAt: string
}

export interface PlayerResult {
  id: string
  name: string
  score: number
  streak: number
}