import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/layout/Navbar'
import { Home } from './pages/Home'
import { SentenceBuilder } from './pages/SentenceBuilder'
import { AddWord } from './pages/AddWord'
import { AddPhrase } from './pages/AddPhrase'
import { Favorites } from './pages/Favorites'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <ThemeProvider>
      <Router basename="/tangkhul">
        <div className="min-h-screen flex flex-col bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-300">
          <Navbar />
          <main className="flex-1 w-full h-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sentence" element={<SentenceBuilder />} />
              <Route path="/add-word" element={<AddWord />} />
              <Route path="/add-phrase" element={<AddPhrase />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
