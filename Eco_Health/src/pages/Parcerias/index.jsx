import { useState } from 'react';
import Header from '../../components/Header/index.jsx';
import Navbar from '../../components/NavBar/index.jsx';
import './index.css';

export default function Parcerias() {
  const [abaAtiva, setAbaAtiva] = useState('parceiros');

  const parceirosDestaque = [
    {
      id: 1,
      nome: 'Hospítal Esperança',
      imagem: '/assets/icons/HospitalEsperança.svg',
      status: 'Conectado',
    },
    {
      id: 2,
      nome: 'Laboratório Albert sabin',
      imagem: '/assets/icons/LaboratorioAlbertSabin.svg',
      status: 'Conectado',
    },
    {
      id: 3,
      nome: 'Cruz Verde',
      imagem: '/assets/icons/CruzVerde.svg',
      status: 'Conectado',
    },
  ];

  return (
    <div className="parcerias-container">
      <Header
        logo="/assets/icons/parceriaspage.svg"
        title="Parcerias"
      />

      <main className="parcerias-content">
        {/* Seletor Superior (Abas) */}
        <div className="parcerias-tabs">
          <button
            type="button"
            className={`tab-btn ${abaAtiva === 'parceiros' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('parceiros')}
          >
            <img src="/assets/icons/ParceriasBanner.svg" alt="Parceiros" />
            <span>Parceiros</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${abaAtiva === 'rede' ? 'active' : ''}`}
            onClick={() => setAbaAtiva('rede')}
          >
            <img src="/assets/icons/TrofeuBanner.svg" alt="Minha rede" />
            <span>Minha rede</span>
          </button>
        </div>

        {/* Seção: Parcerias em destaque */}
        <section className="destaque-section">
          <div className="destaque-header">
            <div className="destaque-titulo-pill">
              <img src="/assets/icons/EstrelaBanner.svg" alt="Estrela" />
              <h2>Parcerias em destaque</h2>
            </div>
            <button type="button" className="btn-ver-todas">
              Ver todas
            </button>
          </div>

          <div className="destaque-grid">
            {parceirosDestaque.map((parceiro) => (
              <div key={parceiro.id} className="parceiro-card">
                <img
                  src={parceiro.imagem}
                  alt={parceiro.nome}
                  className="parceiro-foto"
                />
                <div className="parceiro-info">
                  <h3>{parceiro.nome}</h3>
                  <span className="status-badge">{parceiro.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seção: Suas contribuições */}
        <section className="contribuicoes-card">
          <h2>Suas contribuíçoẽs</h2>

          <div className="contribuicoes-grid">
            <div className="metrica-item">
              <img
                src="/assets/icons/ResidoColetado.svg"
                alt="Resíduos coletados"
                className="metrica-icone"
              />
              <div className="metrica-texto">
                <span className="metrica-numero numero-sublinhado">1.250</span>
                <p>De resíduos coletados</p>
              </div>
            </div>

            <div className="metrica-item">
              <img
                src="/assets/icons/ParceriasConectadas.svg"
                alt="Parcerias conectadas"
                className="metrica-icone"
              />
              <div className="metrica-texto">
                <span className="metrica-numero">3</span>
                <p>De Parcerias conectadas</p>
              </div>
            </div>
          </div>
        </section>

        {/* Banner Sustentável */}
        <section className="banner-sustentavel">
          <h2>Juntos por um futuro mais sustentável</h2>
          <img
            src="/assets/icons/Terra.svg"
            alt="Planeta Terra sustentável"
            className="banner-terra-img"
          />
        </section>
      </main>

      <Navbar />
    </div>
  );
}