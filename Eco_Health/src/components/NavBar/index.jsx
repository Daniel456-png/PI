import React from 'react'
import './index.css'

export default function Navbar() {
  return (
    <nav className="app-navbar">
      <button className="nav-button active" aria-label="Início">
        <span className="nav-icon">🏪</span>
      </button>

      <button className="nav-button" aria-label="Coletores">
        <span className="nav-icon">👷</span>
      </button>

      <button className="nav-button" aria-label="Configurações">
        <span className="nav-icon">⚙️</span>
      </button>

      <button className="nav-button" aria-label="Relatórios">
        <span className="nav-icon">📊</span>
      </button>
    </nav>
  )
}