export default function Footer() {
  return (
    <footer className="footer">
      <span>&copy; {new Date().getFullYear()} QuizFlow. Все права защищены.</span>
      <nav style={{ display: "flex", gap: 16 }}>
        <a href="/">Главная</a>
        <a href="/dashboard">Панель</a>
        <a href="/live">Live</a>
      </nav>
    </footer>
  )
}
