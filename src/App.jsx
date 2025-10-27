import { useState } from 'react'
import './App.css'
import MiApi from './components/MiApi'

function App() {
  const [mostrarApi, setMostrarApi] = useState(false)

  return (
    <>
      {!mostrarApi ? (
        <div className="landing-page">
          <header>
            <img src="/img/Rick_and_Morty.png" alt="Rick and Morty Logo" className="header-logo" />
            <span className="api-text">API</span>
          </header>
          <div className="landing-content">
            <div className="tecnologias">
              <h2>Desarrollado con:</h2>
              <div className="tech-list">
                <span className="tech-item">React</span>
                <span className="tech-item">Vite</span>
                <span className="tech-item">JS</span>
                <span className="tech-item">CSS</span>
                <span className="tech-item">Rick and Morty API</span>
              </div>
            </div>
            <button className="btn-continuar" onClick={() => setMostrarApi(true)}>
              Continuar
            </button>
          </div>
        </div>
      ) : (
        <MiApi />
      )}
    </>
  )
}

export default App
