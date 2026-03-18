import { create } from "zustand"
import { seedQuizzes } from "../data/seed"
import type { Quiz } from "../types/quiz"

type QuizState = {
  quizzes: Quiz[]
  addQuiz: (quiz: Quiz) => void
  updateQuiz: (quiz: Quiz) => void
  getQuizById: (id: string) => Quiz | undefined
  getQuizByCode: (code: string) => Quiz | undefined
}

export const useQuizStore = create<QuizState>((set, get) => ({
  quizzes: seedQuizzes,
  addQuiz: (quiz) => set((state) => ({ quizzes: [quiz, ...state.quizzes] })),
  updateQuiz: (quiz) =>
    set((state) => ({ quizzes: state.quizzes.map((item) => (item.id === quiz.id ? quiz : item)) })),
  getQuizById: (id) => get().quizzes.find((quiz) => quiz.id === id),
  getQuizByCode: (code) => get().quizzes.find((quiz) => quiz.code === code),
}))
