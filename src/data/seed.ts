import type { PlayerResult, Quiz } from "../types/quiz"

export const categories = ["IT", "Кино", "Музыка", "Наука", "История", "Спорт"]

export const seedQuizzes: Quiz[] = [
  {
    id: "quiz-1",
    title: "Большой IT-Квиз",
    description: "React, web, JS, архитектура и мемы разработчиков.",
    category: "IT",
    code: "TOP777",
    status: "live",
    players: 28,
    createdAt: new Date().toISOString(),
    questions: [
      {
        id: "q1",
        type: "single",
        title: "Какой язык обычно используют с React?",
        subtitle: "Один правильный ответ",
        options: ["Python", "JavaScript", "Go", "Java"],
        correct: [1],
        points: 100,
        time: 20,
      },
      {
        id: "q2",
        type: "multi",
        title: "Что относится к фронтенду?",
        subtitle: "Можно выбрать несколько вариантов",
        options: ["HTML", "CSS", "React", "PostgreSQL"],
        correct: [0, 1, 2],
        points: 150,
        time: 25,
      },
    ],
  },
  {
    id: "quiz-2",
    title: "Кино и сериалы",
    description: "Популярные фильмы и культовые сцены.",
    category: "Кино",
    code: "FILM24",
    status: "draft",
    players: 0,
    createdAt: new Date().toISOString(),
    questions: [],
  },
]

export const seedResults: PlayerResult[] = [
  { id: "1", name: "Алина", score: 860, streak: 4 },
  { id: "2", name: "Макс", score: 790, streak: 3 },
  { id: "3", name: "Саша", score: 720, streak: 2 },
  { id: "4", name: "Егор", score: 640, streak: 1 },
]