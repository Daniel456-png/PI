import { useState } from 'react'
import './index.css'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('inicio')
  const navigate = useNavigate();

  const navItems = [
    { id: 'inicio', label: 'Início', icon: 'home_navbar.svg', route: '/home' },
    { id: 'coletas', label: 'Coletas', icon: 'coletas_navbar.svg', route: '/Coletores' },
    { id: 'parceiras', label: 'Parceiras', icon: 'parcerias_navbar.svg', route: '/Parcerias' },
    { id: 'configuracoes', label: 'Configurações', icon: 'configuracao_navbar.svg', route: '/Configuraçao' },
  ]

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = activeTab === item.id

        return (
          <button
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(item.id)
              navigate(`${item.route}`)
            }}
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