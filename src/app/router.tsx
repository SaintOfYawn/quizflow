import { Navigate, Route, Routes } from "react-router-dom"
import AppLayout from "../components/layout/appLayout"
import HomePage from "../pages/HomePage"
import LoginPage from "../pages/LoginPage"
import RegisterPage from "../pages/RegisterPage"
import DashboardPage from "../pages/DashboardPage"
import CreateQuizPage from "../pages/CreateQuizPage"
import EditQuizPage from "../pages/EditQuizPage"
import LiveLobbyPage from "../pages/LiveLobbyPage"
import RoomPage from "../pages/RoomPage"
import ResultsPage from "../pages/ResultsPage"
import LeaderboardPage from "../pages/LeaderboardPage"
import NotFoundPage from "../pages/NotFoundPage"

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/quizzes/new" element={<CreateQuizPage />} />
        <Route path="/dashboard/quizzes/:id/edit" element={<EditQuizPage />} />
        <Route path="/live" element={<LiveLobbyPage />} />
        <Route path="/room/:code" element={<RoomPage />} />
        <Route path="/results/:code" element={<ResultsPage />} />
        <Route path="/leaders" element={<LeaderboardPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
