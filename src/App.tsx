import { useState } from 'react'
import './App.scss'
import { Translator } from './components/Translator'

type Theme = 'light' | 'dark'

function App() {
  const [theme, setTheme] = useState<Theme>('light')

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <div className="app" data-theme={theme}>
      <header className="header">
        <h1>L33tSp34k3r</h1>
        <button className="themeToggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>
      <main className="main">
        <Translator />
      </main>
    </div>
  )
}

export default App
