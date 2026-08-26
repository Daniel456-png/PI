import Header from '../../components/Header/index.jsx'
import Navbar from '../../components/NavBar/index.jsx'
import './index.css'

export default function Home() {
  return (
    <div className="app-container">
      {/* Header com perfil e título */}
      <Header />

      {/* section#banner */}
      <section id="banner" className="banner-section">
        <div className="banner-icon">⏰</div>
        <h2>Indicadores rápidos</h2>
      </section>

      {/* main > (div#) */}
      <main>
        {/* div#estatisticas */}
        <div id="estatisticas" className="card-estatisticas">
          <div className="estatisticas-header">
            <span className="stats-icon">📊</span>
            <h3>Estatística</h3>
          </div>
          <div className="estatisticas-dados">
            <p><strong>48 KG</strong> Coletados</p>
            <p><strong>5 MTR</strong> Emitidos</p>
            <p><strong>12</strong> Coletas</p>
          </div>
        </div>

        {/* div#itens */}
        <div id="itens">
          <button className="menuItem">
            <span className="menu-icon">📍</span>
            <h3>Rastreabilidade</h3>
            <p>Acompanhe o destino dos resíduos.</p>
          </button>

          <button className="menuItem">
            <span className="menu-icon">📄</span>
            <h3>MTR</h3>
            <p>Emita e consulte documentos de transporte.</p>
          </button>

          <button className="menuItem">
            <span className="menu-icon">🎓</span>
            <h3>Treinamento</h3>
            <p>Acesse cursos e materiais educativos.</p>
          </button>

          <button className="menuItem">
            <span className="menu-icon">📅</span>
            <h3>Calendario</h3>
            <p>Veja coletas, eventos e prazos.</p>
          </button>

          <button className="menuItem">
            <span className="menu-icon">♻️</span>
            <h3>Triagem</h3>
            <p>Classifique os resíduos corretamente.</p>
          </button>

          <button className="menuItem">
            <span className="menu-icon">🗑️</span>
            <h3>Armazenamento</h3>
            <p>Gerencie o armazenamento de resíduos.</p>
          </button>
        </div>

        {/* Seção Coletores Disponíveis */}
        <section id="coletores" className="coletores-section">
          <div className="coletores-title">
            <span className="coletor-icon">👷</span>
            <h2>Coletores Disponiveis</h2>
          </div>

          <div className="coletor-card">
            <div className="coletor-avatar avatar-f">👩</div>
            <div className="coletor-info">
              <div className="coletor-top">
                <strong>Carol</strong>
                <span>17:00</span>
              </div>
              <p>Casa Forte (PE)</p>
              <p>(81) 98998-7894</p>
            </div>
            <div className="coletor-status">
              <span className="badge-disponivel">🟢 Disponível</span>
              <p><strong>Estatistica</strong></p>
              <small>12 Coletas hoje 48 kg coletados</small>
            </div>
          </div>

          <div className="coletor-card">
            <div className="coletor-avatar avatar-m">👨</div>
            <div className="coletor-info">
              <div className="coletor-top">
                <strong>João</strong>
                <span>20:00</span>
              </div>
              <p>Prado cordeiro(PE)</p>
              <p>(81) 85788-2235</p>
            </div>
            <div className="coletor-status">
              <span className="badge-disponivel">🟢 Disponível</span>
              <p><strong>Estatistica</strong></p>
              <small>8 Coletas hoje 35 kg coletados</small>
            </div>
          </div>
        </section>
      </main>

      {/* Navbar inferior */}
      <Navbar />
    </div>
  )
}