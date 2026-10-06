import { useState } from 'react'
import './index.css'

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('inicio')

  const navItems = [
    { id: 'inicio', label: 'Início', icon: 'home_navbar.svg' },
    { id: 'coletas', label: 'Coletas', icon: 'coletas_navbar.svg' },
    { id: 'parceiras', label: 'Parceiras', icon: 'parcerias_navbar.svg' },
    { id: 'configuracoes', label: 'Configurações', icon: 'configuracao_navbar.svg' },
  ]

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = activeTab === item.id

        return (
          <button
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <img
              className="nav-icon"
              src={`/assets/icons/${item.icon}`}
              alt=""
              aria-hidden="true"
            />
            <span className="nav-label">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}